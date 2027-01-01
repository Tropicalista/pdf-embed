/**
 * Da eseguire dopo `wp-build --no-script-debug`.
 *
 * Accanto a ogni file .min.js crea un .js con le sole stringhe del plugin, che
 * WordPress.org legge per GlotPress. Questi file non vengono mai caricati.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse, tokenizer } from 'acorn';
import { simple } from 'acorn-walk';

const TEXT_DOMAIN = 'pdf-embed';

// Domini di pacchetti condivisi, sostituiti con TEXT_DOMAIN nei file .min.js.
const SHARED_DOMAINS = [ 'formello-forms-core' ];

const BUILD_DIR = 'build';
const SOURCE_DIRS = [ 'routes', 'node_modules/@formello-forms/admin-ui/src' ];

// Senza questo controllo, con SCRIPT_DEBUG verrebbero caricati i file di sole stringhe.
const constants = readFileSync( join( BUILD_DIR, 'constants.php' ), 'utf8' );
if ( ! /'has_debug_assets'\s*=>\s*false/.test( constants ) ) {
	throw new Error( 'Esegui prima "wp-build --no-script-debug".' );
}

// Posizione del text domain e degli argomenti di testo di ogni funzione.
const FUNCTIONS = {
	__: { domain: 1, texts: [ 0 ] },
	_x: { domain: 2, texts: [ 0, 1 ] },
	_n: { domain: 3, texts: [ 0, 1 ] },
	_nx: { domain: 4, texts: [ 0, 1, 3 ] },
};

// Valore di 'testo' o di `testo`; undefined se non è una stringa fissa.
function getText( node ) {
	if ( node?.type === 'Literal' && typeof node.value === 'string' ) {
		return node.value;
	}
	if ( node?.type === 'TemplateLiteral' && ! node.expressions.length ) {
		return node.quasis[ 0 ].value.cooked;
	}
	return undefined;
}

// La minificazione elimina i commenti "translators:", quindi li legge dai sorgenti.
const comments = new Map();
const COMMENT_PATTERN =
	/(?:\/\*\s*(translators:(?:(?!\*\/)[\s\S])*)\*\/|\/\/\s*(translators:.*))\s*(?:__|_x|_n|_nx)\(\s*(?=['"])/gi;

for ( const dir of SOURCE_DIRS ) {
	for ( const name of readdirSync( dir, { recursive: true } ) ) {
		if (
			! /\.[jt]sx?$/.test( name ) ||
			/(^|[\\/])(node_modules|build|build-module)[\\/]/.test( name )
		) {
			continue;
		}
		const source = readFileSync( join( dir, name ), 'utf8' );
		for ( const match of source.matchAll( COMMENT_PATTERN ) ) {
			const rest = source.slice( match.index + match[ 0 ].length );
			const text = tokenizer( rest, { ecmaVersion: 'latest' } ).getToken().value;
			const comment = ( match[ 1 ] ?? match[ 2 ] ).replace( /\s+/g, ' ' ).trim();
			comments.set( text, comment );
		}
	}
}

for ( const name of readdirSync( BUILD_DIR, { recursive: true } ) ) {
	if ( ! name.endsWith( '.min.js' ) ) {
		continue;
	}

	const file = join( BUILD_DIR, name );
	let code = readFileSync( file, 'utf8' );
	const ast = parse( code, {
		ecmaVersion: 'latest',
		sourceType: 'module',
	} );
	const calls = new Set();
	const edits = [];

	simple( ast, {
		CallExpression( { callee, arguments: args } ) {
			// (0, i18n.__)( … ) oppure i18n.__( … )
			const target =
				callee.type === 'SequenceExpression'
					? callee.expressions.at( -1 )
					: callee;
			const fn = target.property?.name ?? target.name ?? '';

			if ( ! Object.hasOwn( FUNCTIONS, fn ) ) {
				return;
			}
			const { domain, texts } = FUNCTIONS[ fn ];
			const currentDomain = getText( args[ domain ] );
			const isShared = SHARED_DOMAINS.includes( currentDomain );
			if ( currentDomain !== TEXT_DOMAIN && ! isShared ) {
				return;
			}
			if ( isShared ) {
				edits.push( args[ domain ] );
			}
			if ( texts.some( ( i ) => getText( args[ i ] ) === undefined ) ) {
				console.warn( `${ file }: ${ fn }() con testo non fisso, saltata` );
				return;
			}

			const output = args
				.slice( 0, domain )
				.map( ( arg ) => JSON.stringify( getText( arg ) ?? 1 ) );
			output.push( JSON.stringify( TEXT_DOMAIN ) );
			const comment = comments.get( getText( args[ 0 ] ) );
			calls.add(
				( comment ? `/* ${ comment } */\n` : '' ) +
					`${ fn }( ${ output.join( ', ' ) } );`
			);
		},
	} );

	if ( edits.length ) {
		// Dal fondo, così le posizioni restano valide.
		edits.sort( ( a, b ) => b.start - a.start );
		for ( const { start, end } of edits ) {
			code =
				code.slice( 0, start ) +
				JSON.stringify( TEXT_DOMAIN ) +
				code.slice( end );
		}
		writeFileSync( file, code );
	}

	if ( calls.size ) {
		writeFileSync(
			file.replace( /\.min\.js$/, '.js' ),
			`// Generato da bin/extract-strings.mjs per GlotPress: non viene caricato.\n${ [
				...calls,
			].join( '\n' ) }\n`
		);
	}
	console.log(
		`${ file }: ${ calls.size } stringhe, ${ edits.length } domini sostituiti`
	);
}