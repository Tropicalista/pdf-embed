"use strict";
Object.defineProperties(exports, {
	__esModule: { value: true },
	[Symbol.toStringTag]: { value: "Module" }
});
let _wordpress_components = require("@wordpress/components");
let react_jsx_runtime = require("react/jsx-runtime");
// packages/admin-ui/src/components/sidebar-slot.tsx
const { Fill, Slot } = (0, _wordpress_components.createSlotFill)("TropicalistaAdminUISidebar");
const AdminSidebarFill = Fill;
const AdminSidebarSlot = Slot;
function SettingsProvider({ children }) {
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.SlotFillProvider, { children });
}
exports.AdminSidebarFill = AdminSidebarFill;
exports.AdminSidebarSlot = AdminSidebarSlot;
exports.SettingsProvider = SettingsProvider;

//# sourceMappingURL=sidebar-slot.cjs.map