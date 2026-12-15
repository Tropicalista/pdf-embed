import { createSlotFill, SlotFillProvider } from '@wordpress/components';
import type { ReactNode } from 'react';

const { Fill, Slot } = createSlotFill( 'TropicalistaAdminUISidebar' );

export const AdminSidebarFill = Fill;
export const AdminSidebarSlot = Slot;

export function SettingsProvider( { children }: { children: ReactNode } ) {
	return <SlotFillProvider>{ children }</SlotFillProvider>;
}