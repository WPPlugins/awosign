<?php
/**
 * Uninstall AwoSign
 *
 * Removes saved workspace and migration backup options from the WordPress database.
 */
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
    exit;
}

delete_option( 'awosign_workspace_data_v1' );
delete_option( 'awosign_workspace_backup_prev' );
delete_option( 'awosign_license_state_v1' );

