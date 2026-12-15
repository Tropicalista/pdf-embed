import { Page } from '@wordpress/admin-ui';
import { __ } from '@wordpress/i18n';
import { useRef, useEffect } from '@wordpress/element';
import { store as coreDataStore, useEntityProp } from '@wordpress/core-data';
import { store as noticesStore } from '@wordpress/notices';
import { useDispatch, useSelect } from '@wordpress/data';
import { Card, Spinner, Stack, Button } from '@wordpress/ui';
import { DataForm, useFormValidity, type Form, type Field } from '@wordpress/dataviews';
import styles from './style.module.css';
import { ResetButton } from './resetButton';
import Help from './help';

// 1. Definisci il contratto delle props
interface SettingsProps {
  name: string;
  form: Form;
  fields: Field<any>[];
  logo: string;
}

function Settings( { name='pdf_embed', form, fields, logo }: SettingsProps ) {
	const [ settings ] = useEntityProp( 'root', 'site', name );
	const containerRef = useRef< HTMLFormElement | null >( null );

	const { isSaving, hasEdits, hasResolved } = useSelect(
		( select ) => ( {
			hasResolved: select( coreDataStore ).hasFinishedResolution(
				'getEntityRecord',
				[ 'root', 'site' ]
			),
			isSaving: select( coreDataStore ).isSavingEntityRecord(
				'root',
				'site'
			),
			hasEdits: select( coreDataStore ).hasEditsForEntityRecord(
				'root',
				'site',
				undefined
			),
		} ),
		[]
	);

	const { saveEditedEntityRecord, editEntityRecord } =
		useDispatch( coreDataStore );
	const { createNotice } = useDispatch( noticesStore );

	const handleChange = ( edits: Partial< typeof settings > ) => {
		editEntityRecord( 'root', 'site', undefined, {
			pdf_embed: {
				...( typeof settings === 'object' && settings !== null
					? settings
					: {} ),
				...edits,
			},
		} );
	};

	const { validity, isValid } = useFormValidity(
		settings || {},
		fields,
		form
	);

	const saveSettings = async () => {
		if ( ! containerRef.current?.checkValidity() ) {
			return;
		}
		try {
			await saveEditedEntityRecord( 'root', 'site', undefined, {
				throwOnError: true,
			} );
			createNotice(
				'info',
				'🎯 ' + __( 'Settings saved.', 'pdf-embed' ),
				{
					type: 'snackbar',
				}
			);
		} catch ( error ) {
			const message =
				error instanceof Error ? error.message : String( error );
			createNotice( 'error', '⚠️ ' + message, {
				type: 'snackbar',
				explicitDismiss: true,
			} );
		}
	};

	// Show validation messages on load without focusing
	useEffect( () => {
		if ( validity && containerRef.current ) {
			const inputs =
				containerRef.current.querySelectorAll< HTMLInputElement >(
					'input'
				);
			inputs.forEach( ( input: HTMLInputElement ) => {
				// Dispatch 'invalid' event to trigger the validation message display
				input.dispatchEvent(
					new Event( 'invalid', { bubbles: false } )
				);
			} );
		}
	}, [ validity ] );

	if ( ! settings || ! hasResolved ) {
		return (
			<Stack
				align="center"
				direction="row"
				gap="sm"
				className={ styles.stageLoading }
			>
				<Spinner color="currentColor" />
				<span>Loading…</span>
			</Stack>
		);
	}

	return (
		<Page
			title={ __( 'Settings', 'pdf-embed' ) }
			subTitle={ __(
				'Here you can set the global settings that will be available for all Pdf Embed blocks sitewide. This settings are also valid for lightbox.',
				'pdf-embed'
			) }
			visual={ <img src={ logo } alt="PDF Embed" /> }
			actions={
				<Button
					type="submit"
					variant="solid"
					loading={ isSaving }
					disabled={ isSaving || ! hasEdits }
					onClick={ saveSettings }
				>
					{ __( 'Save', 'pdf-embed' ) }
				</Button>
			}
			hasPadding={ true }
		>
			<div className={ styles.form }>
				<Stack
					gap="lg"
					align="flex-start"
					className={ styles.content }
				>
					<Card.Root className={ styles.mainContent }>
						<Card.Header>
							<Card.Title>
								{ __( 'Global PDF Settings', 'pdf-embed' ) }
							</Card.Title>
						</Card.Header>
						<Card.Content>
							<Stack
								gap="lg"
								direction="column"
								render={
									<form
										ref={ containerRef }
										onSubmit={ ( e ) => {
											e.preventDefault();
										} }
									/>
								}
							>
								<DataForm
									data={ settings }
									fields={ fields }
									form={ form }
									validity={ validity }
									onChange={ ( edits ) =>
										handleChange( edits )
									}
								/>
								<ResetButton />
							</Stack>
						</Card.Content>
					</Card.Root>
					<Help />
				</Stack>
			</div>
		</Page>
	);
}

export { Settings };
