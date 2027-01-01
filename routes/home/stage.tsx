import {
	SettingsContent,
	useSettingsForm,
	Help,
	LoadingSpinner
} from '@formello-forms/admin-ui';
import { Page } from '@wordpress/admin-ui';
import { Button, Stack } from '@wordpress/ui';
import { fields } from './constants';
import type { Form } from '@wordpress/dataviews';
import { __ } from '@wordpress/i18n';
import { database } from '@wordpress/icons';
						
// @ts-expect-error SVG assets are resolved by the build tool.
import logo from '../../assets/logo.svg';

const form: Form = {
	fields: [
		{
			id: 'permalinks',
			layout: {
				type: 'card' as const,
				isCollapsible: false,
				headingLevel: 1,
			},
			children: [
				'apiKey',
				'embedMode',
				'showZoomControl',
				'showAnnotationTools',
				'showFullScreen',
				'defaultViewMode',
				'height',
				'enableFormFilling',
				'showDownloadPDF',
				'showPrintPDF',
				'exitPDFViewerType',
				'showThumbnails',
				'showBookmarks',
				'enableLinearization',
				'enableAnnotationAPIs',
				'includePDFAnnotations',
				'enableSearchAPIs',
				'enableTextSelection',
				'showDisabledSaveButton',
				'focusOnRendering',
				'showFullScreenViewButton',
				'dockPageControls',
				'measurementId'
			],
		},
	],
};

function Stage() {
	const formState = useSettingsForm( {
		optionName: 'pdf_embed',
		fields,
		form,
	} );

	if ( ! formState.hasResolved ) {
		return <LoadingSpinner />;
	}

	return (

		<Page
			title={ __( 'Settings', 'pdf-embed' ) }
			subTitle={ __( 'Here you can set the global settings that will be available for all Pdf Embed blocks sitewide. This settings are also valid for lightbox.', 'pdf-embed' ) }
			hasPadding={ true }
			visual={ <img src={ logo } alt="" /> }
			actions={
				<Stack direction="row" gap="sm">
					<Button
						type="submit"
						variant="solid"
						size="compact"
						loading={ formState.isSaving }
						disabled={ formState.isSaving || ! formState.hasEdits }
						onClick={ formState.save }
					>
						<Button.Icon icon={ database } />
						{ __( 'Salva impostazioni', 'pdf-embed' ) }
					</Button>
				</Stack>
			}
		>
			<SettingsContent
				optionName="pdf_embed"
				formState={ formState }
				sidebar={ <Help wpSlug="pdf-embed" /> }
			/>
		</Page>
	);
}

export { Stage as stage };
