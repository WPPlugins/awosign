<?php
/**
 * Plugin Name: AwoSign
 * Description: Free private workspace for email signatures, digital contact cards and two-sided printable business cards.
 * Version: 1.0.1
 * Requires at least: 6.4
 * Requires PHP: 7.4
 * Author: AwoSign
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: awosign
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }
function awosign_register_menu() {
    add_menu_page( 'AwoSign', 'AwoSign', 'manage_options', 'awosign', 'awosign_render_page', 'dashicons-id-alt', 80 );
}
add_action( 'admin_menu', 'awosign_register_menu' );
function awosign_enqueue_assets( $hook ) {
    if ( 'toplevel_page_awosign' !== $hook || ! current_user_can( 'manage_options' ) ) { return; }
    wp_enqueue_style( 'awosign-designer', plugins_url( 'assets/designer.css', __FILE__ ), array(), '1.0.1' );
    wp_enqueue_script( 'awosign-qrcode', plugins_url( 'assets/qrcode.js', __FILE__ ), array(), '1.4.4', true );
    wp_enqueue_script( 'awosign-designer', plugins_url( 'assets/designer.js', __FILE__ ), array( 'awosign-qrcode' ), '1.0.1', true );
}
add_action( 'admin_enqueue_scripts', 'awosign_enqueue_assets' );
function awosign_render_page() {
    if ( ! current_user_can( 'manage_options' ) ) {
        wp_die( esc_html__( 'You do not have permission to access this page.', 'awosign' ) );
    }
    require __DIR__ . '/designer-view.php';
}
