import { Page } from '@wordpress/admin-ui';
import { __ } from '@wordpress/i18n';
import { useRef, useEffect } from '@wordpress/element';
import { store as coreDataStore, useEntityProp, useEntityRecord } from '@wordpress/core-data';
import { store as noticesStore } from '@wordpress/notices';
import { useDispatch, useSelect } from '@wordpress/data';
import { Card, Spinner, Stack, Button } from '@wordpress/ui';
import { DataForm, useFormValidity, type Form, type Field } from '@wordpress/dataviews';
import { AdminSidebarSlot } from './sidebar-slot';
import styles from './style.module.css';
import { ResetButton } from './resetButton';

// 1. Definisci il contratto delle props
interface SettingsProps {
	title?: string;
	subtitle?: string;
	optionName: string;
	form: Form;
	fields: Field<any>[];
	logo?: string;
}

function Settings( { title, subtitle, optionName='pdf_embed', form, fields, logo }: SettingsProps ) {
	const containerRef = useRef< HTMLFormElement | null >( null );

	const {
		record,
		editedRecord,
		hasEdits,
		hasResolved,
		edit,
		save,
	} = useEntityRecord< Record< string, any > >( 'root', 'site', undefined as unknown as string );

	const isSaving = useSelect(
		( select ) =>
			select( coreDataStore ).isSavingEntityRecord( 'root', 'site', undefined ),
		[]
	);

	const settings = editedRecord?.[ optionName ] ?? {};

	const { createNotice } = useDispatch( noticesStore );

	const handleChange = ( edits: Partial< typeof settings > ) => {
		edit( {
			[ optionName ]: {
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
			await save();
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
			title={ title ?? __( 'Settings', 'pdf-embed' ) }
			subTitle={ subtitle }
			visual={ logo ? <img src={ logo } /> : null }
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
								<ResetButton optionName={ optionName } />
							</Stack>
						</Card.Content>
					</Card.Root>
					<AdminSidebarSlot />
				</Stack>
			</div>
		</Page>
	);
}

export { Settings };
