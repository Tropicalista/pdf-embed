export {
	Settings,
	Settings as SettingsPage,
	type SettingsProps,
	type SettingsLabels,
} from './components/settings';

export {
	SettingsContent,
	type SettingsContentProps,
	type SettingsFormState,
} from './components/settings-content';

export {
	default as Help,
	type HelpProps,
} from './components/help';

export {
	LoadingSpinner,
} from './components/spinner';

export {
	ResetButton,
	type ResetButtonProps,
	type ResetButtonLabels,
} from './components/resetButton';

// Hook Headless (logica DataForm + WordPress Settings)
export {
	useSettingsForm,
	type UseSettingsFormOptions,
} from './components/use-settings-form';

// Slot & Fill (aggiornato da ./components/sidebar-slot a ./components/slots)
export {
	SettingsProvider,
	AdminSidebarFill,
	SettingsHeaderActionsSlot,
	SettingsHeaderActionsFill,
	SettingsBeforeFormFill,
	SettingsAfterFormFill,
	type SlotComponentProps,
} from './components/slots';

