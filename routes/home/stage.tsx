import {
	Settings,
	SettingsProvider,
	AdminSidebarFill,
	Help,
} from '@pdf-embed/admin-ui';
import { fields } from './constants';
// @ts-expect-error SVG assets are resolved by the build tool.
import logo from '../../assets/logo.svg';

const form = {
	fields: [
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
		'measurementId',
	],
	layout: {
		labelPosition: undefined,
		type: 'regular' as const,
	},
};

function Stage() {

	return (

		<SettingsProvider>
			<Settings 
				optionName="pdf_embed" 
				form={ form } 
				fields={ fields } 
				logo={ logo }
			/>

			<AdminSidebarFill>
				<Help wpSlug="pdf-embed" website="https://wordpress.org/plugins/pdf-embed/" />
			</AdminSidebarFill>
		</SettingsProvider>
	);
}

export { Stage as stage };
