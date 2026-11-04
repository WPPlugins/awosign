=== AwoSign — Email Signature, Digital Contact Card & Printable Business Card Studio ===
Contributors: awoscan
Tags: email signature, business card, vcard, qr code, digital card
Requires at least: 6.4
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.3.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

HTML email signature generator, digital contact card with [awosign] shortcode, local vCard QR, and 600 DPI business card.

== Description ==
**AwoSign** turns your company logo and brand palette into a professional **HTML Email Signature**, an interactive **Digital Contact Card (`[awosign]`)**, and a **Two-Sided 85x55mm Printable Business Card** directly inside WordPress.

100% free, self-contained, and privacy-first: no external QR APIs, no tracking, and no account required.

= Key Features (English) =
* **3 HTML Email Signature Templates:** Switch instantly between *Classic (Left Logo)*, *Compact (Horizontal Bar)*, and *Corporate Banner (with QR Code)* — built with inline table styles for Gmail, Outlook, Apple Mail, and Thunderbird.
* **Multi-Staff Profile Management:** Manage up to 50 team members under a shared company brand identity and save directly to the WordPress database (`wp_options`) or export/import portable JSON backups.
* **`[awosign]` Frontend Shortcode:** Embed interactive digital business cards on any page or post (`[awosign]` or `[awosign id="prof_1"]`) complete with live QR code, one-click **vCard 3.0 (`.vcf`)** download, and **WhatsApp Share**.
* **Dual QR Code Engine (100% Offline):** Generate QR codes locally for either a **Website/Custom URL** or a full **vCard 3.0 Contact** (scan with phone camera to add directly to contacts).
* **600 DPI Print-Shop PNG & A4 10-Up Print Engine:** Print single 85x55mm cards with 3mm bleed and corner crop marks, or print **A4 10-Up (2x5) front/back duplex sheets** (`10` to `100` cards) and export **600 DPI (`2150x1441 px`)** print-ready PNGs.
* **Bilingual & Adaptive Theme:** Full **Turkish & English** interface with Automatic (System/Page), Light, and Dark mode support.

= Başlıca Özellikler (Türkçe) =
* **3 Kurumsal E-Posta İmzası Şablonu:** Klasik Sol Logo, Kompakt Yatay Bar ve QR Kodlu Kurumsal Banner şablonları (Gmail, Outlook, Apple Mail ve Thunderbird uyumlu tablo tabanlı HTML).
* **Çoklu Personel Profili & WordPress Veritabanı Kaydı:** Tek kurumsal kimlik altında tüm ekip profillerini yönetin, WordPress Medya Kütüphanesinden logo seçin.
* **`[awosign]` Ön Yüz Kısa Kodu:** Dijital kartvizitinizi QR kod, tek tıkla Rehbere Ekle (`.vcf`) ve WhatsApp paylaşım butonuyla sitenizin istediğiniz sayfasına yerleştirin.
* **600 DPI Matbaa Baskı & A4 10'lu Kartvizit Dizgisi:** 85x55mm + 3mm taşma payı (bleed) ve kesim kroslarıyla tekli veya A4 sayfasına 10'lu (10–100 adet) çift yönlü kartvizit baskısı alın.

== Installation ==
1. Upload the `awosign` folder to `/wp-content/plugins/` or install directly via **Plugins > Add New** in WordPress.
2. Activate **AwoSign**.
3. Open **AwoSign** in the WordPress admin sidebar to design signatures and business cards, or place `[awosign]` on any page.

== Frequently Asked Questions ==
= Does AwoSign send any data to external servers or third-party QR APIs? =
No. All QR codes, vCard files, HTML signatures, and 600 DPI PNG business cards are generated 100% locally inside your browser and WordPress site.

= How do I display a digital business card on a public WordPress page? =
Save your workspace in **AwoSign** and add the `[awosign]` shortcode (or `[awosign id="prof_1"]` for a specific team member) to any page, post, or widget.

= Why does Gmail or Outlook block Base64 logos in email signatures? =
Email clients often block inline `data:image/...` strings. Use the **WordPress Media Library Logo Picker** (`#logoUrl`) in AwoSign so your email signature uses a standard `https://...` image URL.

== Screenshots ==
1. Multi-Template HTML Email Signature Studio (Classic, Compact & Banner with QR Code + Media Library Logo Picker).
2. Interactive Digital Contact Card & `[awosign]` Frontend Shortcode with vCard (.VCF) download and WhatsApp sharing.
3. 600 DPI Print-Shop PNG Exporter & A4 10-Up Duplex Printable Business Card Studio (85x55mm + 3mm bleed & crop marks).

== Source code ==
The plugin ships with human-readable JavaScript and CSS directly (no build or minification step required):
* `assets/designer.js` — AwoSign studio, live previews, QR/vCard/PNG exporters, and AJAX persistence.
* `assets/designer.css` — Scoped studio and print layout styles.
* `assets/qrcode.js` — QR Code Generator 1.4.4 by Kazuhiko Arase (MIT License, see `assets/qrcode-LICENSE.txt`).

== Changelog ==
= 1.3.0 =
* Added 3 email signature layout templates (`classic` Left Logo, `compact` Horizontal Bar, and `banner` Corporate Header with QR).
* Added WordPress Media Library Logo URL support (`#logoUrl` + `wp.media` picker) for full Gmail/Outlook compatibility.
* Added one-click WhatsApp card sharing button in the digital card view and `[awosign]` frontend shortcode.

= 1.2.0 =
* Added multi-staff profile management under a shared company brand identity.
* Added WordPress database storage (`wp_options` via `awosign_workspace_data_v1`) protected by `manage_options` capability and AJAX nonce, plus `uninstall.php` cleanup.
* Added `[awosign]` frontend shortcode to embed interactive digital business cards with QR and VCF download.

= 1.1.0 =
* Added popup-free in-page `@media print` engine (`#as-print-host`) with A4 10-up (2x5) front/back duplex duplication and 600 DPI Print-Shop PNG export (2150x1441 px with 3 mm bleed and corner crop marks).
* Added QR Code mode selector: Website/Custom URL or vCard 3.0 Contact QR.
* Added Automatic (System/Page Day-Night), Light, and Dark theme selector.

= 1.0.1 =
* Provide readable designer JavaScript and CSS directly and document the bundled source files.

= 1.0.0 =
* Initial WordPress release of the AwoSign studio.
