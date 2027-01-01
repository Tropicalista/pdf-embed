import { Card, Stack, Link } from '@wordpress/ui';
import styles from './style.module.css';

import { __, sprintf } from '@wordpress/i18n';

export interface HelpProps {
	wpSlug: string;
	website?: string;
	pluginName?: string;
}

export default function Help( { wpSlug, website, pluginName }: HelpProps ) {
	const url = 'https://wordpress.org/support/plugin/'  + wpSlug;
	return (
		<Stack direction="column" gap="lg">
			<Card.Root>
				<Card.Header>
					<Card.Title>{ __( 'Need help?', 'formello-forms-core' ) }</Card.Title>
				</Card.Header>

				<Card.Content>
					<p>
						{ __(
							'Detailed documentation is available on the plugin website.',
							'formello-forms-core'
						) }
					</p>

					<Link href={ website ?? url } openInNewTab>
						{ __( 'Documentation', 'formello-forms-core' ) }
					</Link>
					<p>
						{ __(
							'We would love to help you out if you need any help.',
							'formello-forms-core'
						) }
					</p>

					<Link
						href={ url }
						openInNewTab
					>
						{ __( 'Ask a question', 'formello-forms-core' ) }
					</Link>
				</Card.Content>
			</Card.Root>
			<Card.Root className={ styles.box }>
				<Card.Header>
					<Card.Title>
						{ __( 'Do you like the plugin?', 'formello-forms-core' ) }
					</Card.Title>
				</Card.Header>

				<Card.Content>
					<p>
						{ pluginName
							? sprintf(
									/* translators: %s: Plugin name */
									__(
										'If you like the %s plugin you can share a review to help us and spread some love!',
										'formello-forms-core'
									),
									pluginName
							  )
							: __(
									'If you like this plugin you can share a review to help us and spread some love!',
									'formello-forms-core'
							  ) }
					</p>
					<Link
						href={ url + '/reviews/#new-post' }
						className={ styles.starsLink }
						openInNewTab
					>
						{ __( 'Rate 5 stars!', 'formello-forms-core' ) }
					</Link>
				</Card.Content>
			</Card.Root>
		</Stack>
	);
}
