<?php
/**
 * Plugin Name: AwoSign
 * Description: Free workspace for multi-template email signatures, digital contact cards, multi-staff profiles, [awosign] shortcode, and 600 DPI printable business cards.
 * Version: 1.3.0
 * Requires at least: 6.4
 * Requires PHP: 7.4
 * Author: AwoSign
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: awosign
 */
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

define( 'AWOSIGN_VERSION', '1.3.0' );
define( 'AWOSIGN_OPTION_KEY', 'awosign_workspace_data_v1' );

/**
 * Resolve WordPress Custom Logo or Site Icon URL if available.
 */
function awosign_get_wp_site_logo_url() {
    $custom_logo_id = get_theme_mod( 'custom_logo' );
    if ( $custom_logo_id ) {
        $url = wp_get_attachment_image_url( $custom_logo_id, 'full' );
        if ( $url ) {
            return $url;
        }
    }
    $site_icon = get_site_icon_url( 512 );
    return $site_icon ? $site_icon : '';
}

/**
 * Default workspace state structure.
 */
function awosign_get_default_workspace() {
    $site_name = get_bloginfo( 'name' );
    $site_url  = home_url( '/' );
    return array(
        'version'         => 3,
        'activeProfileId' => 'prof_1',
        'brand'           => array(
            'company'     => $site_name ? $site_name : 'Example Studio',
            'brand'       => '#172e49',
            'accent'      => '#e7b52e',
            'website'     => $site_url ? $site_url : 'https://example.com',
            'address'     => '123 Example Street, Istanbul, TR',
            'logo'        => '',
            'logoUrl'     => awosign_get_wp_site_logo_url(),
            'sigTemplate' => 'classic',
            'language'    => 'tr',
            'theme'       => 'auto',
        ),
        'profiles'        => array(
            array(
                'id'      => 'prof_1',
                'person'  => 'Alex Morgan',
                'job'     => 'Creative Director',
                'phone'   => '+90 555 123 4567',
                'email'   => 'alex@example.com',
                'qrMode'  => 'url',
                'qrUrl'   => '',
                'social'  => array(
                    'LinkedIn'  => array( 'enabled' => true, 'value' => 'example' ),
                    'Instagram' => array( 'enabled' => true, 'value' => 'example' ),
                    'Facebook'  => array( 'enabled' => true, 'value' => 'example' ),
                ),
            ),
        ),
    );
}

/**
 * Retrieve saved workspace or defaults.
 */
function awosign_get_workspace() {
    $saved = get_option( AWOSIGN_OPTION_KEY, null );
    if ( ! is_array( $saved ) || empty( $saved['profiles'] ) || ! is_array( $saved['profiles'] ) ) {
        return awosign_get_default_workspace();
    }
    return $saved;
}

/**
 * Register WP Admin Menu.
 */
function awosign_register_menu() {
    add_menu_page(
        'AwoSign',
        'AwoSign',
        'manage_options',
        'awosign',
        'awosign_render_page',
        'dashicons-id-alt',
        80
    );
}
add_action( 'admin_menu', 'awosign_register_menu' );

/**
 * Enqueue Admin Designer Assets + WP Media Library + Localize Saved Workspace & Nonce.
 */
function awosign_enqueue_assets( $hook ) {
    if ( 'toplevel_page_awosign' !== $hook || ! current_user_can( 'manage_options' ) ) {
        return;
    }
    wp_enqueue_media();
    wp_enqueue_style( 'awosign-designer', plugins_url( 'assets/designer.css', __FILE__ ), array(), AWOSIGN_VERSION );
    wp_enqueue_script( 'awosign-qrcode', plugins_url( 'assets/qrcode.js', __FILE__ ), array(), '1.4.4', true );
    wp_enqueue_script( 'awosign-designer', plugins_url( 'assets/designer.js', __FILE__ ), array( 'awosign-qrcode' ), AWOSIGN_VERSION, true );

    wp_localize_script(
        'awosign-designer',
        'awosignWpConfig',
        array(
            'ajaxUrl'     => admin_url( 'admin-ajax.php' ),
            'nonce'       => wp_create_nonce( 'awosign_save_workspace_nonce' ),
            'siteLogoUrl' => esc_url_raw( awosign_get_wp_site_logo_url() ),
            'siteName'    => sanitize_text_field( get_bloginfo( 'name' ) ),
            'siteUrl'     => esc_url_raw( home_url( '/' ) ),
            'workspace'   => awosign_get_workspace(),
        )
    );
}
add_action( 'admin_enqueue_scripts', 'awosign_enqueue_assets' );

/**
 * Render Admin Page.
 */
function awosign_render_page() {
    if ( ! current_user_can( 'manage_options' ) ) {
        wp_die( esc_html__( 'You do not have permission to access this page.', 'awosign' ) );
    }
    require __DIR__ . '/designer-view.php';
}

