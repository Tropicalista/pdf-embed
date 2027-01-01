import { Spinner, Stack, Button } from '@wordpress/ui';
import { __ } from '@wordpress/i18n';
import styles from './style.module.css';

export function LoadingSpinner() {
    return (
			<Stack
				align="center"
				direction="row"
				gap="sm"
				className={ styles.stageLoading }
			>
				<Spinner color="currentColor" />
				<span>{ __( 'Loading…', 'formello-forms-core' ) }</span>
			</Stack>
    );
}