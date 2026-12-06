<?php
/**
 * Uninstall hook
 *
 * @package PdfEmbed
 */

defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

$pdf_embed = get_option( 'pdf_embed_api_key', false );

if ( $pdf_embed ) {
	delete_option( 'pdf_embed_api_key' );
}

delete_option( 'pdf_embed' );
