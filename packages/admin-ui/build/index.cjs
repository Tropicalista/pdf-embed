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
let __components_settings_content_tsx = require("./components/settings-content.cjs");
let __components_help_tsx = require("./components/help.cjs");
let __components_spinner_tsx = require("./components/spinner.cjs");
let __components_resetButton_tsx = require("./components/resetButton.cjs");
let __components_use_settings_form_tsx = require("./components/use-settings-form.cjs");
let __components_slots_tsx = require("./components/slots.cjs");
__components_help_tsx = __toESM(__components_help_tsx);
Object.defineProperty(exports, "AdminSidebarFill", {
	enumerable: true,
	get: function() {
		return __components_slots_tsx.AdminSidebarFill;
	}
});
Object.defineProperty(exports, "Help", {
	enumerable: true,
	get: function() {
		return __components_help_tsx.default;
	}
});
Object.defineProperty(exports, "LoadingSpinner", {
	enumerable: true,
	get: function() {
		return __components_spinner_tsx.LoadingSpinner;
	}
});
Object.defineProperty(exports, "ResetButton", {
	enumerable: true,
	get: function() {
		return __components_resetButton_tsx.ResetButton;
	}
});
Object.defineProperty(exports, "Settings", {
	enumerable: true,
	get: function() {
		return __components_settings_tsx.Settings;
	}
});
Object.defineProperty(exports, "SettingsAfterFormFill", {
	enumerable: true,
	get: function() {
		return __components_slots_tsx.SettingsAfterFormFill;
	}
});
Object.defineProperty(exports, "SettingsBeforeFormFill", {
	enumerable: true,
	get: function() {
		return __components_slots_tsx.SettingsBeforeFormFill;
	}
});
Object.defineProperty(exports, "SettingsContent", {
	enumerable: true,
	get: function() {
		return __components_settings_content_tsx.SettingsContent;
	}
});
Object.defineProperty(exports, "SettingsHeaderActionsFill", {
	enumerable: true,
	get: function() {
		return __components_slots_tsx.SettingsHeaderActionsFill;
	}
});
Object.defineProperty(exports, "SettingsHeaderActionsSlot", {
	enumerable: true,
	get: function() {
		return __components_slots_tsx.SettingsHeaderActionsSlot;
	}
});
Object.defineProperty(exports, "SettingsPage", {
	enumerable: true,
	get: function() {
		return __components_settings_tsx.Settings;
	}
});
Object.defineProperty(exports, "SettingsProvider", {
	enumerable: true,
	get: function() {
		return __components_slots_tsx.SettingsProvider;
	}
});
Object.defineProperty(exports, "useSettingsForm", {
	enumerable: true,
	get: function() {
		return __components_use_settings_form_tsx.useSettingsForm;
	}
});
