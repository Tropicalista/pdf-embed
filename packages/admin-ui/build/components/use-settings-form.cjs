"use strict";
Object.defineProperties(exports, {
	__esModule: { value: true },
	[Symbol.toStringTag]: { value: "Module" }
});
let _wordpress_element = require("@wordpress/element");
let _wordpress_i18n = require("@wordpress/i18n");
let _wordpress_core_data = require("@wordpress/core-data");
let _wordpress_notices = require("@wordpress/notices");
let _wordpress_data = require("@wordpress/data");
let _wordpress_dataviews = require("@wordpress/dataviews");
// packages/admin-ui/src/components/use-settings-form.tsx
const EMPTY_SETTINGS = {};
function useSettingsForm({ optionName, form, fields, savedNotice, onSaveSuccess, onSaveError }) {
	const formRef = (0, _wordpress_element.useRef)(null);
	const { record, editedRecord, hasEdits, hasResolved, edit, save } = (0, _wordpress_core_data.useEntityRecord)("root", "site", void 0);
	const isSaving = (0, _wordpress_data.useSelect)((select) => select(_wordpress_core_data.store).isSavingEntityRecord("root", "site", void 0), []);
	const settings = (0, _wordpress_element.useMemo)(() => editedRecord?.[optionName] ?? EMPTY_SETTINGS, [editedRecord, optionName]);
	const { createNotice } = (0, _wordpress_data.useDispatch)(_wordpress_notices.store);
	const handleChange = (0, _wordpress_element.useCallback)((edits) => {
		edit({ [optionName]: {
			...typeof settings === "object" && settings !== null ? settings : {},
			...edits
		} });
	}, [
		edit,
		optionName,
		settings
	]);
	const { validity, isValid } = (0, _wordpress_dataviews.useFormValidity)(settings || {}, fields, form);
	const saveSettings = (0, _wordpress_element.useCallback)(async () => {
		if (formRef.current && !formRef.current.checkValidity()) return false;
		try {
			const saved = await save();
			createNotice("info", savedNotice ?? "🎯 " + (0, _wordpress_i18n.__)("Settings saved.", "pdf-embed"), { type: "snackbar" });
			onSaveSuccess?.(saved?.[optionName] ?? settings);
			return true;
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			createNotice("error", "⚠️ " + message, {
				type: "snackbar",
				explicitDismiss: true
			});
			onSaveError?.(error);
			return false;
		}
	}, [
		save,
		createNotice,
		savedNotice,
		onSaveSuccess,
		onSaveError,
		optionName,
		settings
	]);
	return {
		data: settings,
		record: record?.[optionName] ?? {},
		hasEdits,
		hasResolved,
		isSaving,
		isValid,
		validity,
		formRef,
		onChange: handleChange,
		save: saveSettings,
		dataFormProps: {
			data: settings,
			fields,
			form,
			validity,
			onChange: handleChange
		}
	};
}
exports.useSettingsForm = useSettingsForm;

//# sourceMappingURL=use-settings-form.cjs.map