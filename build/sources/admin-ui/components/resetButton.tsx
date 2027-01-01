import { __ } from '@wordpress/i18n';
import { useDispatch, useSelect } from '@wordpress/data';
import { AlertDialog, Button } from '@wordpress/ui';
import { store as noticesStore } from '@wordpress/notices';
import { store as coreDataStore } from '@wordpress/core-data';

export interface ResetButtonLabels {
	trigger?: string;
	dialogTitle?: string;
	dialogMessage?: string;
	successNotice?: string;
}

export interface ResetButtonProps {
	optionName: string;
	labels?: ResetButtonLabels;
	variant?: 'minimal' | 'outline' | 'solid';
	onResetSuccess?: () => void;
}

function ResetButton( {
	optionName,
	labels = {},
	variant = 'minimal',
	onResetSuccess,
}: ResetButtonProps ) {
	const isSaving = useSelect(
		( select ) =>
			select( coreDataStore ).isSavingEntityRecord( 'root', 'site', undefined ),
		[]
	);

	const { saveEntityRecord } = useDispatch( coreDataStore );
	const { createSuccessNotice, createErrorNotice } = useDispatch( noticesStore );

	const resetSettings = async () => {
		try {
			await saveEntityRecord( 'root', 'site', {
				[ optionName ]: null,
			} );
			createSuccessNotice(
				labels.successNotice ??
					__( 'Settings reset successfully.', 'formello-forms-core' ),
				{ type: 'snackbar' }
			);
			onResetSuccess?.();
		} catch ( error ) {
			const message =
				error instanceof Error ? error.message : String( error );
			createErrorNotice( '⚠️ ' + message, {
				type: 'snackbar',
				explicitDismiss: true,
			} );
		}
	};

	return (
		<AlertDialog.Root onConfirm={ resetSettings }>
			<AlertDialog.Trigger
				nativeButton={ true }
				disabled={ isSaving }
				render={ ( { onClick, ...props } ) => (
					<Button
						variant={ variant }
						{ ...props }
						onClick={ onClick }
					>
						{ labels.trigger ?? __( 'Reset settings', 'formello-forms-core' ) }
					</Button>
				) }
			/>
			<AlertDialog.Popup
				title={ labels.dialogTitle ?? __( 'Reset settings', 'formello-forms-core' ) }
				intent="irreversible"
			>
				{ labels.dialogMessage ??
					__(
						'Are you sure you want to reset the settings?',
						'formello-forms-core'
					) }
			</AlertDialog.Popup>
		</AlertDialog.Root>
	);
}

export { ResetButton };
