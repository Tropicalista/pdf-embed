// src/components/settings.tsx
import { Page } from '@wordpress/admin-ui';
import { __ } from '@wordpress/i18n';
import type { ReactNode } from 'react';
import { Icon, Stack, Button } from '@wordpress/ui';
import type { Form, Field } from '@wordpress/dataviews';
import { SettingsHeaderActionsSlot } from './slots';
import { useSettingsForm } from './use-settings-form';
import { SettingsContent } from './settings-content';
import { LoadingSpinner } from './spinner';

export interface SettingsLabels {
	saveButton?: string;
	savedNotice?: string;
	loading?: string;
}

export interface SettingsProps {
	title?: string;
	subtitle?: string;
	optionName: string;
	form: Form;
	fields: Field< any >[];
	logo?: string | ReactNode;
	labels?: SettingsLabels;
	showReset?: boolean;
	sidebar?: ReactNode;
	onSaveSuccess?: ( savedData: Record< string, any > ) => void;
	onSaveError?: ( error: unknown ) => void;
}

export function Settings( {
	title,
	subtitle,
	optionName,
	form,
	fields,
	logo,
	labels = {},
	showReset = true,
	sidebar,
	onSaveSuccess,
	onSaveError,
}: SettingsProps ) {
	const formState = useSettingsForm( {
		optionName,
		form,
		fields,
		savedNotice: labels.savedNotice,
		onSaveSuccess,
		onSaveError,
	} );

	const { data, hasEdits, hasResolved, isSaving, save } = formState;

	if ( ! data || ! hasResolved ) {
		return (
			<LoadingSpinner />
		);
	}

	const visual =
		typeof logo === 'string' ? <img src={ logo } alt="" /> : ( logo ?? null );

	return (
		<Page
			title={ title ?? __( 'Settings', 'formello-forms-core' ) }
			subTitle={ subtitle }
			visual={ visual }
			actions={
				<Stack direction="row" gap="sm" align="center">
					<SettingsHeaderActionsSlot fillProps={ formState } />
					<Button
						type="submit"
						variant="solid"
						loading={ isSaving }
						disabled={ isSaving || ! hasEdits }
						onClick={ save }
					>
						{ labels.saveButton ?? __( 'Save', 'formello-forms-core' ) }
					</Button>
				</Stack>
			}
			hasPadding={ true }
		>
			<SettingsContent
				optionName={ optionName }
				formState={ formState }
				showReset={ showReset }
				sidebar={ sidebar }
			/>
		</Page>
	);
}
