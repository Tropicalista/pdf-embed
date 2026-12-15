"use strict";
Object.defineProperties(exports, {
	__esModule: { value: true },
	[Symbol.toStringTag]: { value: "Module" }
});
// \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
			desc = __getOwnPropDesc(from, key);
			__defProp(to, key, {
				get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
				enumerable: !desc || desc.enumerable
			});
		}
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
let _wordpress_admin_ui = require("@wordpress/admin-ui");
let _wordpress_i18n = require("@wordpress/i18n");
let _wordpress_element = require("@wordpress/element");
let _wordpress_core_data = require("@wordpress/core-data");
let _wordpress_notices = require("@wordpress/notices");
let _wordpress_data = require("@wordpress/data");
let _wordpress_ui = require("@wordpress/ui");
let _wordpress_dataviews = require("@wordpress/dataviews");
let __resetButton_tsx = require("./resetButton.cjs");
let __help_tsx = require("./help.cjs");
let react_jsx_runtime = require("react/jsx-runtime");
__help_tsx = __toESM(__help_tsx);
// node_modules/.pnpm/@wordpress+style-runtime@0.17.0/node_modules/@wordpress/style-runtime/src/index.ts
const STYLE_HASH_ATTRIBUTE = "data-wp-hash";
/**
* Returns the shared style runtime registry.
*
* The registry is stored on `globalThis` so separately bundled copies of this
* package can coordinate through the same document and style maps.
*
* @return The shared runtime registry.
*/
function getRuntime() {
	const globalScope = globalThis;
	if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
	globalScope.__wpStyleRuntime = {
		documents: /* @__PURE__ */ new Map(),
		styles: /* @__PURE__ */ new Map(),
		injectedStyles: /* @__PURE__ */ new WeakMap()
	};
	if (typeof document !== "undefined") registerDocument(document);
	return globalScope.__wpStyleRuntime;
}
/**
* Checks whether a document already contains a style tag for a hash.
*
* @param targetDocument Document to inspect.
* @param hash           Stable hash for the transformed CSS.
*
* @return Whether the style hash already exists in the document.
*/
function documentContainsStyleHash(targetDocument, hash) {
	if (!targetDocument.head) return false;
	for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE) === hash) return true;
	return false;
}
/**
* Injects a registered style into a document, unless that document already
* contains a style tag for the same hash.
*
* @param targetDocument Document to inject the style into.
* @param hash           Stable hash for the transformed CSS.
* @param css            CSS text to inject.
*/
function injectStyle(targetDocument, hash, css) {
	if (!targetDocument.head) return;
	const runtime = getRuntime();
	let injectedStyles = runtime.injectedStyles.get(targetDocument);
	if (!injectedStyles) {
		injectedStyles = /* @__PURE__ */ new Set();
		runtime.injectedStyles.set(targetDocument, injectedStyles);
	}
	if (injectedStyles.has(hash)) return;
	if (documentContainsStyleHash(targetDocument, hash)) {
		injectedStyles.add(hash);
		return;
	}
	const style = targetDocument.createElement("style");
	style.setAttribute(STYLE_HASH_ATTRIBUTE, hash);
	style.appendChild(targetDocument.createTextNode(css));
	targetDocument.head.appendChild(style);
	injectedStyles.add(hash);
}
/**
* Registers a document as a style injection target.
*
* Existing registered styles are replayed into the document immediately.
* Documents are reference-counted so multiple providers can safely register the
* same document without one cleanup removing it while another registration is
* still active.
*
* @param targetDocument Document to receive registered styles.
* @return Cleanup function that unregisters this document registration.
*/
function registerDocument(targetDocument) {
	const runtime = getRuntime();
	runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
	for (const [hash, css] of runtime.styles) injectStyle(targetDocument, hash, css);
	return () => {
		const count = runtime.documents.get(targetDocument);
		if (count === void 0) return;
		if (count <= 1) {
			runtime.documents.delete(targetDocument);
			return;
		}
		runtime.documents.set(targetDocument, count - 1);
	};
}
/**
* Registers a style and injects it into all registered documents.
*
* The hash is used as the deduplication key, so calling this repeatedly with
* the same hash will not add duplicate style tags to a document.
* Registered styles are retained for the lifetime of the page so they can be
* replayed into documents that are registered later.
*
* @param hash Stable hash for the transformed CSS.
* @param css  CSS text to inject.
*/
function registerStyle(hash, css) {
	const runtime = getRuntime();
	runtime.styles.set(hash, css);
	for (const targetDocument of runtime.documents.keys()) injectStyle(targetDocument, hash, css);
}
// packages/admin-ui/src/components/style.module.css
if (typeof process === "undefined" || process.env.NODE_ENV !== "test") registerStyle("181084d974", ".d49f21801a894786__stageLoading{color:var(--wp--preset--color--base);margin:auto;max-width:300px;position:relative;top:50%}.ab9276a2b0391eb3__form{box-sizing:border-box;display:flex;flex-direction:column;margin-inline:auto;max-width:800px;width:100%;& ._9d7529f2df146ef6__content{& ._3e780af850daab88__mainContent{flex:1}& ._70f3310857ff8c7b__adsContainer{flex:0 0 200px;position:sticky;top:0;& .eec0407b2dd1635b__box{background-color:var(--wp-admin-theme-color);border:1px solid #b3d7ff;border-radius:8px;color:#fff;isolation:isolate;overflow:hidden;position:relative;&:before{background-color:var(--wp-admin-theme-color-darker-20);bottom:0;content:\"\";left:0;mask-image:url(\"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27><polygon points=%2712 17.7371778 5.81966011 21.5 7.49246652 14.4659011 2 9.75735421 9.2141911 9.1728642 12 2.5 14.7858089 9.1728642 22 9.75735421 16.5075335 14.4659011 18.1803399 21.5%27></polygon></svg>\");-webkit-mask-image:url(\"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27><polygon points=%2712 17.7371778 5.81966011 21.5 7.49246652 14.4659011 2 9.75735421 9.2141911 9.1728642 12 2.5 14.7858089 9.1728642 22 9.75735421 16.5075335 14.4659011 18.1803399 21.5%27></polygon></svg>\");mask-position:-100px;-webkit-mask-position:-100px;mask-repeat:no-repeat;-webkit-mask-repeat:no-repeat;mask-size:200px;-webkit-mask-size:200px;position:absolute;right:0;top:0;z-index:-10}}& ._83f7b65da2f4a069__starsLink{color:#fff;&:hover{color:#f5f5f5}}}}}@media (max-width:768px){._9d7529f2df146ef6__content{flex-direction:column}}");
var style_module_default = {
	"stageLoading": "d49f21801a894786__stageLoading",
	"form": "ab9276a2b0391eb3__form",
	"content": "_9d7529f2df146ef6__content",
	"mainContent": "_3e780af850daab88__mainContent",
	"adsContainer": "_70f3310857ff8c7b__adsContainer",
	"box": "eec0407b2dd1635b__box",
	"starsLink": "_83f7b65da2f4a069__starsLink"
};
// packages/admin-ui/src/components/settings.tsx
function Settings({ name = "pdf_embed", form, fields, logo }) {
	const [settings] = (0, _wordpress_core_data.useEntityProp)("root", "site", name);
	const containerRef = (0, _wordpress_element.useRef)(null);
	const { isSaving, hasEdits, hasResolved } = (0, _wordpress_data.useSelect)((select) => ({
		hasResolved: select(_wordpress_core_data.store).hasFinishedResolution("getEntityRecord", ["root", "site"]),
		isSaving: select(_wordpress_core_data.store).isSavingEntityRecord("root", "site"),
		hasEdits: select(_wordpress_core_data.store).hasEditsForEntityRecord("root", "site", void 0)
	}), []);
	const { saveEditedEntityRecord, editEntityRecord } = (0, _wordpress_data.useDispatch)(_wordpress_core_data.store);
	const { createNotice } = (0, _wordpress_data.useDispatch)(_wordpress_notices.store);
	const handleChange = (edits) => {
		editEntityRecord("root", "site", void 0, { pdf_embed: {
			...typeof settings === "object" && settings !== null ? settings : {},
			...edits
		} });
	};
	const { validity, isValid } = (0, _wordpress_dataviews.useFormValidity)(settings || {}, fields, form);
	const saveSettings = async () => {
		if (!containerRef.current?.checkValidity()) return;
		try {
			await saveEditedEntityRecord("root", "site", void 0, { throwOnError: true });
			createNotice("info", "🎯 " + (0, _wordpress_i18n.__)("Settings saved.", "pdf-embed"), { type: "snackbar" });
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			createNotice("error", "⚠️ " + message, {
				type: "snackbar",
				explicitDismiss: true
			});
		}
	};
	(0, _wordpress_element.useEffect)(() => {
		if (validity && containerRef.current) containerRef.current.querySelectorAll("input").forEach((input) => {
			input.dispatchEvent(new Event("invalid", { bubbles: false }));
		});
	}, [validity]);
	if (!settings || !hasResolved) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_ui.Stack, {
		align: "center",
		direction: "row",
		gap: "sm",
		className: style_module_default.stageLoading,
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Spinner, { color: "currentColor" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "Loading…" })]
	});
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_admin_ui.Page, {
		title: (0, _wordpress_i18n.__)("Settings", "pdf-embed"),
		subTitle: (0, _wordpress_i18n.__)("Here you can set the global settings that will be available for all Pdf Embed blocks sitewide. This settings are also valid for lightbox.", "pdf-embed"),
		visual: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
			src: logo,
			alt: "PDF Embed"
		}),
		actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Button, {
			type: "submit",
			variant: "solid",
			loading: isSaving,
			disabled: isSaving || !hasEdits,
			onClick: saveSettings,
			children: (0, _wordpress_i18n.__)("Save", "pdf-embed")
		}),
		hasPadding: true,
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			className: style_module_default.form,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_ui.Stack, {
				gap: "lg",
				align: "flex-start",
				className: style_module_default.content,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_ui.Card.Root, {
					className: style_module_default.mainContent,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Card.Header, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Card.Title, { children: (0, _wordpress_i18n.__)("Global PDF Settings", "pdf-embed") }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Card.Content, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_ui.Stack, {
						gap: "lg",
						direction: "column",
						render: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("form", {
							ref: containerRef,
							onSubmit: (e) => {
								e.preventDefault();
							}
						}),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_dataviews.DataForm, {
							data: settings,
							fields,
							form,
							validity,
							onChange: (edits) => handleChange(edits)
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(__resetButton_tsx.ResetButton, {})]
					}) })]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(__help_tsx.default, {})]
			})
		})
	});
}
exports.Settings = Settings;

//# sourceMappingURL=settings.cjs.map