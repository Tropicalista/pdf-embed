import { createSlotFill, SlotFillProvider } from '@wordpress/components';
import type { ElementType, ReactNode } from 'react';
import styles from './style.module.css';

export interface SlotComponentProps {
	children?: ReactNode;
	fillProps?: Record< string, any >;
	as?: ElementType;
	className?: string;
}

function createStandardSlot( name: string, defaultAs?: ElementType, defaultClassName?: string ) {
	const { Fill, Slot } = createSlotFill( name );

	function CustomSlot( {
		children,
		fillProps,
		as: Tag = defaultAs,
		className = defaultClassName,
	}: SlotComponentProps ) {
		return (
			<Slot fillProps={ fillProps }>
				{ ( fills ) => {
					const activeFills = fills ?? [];
					if ( ! children && activeFills?.length === 0 ) {
						return null;
					}

					if ( Tag ) {
						return (
							<Tag className={ className }>
								{ children }
								{ activeFills }
							</Tag>
						);
					}

					return (
						<>
							{ children }
							{ activeFills }
						</>
					);
				} }
			</Slot>
		);
	}

	return { Fill, Slot: CustomSlot };
}

// Definizione di tutti gli slot senza duplicazione
export const {
	Fill: AdminSidebarFill,
	Slot: AdminSidebarSlot,
} = createStandardSlot( 'PdfEmbedAdminUISidebar', 'aside', styles.adsContainer );

export const {
	Fill: SettingsHeaderActionsFill,
	Slot: SettingsHeaderActionsSlot,
} = createStandardSlot( 'PdfEmbedAdminUIHeaderActions' );

export const {
	Fill: SettingsBeforeFormFill,
	Slot: SettingsBeforeFormSlot,
} = createStandardSlot( 'PdfEmbedAdminUIBeforeForm' );

export const {
	Fill: SettingsAfterFormFill,
	Slot: SettingsAfterFormSlot,
} = createStandardSlot( 'PdfEmbedAdminUIAfterForm' );

// Provider principale
export function SettingsProvider( { children }: { children: ReactNode } ) {
	return <SlotFillProvider>{ children }</SlotFillProvider>;
}
