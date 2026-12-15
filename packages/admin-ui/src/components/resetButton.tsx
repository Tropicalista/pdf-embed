import { __ } from '@wordpress/i18n';
import { useDispatch, useSelect } from '@wordpress/data';
import { AlertDialog, Button } from '@wordpress/ui';
import { store as noticesStore } from '@wordpress/notices';
import { store as coreDataStore } from '@wordpress/core-data';

interface ResetButtonProps {
	optionName: string;
}

function ResetButton( { optionName }: ResetButtonProps ) {
	const { isSaving } = useSelect(
		( select ) => ( {
			isSaving: select( coreDataStore ).isSavingEntityRecord(
				'root',
				'site'
			),
		} ),
		[]
	);

	const { saveEntityRecord } = useDispatch( coreDataStore );
	const { createSuccessNotice } = useDispatch( noticesStore );

	const resetSettings = async () => {
		await saveEntityRecord( 'root', 'site', {
			[optionName]: null,
		} );
		createSuccessNotice(
			__( 'Settings reset successfully.', 'pdf-embed' ),
			{ type: 'snackbar' }
		);
	};

	return (
		<div className="experiments-page__footer">
			<AlertDialog.Root onConfirm={ resetSettings }>
				<AlertDialog.Trigger
					nativeButton={ true }
					disabled={ isSaving }
					render={ ( { onClick, ...props } ) => (
						<Button
							variant="minimal"
							{ ...props }
							onClick={ onClick }
						>
							{ __( 'Reset settings', 'pdf-embed' ) }
						</Button>
					) }
				></AlertDialog.Trigger>
				<AlertDialog.Popup
					title={ __( 'Reset settings', 'pdf-embed' ) }
					intent="irreversible"
				>
					{ __(
						'Are you sure you want to reset the settings?',
						'pdf-embed'
					) }
				</AlertDialog.Popup>
			</AlertDialog.Root>
		</div>
	);
}

export { ResetButton };
