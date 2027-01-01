// src/components/settings-content.tsx
import type { ReactNode } from 'react';
import { Stack } from '@wordpress/ui';
import { DataForm } from '@wordpress/dataviews';
import {
	AdminSidebarSlot,
	SettingsBeforeFormSlot,
	SettingsAfterFormSlot,
} from './slots';
import type { useSettingsForm } from './use-settings-form';
import styles from './style.module.css';
import { ResetButton } from './resetButton';

export type SettingsFormState = ReturnType< typeof useSettingsForm >;

export interface SettingsContentProps {
	optionName: string;
	formState: SettingsFormState;
	showReset?: boolean;
	sidebar?: ReactNode;
}

export function SettingsContent( {
	optionName,
	formState,
	showReset = true,
	sidebar,
}: SettingsContentProps ) {
	const { formRef, dataFormProps } = formState;

	return (
		<div className={ styles.form }>
			<Stack gap="lg" align="flex-start" className={ styles.content }>
				<Stack
					gap="lg"
					direction="column"
					className={ styles.mainContent }
					render={
						<form
							ref={ formRef }
							onSubmit={ ( e ) => {
								e.preventDefault();
							} }
						/>
					}
				>
					<SettingsBeforeFormSlot fillProps={ formState } />

					<DataForm { ...dataFormProps } />

					<SettingsAfterFormSlot fillProps={ formState }>
						{ showReset && <ResetButton optionName={ optionName } /> }
					</SettingsAfterFormSlot>
				</Stack>

				<AdminSidebarSlot fillProps={ formState }>
					{ sidebar }
				</AdminSidebarSlot>
			</Stack>
		</div>
	);
}
