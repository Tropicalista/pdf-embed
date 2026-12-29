"use strict";
Object.defineProperties(exports, {
	__esModule: { value: true },
	[Symbol.toStringTag]: { value: "Module" }
});
let _wordpress_ui = require("@wordpress/ui");
let _wordpress_i18n = require("@wordpress/i18n");
let react_jsx_runtime = require("react/jsx-runtime");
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
if (typeof process === "undefined" || process.env.NODE_ENV !== "test") registerStyle("5787016044", "._822a02166c1a0f55__stageLoading{color:var(--wp--preset--color--base);margin:auto;max-width:300px;position:relative;top:50%}.c414e74077ccb5d1__form{box-sizing:border-box;display:flex;flex-direction:column;margin-inline:auto;max-width:800px;width:100%;& ._18a2b8ca6d301866__content{& ._7595b9cde3656683__mainContent{flex:1;min-width:0;width:100%}& ._4ad8a151731f723a__adsContainer{flex:0 0 200px;position:sticky;top:0;& ._60f6ccc54284df04__box{background-color:var(--wp-admin-theme-color);border:1px solid #b3d7ff;border-radius:8px;color:#fff;isolation:isolate;overflow:hidden;position:relative;&:before{background-color:var(--wp-admin-theme-color-darker-20);bottom:0;content:\"\";left:0;mask-image:url(\"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27><polygon points=%2712 17.7371778 5.81966011 21.5 7.49246652 14.4659011 2 9.75735421 9.2141911 9.1728642 12 2.5 14.7858089 9.1728642 22 9.75735421 16.5075335 14.4659011 18.1803399 21.5%27></polygon></svg>\");-webkit-mask-image:url(\"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27><polygon points=%2712 17.7371778 5.81966011 21.5 7.49246652 14.4659011 2 9.75735421 9.2141911 9.1728642 12 2.5 14.7858089 9.1728642 22 9.75735421 16.5075335 14.4659011 18.1803399 21.5%27></polygon></svg>\");mask-position:-100px;-webkit-mask-position:-100px;mask-repeat:no-repeat;-webkit-mask-repeat:no-repeat;mask-size:200px;-webkit-mask-size:200px;position:absolute;right:0;top:0;z-index:-10}}& ._2b412160df9e7465__starsLink{color:#fff;&:hover{color:#f5f5f5}}}@media (max-width:768px){flex-direction:column;& ._4ad8a151731f723a__adsContainer{flex:1 1 auto;position:static;width:100%}}}}");
var style_module_default = {
	"stageLoading": "_822a02166c1a0f55__stageLoading",
	"form": "c414e74077ccb5d1__form",
	"content": "_18a2b8ca6d301866__content",
	"mainContent": "_7595b9cde3656683__mainContent",
	"adsContainer": "_4ad8a151731f723a__adsContainer",
	"box": "_60f6ccc54284df04__box",
	"starsLink": "_2b412160df9e7465__starsLink"
};
// packages/admin-ui/src/components/help.tsx
function Help({ wpSlug, website, pluginName }) {
	const url = "https://wordpress.org/support/plugin/" + wpSlug;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_ui.Stack, {
		direction: "column",
		gap: "lg",
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_ui.Card.Root, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Card.Header, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Card.Title, { children: (0, _wordpress_i18n.__)("Need help?", "pdf-embed") }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_ui.Card.Content, { children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: (0, _wordpress_i18n.__)("Detailed documentation is available on the plugin website.", "pdf-embed") }),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Link, {
				href: website ?? url,
				openInNewTab: true,
				children: (0, _wordpress_i18n.__)("Documentation", "pdf-embed")
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: (0, _wordpress_i18n.__)("We would love to help you out if you need any help.", "pdf-embed") }),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Link, {
				href: url,
				openInNewTab: true,
				children: (0, _wordpress_i18n.__)("Ask a question", "pdf-embed")
			})
		] })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_ui.Card.Root, {
			className: style_module_default.box,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Card.Header, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Card.Title, { children: (0, _wordpress_i18n.__)("Do you like the plugin?", "pdf-embed") }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_ui.Card.Content, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: pluginName ? (0, _wordpress_i18n.sprintf)(
				/** translators: %s: Plugin name */
				(0, _wordpress_i18n.__)("If you like the %s plugin you can share a review to help us and spread some love!", "pdf-embed"),
				pluginName
			) : (0, _wordpress_i18n.__)("If you like this plugin you can share a review to help us and spread some love!", "pdf-embed") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_ui.Link, {
				href: url + "/reviews/#new-post",
				className: style_module_default.starsLink,
				openInNewTab: true,
				children: (0, _wordpress_i18n.__)("Rate 5 stars!", "pdf-embed")
			})] })]
		})]
	});
}
exports.default = Help;

//# sourceMappingURL=help.cjs.map