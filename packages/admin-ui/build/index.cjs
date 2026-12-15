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
let __components_settings_tsx = require("./components/settings.cjs");
let __components_help_tsx = require("./components/help.cjs");
let __components_sidebar_slot_tsx = require("./components/sidebar-slot.cjs");
__components_help_tsx = __toESM(__components_help_tsx);
Object.defineProperty(exports, "AdminSidebarFill", {
	enumerable: true,
	get: function() {
		return __components_sidebar_slot_tsx.AdminSidebarFill;
	}
});
Object.defineProperty(exports, "Help", {
	enumerable: true,
	get: function() {
		return __components_help_tsx.default;
	}
});
Object.defineProperty(exports, "Settings", {
	enumerable: true,
	get: function() {
		return __components_settings_tsx.Settings;
	}
});
Object.defineProperty(exports, "SettingsProvider", {
	enumerable: true,
	get: function() {
		return __components_sidebar_slot_tsx.SettingsProvider;
	}
});