/**
 * Sanitize and Save Workspace via AJAX (manage_options + Nonce protected).
 */
function awosign_ajax_save_workspace() {
    if ( ! current_user_can( 'manage_options' ) ) {
        wp_send_json_error( array( 'message' => 'Yetkisiz işlem (manage_options gerekli).' ), 403 );
    }
    check_ajax_referer( 'awosign_save_workspace_nonce', 'nonce' );

    $raw_json = isset( $_POST['workspace'] ) ? wp_unslash( $_POST['workspace'] ) : '';
    $decoded  = json_decode( $raw_json, true );
    if ( ! is_array( $decoded ) || empty( $decoded['profiles'] ) || ! is_array( $decoded['profiles'] ) ) {
        wp_send_json_error( array( 'message' => 'Geçersiz veri formatı.' ), 400 );
    }

    $brand_in     = isset( $decoded['brand'] ) && is_array( $decoded['brand'] ) ? $decoded['brand'] : array();
    $brand_color  = isset( $brand_in['brand'] ) && preg_match( '/^#[0-9a-fA-F]{6}$/', $brand_in['brand'] ) ? $brand_in['brand'] : '#172e49';
    $accent_color = isset( $brand_in['accent'] ) && preg_match( '/^#[0-9a-fA-F]{6}$/', $brand_in['accent'] ) ? $brand_in['accent'] : '#e7b52e';

    $logo_raw   = isset( $brand_in['logo'] ) ? (string) $brand_in['logo'] : '';
    $logo_clean = '';
    if ( preg_match( '/^data:image\/(png|jpeg|webp|svg\+xml);base64,[a-zA-Z0-9+\/=]+$/', $logo_raw ) && strlen( $logo_raw ) < 4500000 ) {
        $logo_clean = $logo_raw;
    } elseif ( filter_var( $logo_raw, FILTER_VALIDATE_URL ) ) {
        $logo_clean = esc_url_raw( $logo_raw );
    }

    $sig_tpl = isset( $brand_in['sigTemplate'] ) && in_array( $brand_in['sigTemplate'], array( 'classic', 'compact', 'banner' ), true )
        ? $brand_in['sigTemplate']
        : 'classic';

    $clean_brand = array(
        'company'     => sanitize_text_field( isset( $brand_in['company'] ) ? $brand_in['company'] : '' ),
        'brand'       => $brand_color,
        'accent'      => $accent_color,
        'website'     => esc_url_raw( isset( $brand_in['website'] ) ? $brand_in['website'] : '' ),
        'address'     => sanitize_textarea_field( isset( $brand_in['address'] ) ? $brand_in['address'] : '' ),
        'logo'        => $logo_clean,
        'logoUrl'     => esc_url_raw( isset( $brand_in['logoUrl'] ) ? $brand_in['logoUrl'] : '' ),
        'sigTemplate' => $sig_tpl,
        'language'    => ( isset( $brand_in['language'] ) && 'en' === $brand_in['language'] ) ? 'en' : 'tr',
        'theme'       => ( isset( $brand_in['theme'] ) && in_array( $brand_in['theme'], array( 'auto', 'dark', 'light' ), true ) ) ? $brand_in['theme'] : 'auto',
    );

    $clean_profiles = array();
    foreach ( array_slice( $decoded['profiles'], 0, 50 ) as $idx => $p ) {
        if ( ! is_array( $p ) ) {
            continue;
        }
        $pid = isset( $p['id'] ) ? preg_replace( '/[^a-zA-Z0-9_-]/', '', (string) $p['id'] ) : '';
        if ( ! $pid ) {
            $pid = 'prof_' . ( $idx + 1 );
        }
        $social_in    = isset( $p['social'] ) && is_array( $p['social'] ) ? $p['social'] : array();
        $clean_social = array();
        foreach ( $social_in as $plat => $sdata ) {
            $plat_key = preg_replace( '/[^a-zA-Z0-9]/', '', (string) $plat );
            if ( $plat_key && is_array( $sdata ) ) {
                $clean_social[ $plat_key ] = array(
                    'enabled' => ! empty( $sdata['enabled'] ),
                    'value'   => sanitize_text_field( isset( $sdata['value'] ) ? $sdata['value'] : '' ),
                );
            }
        }
        $clean_profiles[] = array(
            'id'     => $pid,
            'person' => sanitize_text_field( isset( $p['person'] ) ? $p['person'] : '' ),
            'job'    => sanitize_text_field( isset( $p['job'] ) ? $p['job'] : '' ),
            'phone'  => sanitize_text_field( isset( $p['phone'] ) ? $p['phone'] : '' ),
            'email'  => sanitize_email( isset( $p['email'] ) ? $p['email'] : '' ),
            'qrMode' => ( isset( $p['qrMode'] ) && 'vcard' === $p['qrMode'] ) ? 'vcard' : 'url',
            'qrUrl'  => esc_url_raw( isset( $p['qrUrl'] ) ? $p['qrUrl'] : '' ),
            'social' => $clean_social,
        );
    }

    if ( empty( $clean_profiles ) ) {
        $clean_profiles = awosign_get_default_workspace()['profiles'];
    }

    $active_id = isset( $decoded['activeProfileId'] ) ? preg_replace( '/[^a-zA-Z0-9_-]/', '', (string) $decoded['activeProfileId'] ) : $clean_profiles[0]['id'];

    $to_save = array(
        'version'         => 3,
        'activeProfileId' => $active_id,
        'brand'           => $clean_brand,
        'profiles'        => $clean_profiles,
        'updatedAt'       => current_time( 'mysql' ),
    );

    update_option( AWOSIGN_OPTION_KEY, $to_save, false );

    wp_send_json_success(
        array(
            'message'   => 'AwoSign profilleri WordPress veritabanına kaydedildi.',
            'workspace' => $to_save,
        )
    );
}
add_action( 'wp_ajax_awosign_save_workspace', 'awosign_ajax_save_workspace' );

