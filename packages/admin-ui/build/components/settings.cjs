"use strict";
Object.defineProperties(exports, {
	__esModule: { value: true },
	[Symbol.toStringTag]: { value: "Module" }
});
let _wordpress_admin_ui = require("@wordpress/admin-ui");
let _wordpress_i18n = require("@wordpress/i18n");
let _wordpress_ui = require("@wordpress/ui");
let __slots_tsx = require("./slots.cjs");
let __use_settings_form_tsx = require("./use-settings-form.cjs");
let __settings_content_tsx = require("./settings-content.cjs");
let __spinner_tsx = require("./spinner.cjs");
let react_jsx_runtime = require("react/jsx-runtime");
// packages/admin-ui/src/components/settings.tsx
function Settings({ title, subtitle, optionName, form, fields, logo, labels = {}, showReset = true, sidebar, onSaveSuccess, onSaveError }) {
	const formState = (0, __use_settings_form_tsx.useSettingsForm)({
		optionName,
		form,
		fields,
		savedNotice: labels.savedNotice,
		onSaveSuccess,
		onSaveError
	});
	const { data, hasEdits, hasResolved, isSaving, save } = formState;
	if (!data || !hasResolved) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(__spinner_tsx.LoadingSpinner, {});
	const visual = typeof logo === "string" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
		src: logo,
		alt: ""
	}) : logo ?? null;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_admin_ui.Page, {
		title: title ?? (0, _wordpress_i18n.__)("Settings", "pdf-embed"),
		subTitle: subtitle,
		visual,
		actions: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_ui.Stack, {
			direction: "row",
			gap: "sm",
			align: "center",
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(__slots_tsx.SettingsHeaderActionsSlot, { fillProps: formState }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Button, {
				type: "submit",
				variant: "solid",
				loading: isSaving,
				disabled: isSaving || !hasEdits,
				onClick: save,
				children: labels.saveButton ?? (0, _wordpress_i18n.__)("Save", "pdf-embed")
			})]
		}),
		hasPadding: true,
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(__settings_content_tsx.SettingsContent, {
			optionName,
			formState,
			showReset,
			sidebar
		})
	});
}
exports.Settings = Settings;

//# sourceMappingURL=settings.cjs.map