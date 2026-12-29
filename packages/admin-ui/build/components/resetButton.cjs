"use strict";
Object.defineProperties(exports, {
	__esModule: { value: true },
	[Symbol.toStringTag]: { value: "Module" }
});
let _wordpress_i18n = require("@wordpress/i18n");
let _wordpress_data = require("@wordpress/data");
let _wordpress_ui = require("@wordpress/ui");
let _wordpress_notices = require("@wordpress/notices");
let _wordpress_core_data = require("@wordpress/core-data");
let react_jsx_runtime = require("react/jsx-runtime");
// packages/admin-ui/src/components/resetButton.tsx
function ResetButton({ optionName, labels = {}, variant = "minimal", onResetSuccess }) {
	const isSaving = (0, _wordpress_data.useSelect)((select) => select(_wordpress_core_data.store).isSavingEntityRecord("root", "site", void 0), []);
	const { saveEntityRecord } = (0, _wordpress_data.useDispatch)(_wordpress_core_data.store);
	const { createSuccessNotice, createErrorNotice } = (0, _wordpress_data.useDispatch)(_wordpress_notices.store);
	const resetSettings = async () => {
		try {
			await saveEntityRecord("root", "site", { [optionName]: null });
			createSuccessNotice(labels.successNotice ?? (0, _wordpress_i18n.__)("Settings reset successfully.", "pdf-embed"), { type: "snackbar" });
			onResetSuccess?.();
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			createErrorNotice("⚠️ " + message, {
				type: "snackbar",
				explicitDismiss: true
			});
		}
	};
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_ui.AlertDialog.Root, {
		onConfirm: resetSettings,
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.AlertDialog.Trigger, {
			nativeButton: true,
			disabled: isSaving,
			render: ({ onClick, ...props }) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Button, {
				variant,
				...props,
				onClick,
				children: labels.trigger ?? (0, _wordpress_i18n.__)("Reset settings", "pdf-embed")
			})
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.AlertDialog.Popup, {
			title: labels.dialogTitle ?? (0, _wordpress_i18n.__)("Reset settings", "pdf-embed"),
			intent: "irreversible",
			children: labels.dialogMessage ?? (0, _wordpress_i18n.__)("Are you sure you want to reset the settings?", "pdf-embed")
		})]
	});
}
exports.ResetButton = ResetButton;

//# sourceMappingURL=resetButton.cjs.map