/**
 * Frontend Shortcode: [awosign id="prof_1" theme="auto"]
 */
function awosign_render_shortcode( $atts ) {
    $atts = shortcode_atts(
        array(
            'id'    => '',
            'theme' => 'auto',
        ),
        $atts,
        'awosign'
    );

    $workspace = awosign_get_workspace();
    $brand     = isset( $workspace['brand'] ) ? $workspace['brand'] : array();
    $profiles  = isset( $workspace['profiles'] ) && is_array( $workspace['profiles'] ) ? $workspace['profiles'] : array();
    if ( empty( $profiles ) ) {
        return '';
    }

    $target_id = $atts['id'] ? $atts['id'] : ( isset( $workspace['activeProfileId'] ) ? $workspace['activeProfileId'] : '' );
    $profile   = $profiles[0];
    foreach ( $profiles as $candidate ) {
        if ( isset( $candidate['id'] ) && $candidate['id'] === $target_id ) {
            $profile = $candidate;
            break;
        }
    }

    wp_enqueue_style( 'awosign-designer', plugins_url( 'assets/designer.css', __FILE__ ), array(), AWOSIGN_VERSION );
    wp_enqueue_script( 'awosign-qrcode', plugins_url( 'assets/qrcode.js', __FILE__ ), array(), '1.4.4', true );

    $company      = isset( $brand['company'] ) ? $brand['company'] : '';
    $brand_color  = isset( $brand['brand'] ) ? $brand['brand'] : '#172e49';
    $accent_color = isset( $brand['accent'] ) ? $brand['accent'] : '#e7b52e';
    $website      = isset( $brand['website'] ) ? $brand['website'] : '';
    $address      = isset( $brand['address'] ) ? $brand['address'] : '';
    $logo         = ! empty( $brand['logoUrl'] ) ? $brand['logoUrl'] : ( isset( $brand['logo'] ) ? $brand['logo'] : '' );

    $person  = isset( $profile['person'] ) ? $profile['person'] : '';
    $job     = isset( $profile['job'] ) ? $profile['job'] : '';
    $phone   = isset( $profile['phone'] ) ? $profile['phone'] : '';
    $email   = isset( $profile['email'] ) ? $profile['email'] : '';
    $qr_mode = isset( $profile['qrMode'] ) ? $profile['qrMode'] : 'url';
    $qr_url  = ! empty( $profile['qrUrl'] ) ? $profile['qrUrl'] : $website;

    $vcard_lines = array(
        'BEGIN:VCARD',
        'VERSION:3.0',
        'FN:' . $person,
        'ORG:' . $company,
        'TITLE:' . $job,
    );
    if ( $phone ) {
        $vcard_lines[] = 'TEL;TYPE=WORK,VOICE:' . $phone;
    }
    if ( $email ) {
        $vcard_lines[] = 'EMAIL:' . $email;
    }
    if ( $website ) {
        $vcard_lines[] = 'URL:' . $website;
    }
    if ( $address ) {
        $vcard_lines[] = 'ADR;TYPE=WORK:;;' . str_replace( array( "\r\n", "\r", "\n" ), ' ', $address ) . ';;;;';
    }
    $vcard_lines[] = 'END:VCARD';
    $vcard_payload = implode( "\r\n", $vcard_lines );

    $qr_payload = ( 'vcard' === $qr_mode ) ? $vcard_payload : $qr_url;
    $uid        = 'awosign-sc-' . wp_unique_id();
    $theme_attr = in_array( $atts['theme'], array( 'auto', 'dark', 'light' ), true ) ? $atts['theme'] : 'auto';
    $wa_text    = rawurlencode( trim( $person . ' — ' . $job . ' (' . $company . ')' . "\n" . $phone . "\n" . $email . "\n" . $website ) );

    ob_start();
    ?>
    <div id="<?php echo esc_attr( $uid ); ?>" class="awosign-shortcode-card" data-theme="<?php echo esc_attr( $theme_attr ); ?>" style="--brand:<?php echo esc_attr( $brand_color ); ?>;--accent:<?php echo esc_attr( $accent_color ); ?>;max-width:540px;margin:16px auto;font-family:system-ui,-apple-system,Segoe UI,Arial,sans-serif;">
        <div class="digital" style="width:100%;background:var(--brand);color:#fff;border-top:5px solid var(--accent);padding:24px;border-radius:12px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;box-shadow:0 6px 24px rgba(0,0,0,0.18);">
            <div class="details" style="line-height:1.65;font-size:13px;flex:1;min-width:210px;">
                <?php if ( $logo ) : ?>
                    <img src="<?php echo esc_url( $logo ); ?>" alt="<?php echo esc_attr( $company ); ?>" style="max-width:110px;max-height:70px;object-fit:contain;display:block;margin-bottom:8px;">
                <?php else : ?>
                    <div style="font-size:20px;font-weight:700;margin-bottom:6px;"><?php echo esc_html( $company ); ?></div>
                <?php endif; ?>
                <strong style="font-size:20px;display:block;"><?php echo esc_html( $person ); ?></strong>
                <span><?php echo esc_html( $job ); ?><?php echo $company ? ' · ' . esc_html( $company ) : ''; ?></span><br>
                <?php if ( $phone ) : ?>
                    <a href="tel:<?php echo esc_attr( preg_replace( '/[^0-9+]/', '', $phone ) ); ?>" style="color:#fff;text-decoration:none;"><?php echo esc_html( $phone ); ?></a><br>
                <?php endif; ?>
                <?php if ( $email ) : ?>
                    <a href="mailto:<?php echo esc_attr( $email ); ?>" style="color:#fff;text-decoration:none;"><?php echo esc_html( $email ); ?></a><br>
                <?php endif; ?>
                <?php if ( $website ) : ?>
                    <a href="<?php echo esc_url( $website ); ?>" target="_blank" rel="noopener noreferrer" style="color:#dbe7f5;text-decoration:none;"><?php echo esc_html( $website ); ?></a><br>
                <?php endif; ?>
                <?php if ( $address ) : ?>
                    <span style="font-size:12px;color:#cbd9ea;"><?php echo esc_html( $address ); ?></span>
                <?php endif; ?>
                <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="awosign-sc-vcf-btn" style="background:var(--accent);color:#102032;border:none;padding:7px 13px;border-radius:6px;font-weight:700;font-size:12px;cursor:pointer;">
                        📇 Rehbere Ekle (VCF)
                    </button>
                    <a href="https://wa.me/?text=<?php echo esc_attr( $wa_text ); ?>" target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#fff;text-decoration:none;padding:7px 13px;border-radius:6px;font-weight:700;font-size:12px;display:inline-block;">
                        💬 WhatsApp Paylaş
                    </a>
                </div>
            </div>
            <div class="awosign-sc-qr" data-qr="<?php echo esc_attr( $qr_payload ); ?>" style="background:#fff;padding:6px;border-radius:8px;width:108px;height:108px;display:flex;align-items:center;justify-content:center;flex-shrink:0;"></div>
        </div>
    </div>
    <script>
    (function(){
        var wrap = document.getElementById(<?php echo wp_json_encode( $uid ); ?>);
        if (!wrap) return;
        var qrBox = wrap.querySelector('.awosign-sc-qr');
        if (qrBox && typeof qrcode === 'function') {
            try {
                var q = qrcode(0, 'L');
                q.addData(qrBox.getAttribute('data-qr') || '', 'Byte');
                q.make();
                qrBox.innerHTML = '<img src="' + q.createDataURL(4, 4) + '" alt="QR" style="width:96px;height:96px;object-fit:contain;">';
            } catch (e) {}
        }
        var btn = wrap.querySelector('.awosign-sc-vcf-btn');
        if (btn) {
            btn.addEventListener('click', function(){
                var vcfData = <?php echo wp_json_encode( $vcard_payload ); ?>;
                var blob = new Blob([vcfData], {type: 'text/vcard;charset=utf-8'});
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = <?php echo wp_json_encode( sanitize_title( $person ? $person : 'contact' ) . '.vcf' ); ?>;
                document.body.appendChild(a);
                a.click();
                a.remove();
            });
        }
    })();
    </script>
    <?php
    return ob_get_clean();
}
add_shortcode( 'awosign', 'awosign_render_shortcode' );
