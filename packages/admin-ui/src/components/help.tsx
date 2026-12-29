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
					<Card.Title>{ __( 'Need help?', 'pdf-embed' ) }</Card.Title>
				</Card.Header>

				<Card.Content>
					<p>
						{ __(
							'Detailed documentation is available on the plugin website.',
							'pdf-embed'
						) }
					</p>

					<Link href={ website ?? url } openInNewTab>
						{ __( 'Documentation', 'pdf-embed' ) }
					</Link>
					<p>
						{ __(
							'We would love to help you out if you need any help.',
							'pdf-embed'
						) }
					</p>

					<Link
						href={ url }
						openInNewTab
					>
						{ __( 'Ask a question', 'pdf-embed' ) }
					</Link>
				</Card.Content>
			</Card.Root>
			<Card.Root className={ styles.box }>
				<Card.Header>
					<Card.Title>
						{ __( 'Do you like the plugin?', 'pdf-embed' ) }
					</Card.Title>
				</Card.Header>

				<Card.Content>
					<p>
						{ pluginName
							? sprintf(
									/* translators: %s: Plugin name */
									__(
										'If you like the %s plugin you can share a review to help us and spread some love!',
										'pdf-embed'
									),
									pluginName
							  )
							: __(
									'If you like this plugin you can share a review to help us and spread some love!',
									'pdf-embed'
							  ) }
					</p>
					<Link
						href={ url + '/reviews/#new-post' }
						className={ styles.starsLink }
						openInNewTab
					>
						{ __( 'Rate 5 stars!', 'pdf-embed' ) }
					</Link>
				</Card.Content>
			</Card.Root>
		</Stack>
	);
}
