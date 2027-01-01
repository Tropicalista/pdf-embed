import { useRef, useEffect, useCallback, useMemo } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { store as coreDataStore, useEntityRecord } from '@wordpress/core-data';
import { store as noticesStore } from '@wordpress/notices';
import { useDispatch, useSelect } from '@wordpress/data';
import { useFormValidity, type Form, type Field } from '@wordpress/dataviews';

const EMPTY_SETTINGS: Record< string, any > = {};

export interface UseSettingsFormOptions {
	optionName: string;
	form: Form;
	fields: Field<any>[];
	savedNotice?: string;
	onSaveSuccess?: (savedData: Record<string, any>) => void;
	onSaveError?: (error: unknown) => void;
}

export function useSettingsForm({
	optionName,
	form,
	fields,
	savedNotice,
	onSaveSuccess,
	onSaveError,
}: UseSettingsFormOptions) {
	const formRef = useRef<HTMLFormElement | null>(null);

	const {
		record,
		editedRecord,
		hasEdits,
		hasResolved,
		edit,
		save,
	} = useEntityRecord<Record<string, any>>(
		'root',
		'site',
		undefined as unknown as string
	);

	const isSaving = useSelect(
		(select) =>
			select(coreDataStore).isSavingEntityRecord('root', 'site', undefined),
		[]
	);

	const settings = useMemo(
		() => editedRecord?.[optionName] ?? EMPTY_SETTINGS,
		[editedRecord, optionName]
	);
	const { createNotice } = useDispatch(noticesStore);

	const handleChange = useCallback(
		(edits: Partial<typeof settings>) => {
			edit({
				[optionName]: {
					...(typeof settings === 'object' && settings !== null
						? settings
						: {}),
					...edits,
				},
			});
		},
		[edit, optionName, settings]
	);

	const { validity, isValid } = useFormValidity(
		settings || {},
		fields,
		form
	);

	const saveSettings = useCallback(async () => {
		if (formRef.current && !formRef.current.checkValidity()) {
			return false;
		}
		try {
			const saved = await save();
			createNotice(
				'info',
				savedNotice ?? '🎯 ' + __('Settings saved.', 'formello-forms-core'),
				{ type: 'snackbar' }
			);
			onSaveSuccess?.(saved?.[optionName] ?? settings);
			return true;
		} catch (error) {
			const message =
				error instanceof Error ? error.message : String(error);
			createNotice('error', '⚠️ ' + message, {
				type: 'snackbar',
				explicitDismiss: true,
			});
			onSaveError?.(error);
			return false;
		}
	}, [save, createNotice, savedNotice, onSaveSuccess, onSaveError, optionName, settings]);

	// Triggera i messaggi di validazione nativi al caricamento
	/*useEffect(() => {
		if (validity && formRef.current) {
			const inputs =
				formRef.current.querySelectorAll<HTMLInputElement>('input');
			inputs.forEach((input) => {
				input.dispatchEvent(new Event('invalid', { bubbles: false }));
			});
		}
	}, [validity]);*/

	return {
		// Dati & Stato
		data: settings,
		record: record?.[optionName] ?? {},
		hasEdits,
		hasResolved,
		isSaving,
		isValid,
		validity,

		// Azioni & Ref
		formRef,
		onChange: handleChange,
		save: saveSettings,

		// Props pronte da passare direttamente a <DataForm />
		dataFormProps: {
			data: settings,
			fields,
			form,
			validity,
			onChange: handleChange,
		},
	};
}
