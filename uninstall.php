<?php
/**
 * Uninstall AwoSign
 *
 * Removes saved workspace options from the WordPress database.
 */
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
    exit;
}

delete_option( 'awosign_workspace_data_v1' );
