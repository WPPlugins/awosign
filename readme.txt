=== AwoSign ===
Contributors: awoscan
Tested up to: 6.7
Tags: email signature, business card, branding, vcard, qr code
Requires at least: 6.4
Requires PHP: 7.4
Stable tag: 1.0.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Free brand identity workspace: email signatures, digital card previews, printable business cards and vCard downloads.

== Description ==
AwoSign turns a shared logo and color palette into an email signature, digital contact card preview and two-sided business card. Free, no account, subscription, trial limit or API key.

* Turkish and English editor; light and dark themes.
* PNG/JPEG logos up to 3 MB.
* Ten selectable social profile links with compact text/symbol badges.
* Local QR generation; no third-party QR service.
* Table-based, inline-styled signature HTML export and rich clipboard copy when supported.
* vCard 3.0 export and two-page browser print/PDF output.
* Explicit JSON project download/import; no automatic persistence.

Digital cards are private previews, not published public profile pages. Social badges are text/symbol labels, not official brand pictograms. Print output is RGB browser output: 85 x 55 mm trim plus 3 mm bleed. It does not include crop marks or certified press/color separation. Email compatibility varies; test exported signatures, especially embedded logo images, in your email clients.

== Installation ==
1. Upload the awosign folder to /wp-content/plugins/ or upload the ZIP through Plugins > Add New > Upload Plugin.
2. Activate AwoSign.
3. Administrators: open AwoSign in the dashboard menu.
4. Customize the fields and export. Download a project JSON to keep your work before closing or reloading the page.

== Privacy ==
No form values or logos are sent to WordPress or third-party services by the plugin. No telemetry, cookies, database options, REST endpoints or external asset CDNs. Editing state is lost on reload unless exported. Project JSON includes contact information and embedded logos; keep it private. Clicking a social link visits that provider. Exported documents may include those links. The plugin only loads assets on its own admin page and requires manage_options. No public shortcode is registered.

== Frequently Asked Questions ==
= Does it save company data in WordPress? =
No. Download/import a project JSON file for portable storage.
= Does it require a QR service? =
No. QR Code Generator by Kazuhiko Arase is bundled locally under the MIT license. Source: https://github.com/kazuhikoarase/qrcode-generator (JavaScript 1.4.4).
= Does it include invoice, accounting or stationery functions? =
No. This release follows the supplied signature/card design. It does not include e-invoicing, invoice cards, expense OCR, letterhead or envelopes.

== Source code ==
The plugin includes the readable JavaScript and CSS source files that it runs:

* assets/designer.js - AwoSign editor, previews, local exports and project import.
* assets/designer.css - Editor and preview styles, scoped to the admin workspace.
* assets/qrcode.js - Readable QR Code Generator 1.4.4 source by Kazuhiko Arase (MIT). Upstream: https://github.com/kazuhikoarase/qrcode-generator

No build step, package manager, transpilation or minification is required. Edit these files directly; WordPress loads them as shipped. The QR library license is included in assets/qrcode-LICENSE.txt; AwoSign is GPL-2.0-or-later.

== Changelog ==
= 1.0.1 =
Provide readable designer JavaScript and CSS directly and document the bundled source files.

= 1.0.0 =
Initial WordPress adaptation of the AwoSign V2.2 HTML design. Local QR, scoped assets, table signature export, project files and private admin access.

== Third-party licenses ==
assets/qrcode.js: QR Code Generator, Copyright (c) 2009 Kazuhiko Arase; MIT license, see assets/qrcode-LICENSE.txt. Other AwoSign code: GPL-2.0-or-later.

