<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
?>
<div id="awosign-root" data-theme="auto">
    <header>
        <div>
            <h1>AwoSign <span style="color:#e7b52e">Free 1.3.0</span> — Kurumsal Kimlik, Çoklu İmza Şablonu &amp; Matbaa Stüdyosu</h1>
            <small data-tr="3 E-posta imza şablonu · Medya Kütüphanesi URL logosu · Çoklu personel · WhatsApp paylaşım · A4 10'lu &amp; 600 DPI matbaa kartviziti" data-en="3 Email signature templates · Media Library URL logo · Multi-staff · WhatsApp share · A4 10-up &amp; 600 DPI print-shop card">3 E-posta imza şablonu · Medya Kütüphanesi URL logosu · Çoklu personel · WhatsApp paylaşım · A4 10'lu &amp; 600 DPI matbaa kartviziti</small>
        </div>
        <div class="two" style="min-width:290px">
            <div>
                <label for="language">Dil / Language</label>
                <select id="language">
                    <option value="tr">Türkçe</option>
                    <option value="en">English</option>
                </select>
            </div>
            <div>
                <label for="theme" data-tr="Görünüm (Day/Night)" data-en="Appearance (Day/Night)">Görünüm (Day/Night)</label>
                <select id="theme">
                    <option value="auto" data-tr="◐ Otomatik (Sistem/Sayfa)" data-en="◐ Auto (System/Page)">◐ Otomatik (Sistem/Sayfa)</option>
                    <option value="dark" data-tr="☾ Gece (Koyu)" data-en="☾ Night (Dark)">☾ Gece (Koyu)</option>
                    <option value="light" data-tr="☀ Gündüz (Açık)" data-en="☀ Day (Light)">☀ Gündüz (Açık)</option>
                </select>
            </div>
        </div>
    </header>
    <main>
        <section class="panel editor">
            <div class="as-staff-bar">
                <div class="as-staff-header">
                    <h2 data-tr="👥 Personel Profilleri &amp; WordPress Kaydı" data-en="👥 Staff Profiles &amp; WordPress Storage">👥 Personel Profilleri &amp; WordPress Kaydı</h2>
                    <span class="as-badge" id="profileCountBadge">1 Profil</span>
                </div>
                <label for="profileSelect" data-tr="Aktif Personel Profili" data-en="Active Staff Profile">Aktif Personel Profili</label>
                <select id="profileSelect"></select>
                <div class="buttons" style="margin-top:10px">
                    <button type="button" id="addProfile" data-tr="➕ Yeni Personel" data-en="➕ New Staff">➕ Yeni Personel</button>
                    <button type="button" id="deleteProfile" data-tr="🗑️ Profili Sil" data-en="🗑️ Delete Profile">🗑️ Profili Sil</button>
                    <button type="button" id="saveWpDb" class="as-btn-primary" data-tr="💾 WordPress'e Kaydet" data-en="💾 Save to WordPress">💾 WordPress'e Kaydet</button>
                </div>
                <div class="as-shortcode-box">
                    <label for="shortcodeDisplay" data-tr="Sayfa / Yazı Kısa Kodu (Shortcode)" data-en="Page / Post Shortcode">Sayfa / Yazı Kısa Kodu (Shortcode)</label>
                    <div class="as-shortcode-row">
                        <input id="shortcodeDisplay" readonly value='[awosign id="prof_1"]'>
                        <button type="button" id="copyShortcode" data-tr="📋 Kopyala" data-en="📋 Copy">📋 Kopyala</button>
                    </div>
                </div>
            </div>

            <h2 data-tr="🏢 Ortak Kurumsal Kimlik (Tüm Personeller)" data-en="🏢 Shared Brand Identity (All Staff)" style="margin-top:18px">🏢 Ortak Kurumsal Kimlik (Tüm Personeller)</h2>
            <label data-tr="Şirket logosu dosyası (Baskı / PNG için)" data-en="Company logo file (For Print / PNG)">Şirket logosu dosyası (Baskı / PNG için)</label>
            <div class="as-logo-row">
                <input id="logoFile" type="file" accept="image/png,image/jpeg">
                <button type="button" id="useSiteLogo" data-tr="🌐 Site Logosunu Çek" data-en="🌐 Use Site Logo">🌐 Site Logosunu Çek</button>
            </div>
            <label for="logoUrl" data-tr="E-posta imzası için Logo URL (Gmail/Outlook Base64 engeline takılmaz)" data-en="Logo URL for Email Signatures (Avoids Gmail/Outlook Base64 block)">E-posta imzası için Logo URL (Gmail/Outlook Base64 engeline takılmaz)</label>
            <div class="as-logo-row">
                <input id="logoUrl" placeholder="https://siteniz.com/wp-content/uploads/logo.png">
                <button type="button" id="pickWpMediaLogo" data-tr="🖼️ Medya Seç" data-en="🖼️ Media Library">🖼️ Medya Seç</button>
            </div>
            <div class="two">
                <div>
                    <label data-tr="Ana renk" data-en="Primary color">Ana renk</label>
                    <input type="color" id="brand" value="#172e49">
                </div>
                <div>
                    <label data-tr="Vurgu rengi" data-en="Accent color">Vurgu rengi</label>
                    <input type="color" id="accent" value="#e7b52e">
                </div>
            </div>
            <label data-tr="Şirket adı" data-en="Company name">Şirket adı</label>
            <input id="company" value="Example Studio">
            <label data-tr="Web sitesi" data-en="Website">Web sitesi</label>
            <input id="website" value="https://example.com">
            <label data-tr="Adres" data-en="Address">Adres</label>
            <textarea id="address" rows="2">123 Example Street, Istanbul, TR</textarea>

            <h2 data-tr="👤 Seçili Personel Bilgileri" data-en="👤 Selected Staff Details" style="margin-top:18px">👤 Seçili Personel Bilgileri</h2>
            <div class="two">
                <div>
                    <label data-tr="Ad soyad" data-en="Full name">Ad soyad</label>
                    <input id="person" value="Alex Morgan">
                </div>
                <div>
                    <label data-tr="Unvan" data-en="Job title">Unvan</label>
                    <input id="job" value="Creative Director">
                </div>
            </div>
            <div class="two">
                <div>
                    <label data-tr="Telefon (ülke koduyla)" data-en="Phone (with country code)">Telefon (ülke koduyla)</label>
                    <input type="tel" id="phone" value="+90 555 123 4567">
                </div>
                <div>
                    <label>E-posta / Email</label>
                    <input type="email" id="email" value="alex@example.com">
                </div>
            </div>
            <div class="two">
                <div>
                    <label for="qrMode" data-tr="QR Kod İçeriği" data-en="QR Code Content">QR Kod İçeriği</label>
                    <select id="qrMode">
                        <option value="url" data-tr="Web sitesi / Özel URL" data-en="Website / Custom URL">Web sitesi / Özel URL</option>
                        <option value="vcard" data-tr="vCard Rehber (Kamerayla Rehbere Ekle)" data-en="vCard Contact (Scan to Save)">vCard Rehber (Kamerayla Rehbere Ekle)</option>
                    </select>
                </div>
                <div>
                    <label data-tr="QR hedef URL (boşsa web sitesi)" data-en="QR destination (defaults to website)">QR hedef URL (boşsa web sitesi)</label>
                    <input id="qrUrl" placeholder="https://...">
                </div>
            </div>
            <h3 data-tr="Gösterilecek sosyal medya ikonları" data-en="Social icons to display">Gösterilecek sosyal medya ikonları</h3>
            <div class="social" id="socials"></div>
            <p class="hint" data-tr="Tüm personeller aynı şirket logosu ve renklerini paylaşır. Sosyal bağlantılar seçili personele özeldir." data-en="All staff members share the company logo and color palette. Social links belong to the selected staff profile.">Tüm personeller aynı şirket logosu ve renklerini paylaşır. Sosyal bağlantılar seçili personele özeldir.</p>
            <div id="socialInputs"></div>
            <div class="buttons">
                <button type="button" id="saveProject" data-tr="📦 Tüm Profilleri İndir (JSON)" data-en="📦 Export All Profiles (JSON)">📦 Tüm Profilleri İndir (JSON)</button>
                <label for="loadProject" class="as-file-btn" data-tr="📂 JSON Yükle" data-en="📂 Import JSON">📂 JSON Yükle</label>
                <input id="loadProject" type="file" accept="application/json,.json" class="hidden">
            </div>
        </section>
        <section class="panel">
            <div class="tabs">
                <button class="active" data-tab="Signature" data-tr="E-posta imzası" data-en="Email signature">E-posta imzası</button>
                <button data-tab="Digital" data-tr="Dijital kartvizit" data-en="Digital card">Dijital kartvizit</button>
                <button data-tab="Print" data-tr="Baskı &amp; Çoğaltma (İki Yüz)" data-en="Print &amp; Duplication (Two Sides)">Baskı &amp; Çoğaltma (İki Yüz)</button>
            </div>
            <div id="viewSignature" class="stage">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
                    <h3 style="margin:0" data-tr="E-posta imzası — 600 px" data-en="Email signature — 600 px">E-posta imzası — 600 px</h3>
                    <div style="min-width:250px;">
                        <select id="sigTemplate" aria-label="E-posta imza şablonu">
                            <option value="classic" data-tr="Şablon 1: Klasik Sol Logo (600 px)" data-en="Template 1: Classic Left Logo (600 px)">Şablon 1: Klasik Sol Logo (600 px)</option>
                            <option value="compact" data-tr="Şablon 2: Modern Kompakt Şerit (520 px)" data-en="Template 2: Modern Compact Bar (520 px)">Şablon 2: Modern Kompakt Şerit (520 px)</option>
                            <option value="banner" data-tr="Şablon 3: Kurumsal Başlık &amp; QR (600 px)" data-en="Template 3: Corporate Banner &amp; QR (600 px)">Şablon 3: Kurumsal Başlık &amp; QR (600 px)</option>
                        </select>
                    </div>
                </div>
                <div id="sig" class="signature"></div>
                <div class="buttons">
                    <button id="copySig" data-tr="📋 İmzayı Kopyala" data-en="📋 Copy Signature">📋 İmzayı Kopyala</button>
                    <button id="downloadSig" data-tr="📄 HTML İndir" data-en="📄 Download HTML">📄 HTML İndir</button>
                </div>
            </div>
            <div id="viewDigital" class="stage hidden">
                <h3 data-tr="Dijital kartvizit — 540 px" data-en="Digital business card — 540 px">Dijital kartvizit — 540 px</h3>
                <div id="digital" class="digital"></div>
                <div class="buttons">
                    <button id="downloadDigitalPng" data-tr="🖼️ Dijital Kartvizit PNG İndir" data-en="🖼️ Download Digital Card PNG">🖼️ Dijital Kartvizit PNG İndir</button>
                    <button id="vcf" class="btn-secondary" data-tr="📇 VCF Rehber İndir" data-en="📇 Download VCF">📇 VCF Rehber İndir</button>
                    <button id="shareWhatsapp" class="as-btn-primary" data-tr="💬 WhatsApp ile Paylaş" data-en="💬 Share via WhatsApp">💬 WhatsApp ile Paylaş</button>
                </div>
            </div>
            <div id="viewPrint" class="stage hidden">
                <h3 data-tr="Baskı kartviziti — 85 × 55 mm ön ve arka yüz" data-en="Print business card — 85 × 55 mm front and back">Baskı kartviziti — 85 × 55 mm ön ve arka yüz</h3>
                <div class="cards">
                    <div class="cardwrap">
                        <h3 data-tr="ÖN YÜZ (85 × 55 mm)" data-en="FRONT (85 × 55 mm)">ÖN YÜZ (85 × 55 mm)</h3>
                        <div id="front" class="card front"></div>
                    </div>
                    <div class="cardwrap">
                        <h3 data-tr="ARKA YÜZ (85 × 55 mm)" data-en="BACK (85 × 55 mm)">ARKA YÜZ (85 × 55 mm)</h3>
                        <div id="back" class="card back"></div>
                    </div>
                </div>
                <div class="as-print-panel">
                    <h4 data-tr="🖨️ Matbaa Baskı &amp; Çoklu Çoğaltma Ayarları" data-en="🖨️ Print-Shop &amp; Bulk Duplication Settings">🖨️ Matbaa Baskı &amp; Çoklu Çoğaltma Ayarları</h4>
                    <div class="as-print-grid">
                        <div>
                            <label for="printLayout" data-tr="Sayfa Düzeni / Çoğaltma Modu" data-en="Page Layout / Duplication Mode">Sayfa Düzeni / Çoğaltma Modu</label>
                            <select id="printLayout">
                                <option value="a4_10up_duplex" data-tr="A4 Çift Yön Çoklu (2×5 = 10 Kart/Sayfa Ön+Arka)" data-en="A4 Duplex Sheet (2×5 = 10 Cards/Sheet Front+Back)">A4 Çift Yön Çoklu (2×5 = 10 Kart/Sayfa Ön+Arka)</option>
                                <option value="a4_10up_front" data-tr="A4 Tek Yön Çoklu — Sadece Ön Yüz (10 Kart/Sayfa)" data-en="A4 Single Side — Front Only (10 Cards/Sheet)">A4 Tek Yön Çoklu — Sadece Ön Yüz (10 Kart/Sayfa)</option>
                                <option value="a4_10up_back" data-tr="A4 Tek Yön Çoklu — Sadece Arka Yüz (10 Kart/Sayfa)" data-en="A4 Single Side — Back Only (10 Cards/Sheet)">A4 Tek Yön Çoklu — Sadece Arka Yüz (10 Kart/Sayfa)</option>
                                <option value="single_bleed" data-tr="Matbaa Tekli Kalıp (91×61 mm — 3 mm Taşma Paylı + Kroslu)" data-en="Print-Shop Single Master (91×61 mm — 3 mm Bleed + Crop Marks)">Matbaa Tekli Kalıp (91×61 mm — 3 mm Taşma Paylı + Kroslu)</option>
                            </select>
                        </div>
                        <div>
                            <label for="printCopies" data-tr="Çoğaltma Adedi (A4 Set Sayısı)" data-en="Copy Multiplier (A4 Sheet Sets)">Çoğaltma Adedi (A4 Set Sayısı)</label>
                            <select id="printCopies">
                                <option value="1" data-tr="1 Set (10 Adet Kartvizit)" data-en="1 Set (10 Business Cards)">1 Set (10 Adet Kartvizit)</option>
                                <option value="2" data-tr="2 Set (20 Adet Kartvizit)" data-en="2 Sets (20 Business Cards)">2 Set (20 Adet Kartvizit)</option>
                                <option value="5" data-tr="5 Set (50 Adet Kartvizit)" data-en="5 Sets (50 Business Cards)">5 Set (50 Adet Kartvizit)</option>
                                <option value="10" data-tr="10 Set (100 Adet Kartvizit)" data-en="10 Sets (100 Business Cards)">10 Set (100 Adet Kartvizit)</option>
                            </select>
                        </div>
                        <div>
                            <label for="cropMarks" data-tr="Kesim Çizgileri (Kros)" data-en="Crop Marks / Cut Guides">Kesim Çizgileri (Kros)</label>
                            <select id="cropMarks">
                                <option value="1" data-tr="Göster (Giyotin / Maket Bıçağı Kılavuzu)" data-en="Show (Guillotine / Cut Guides)">Göster (Giyotin / Maket Bıçağı Kılavuzu)</option>
                                <option value="0" data-tr="Gizle (Tam Sıfır Kenar)" data-en="Hide (Zero Border)">Gizle (Tam Sıfır Kenar)</option>
                            </select>
                        </div>
                    </div>
                    <div class="buttons">
                        <button id="print" data-tr="🖨️ Seçili Düzeni Yazdır / PDF Kaydet" data-en="🖨️ Print Selected Layout / Save PDF">🖨️ Seçili Düzeni Yazdır / PDF Kaydet</button>
                        <button id="downloadPrintPng" class="btn-secondary" data-tr="📐 600 DPI Matbaa PNG (Ön+Arka Kroslu)" data-en="📐 600 DPI Print-Shop PNG (Front+Back w/ Bleed)">📐 600 DPI Matbaa PNG (Ön+Arka Kroslu)</button>
                        <button id="downloadStandardPng" class="btn-secondary" data-tr="🖼️ 300 PPI Standart PNG (Ön+Arka)" data-en="🖼️ 300 PPI Standard PNG (Front+Back)">🖼️ 300 PPI Standart PNG (Ön+Arka)</button>
                        <button id="vcf2" class="btn-secondary" data-tr="📇 VCF İndir" data-en="📇 Download VCF">📇 VCF İndir</button>
                    </div>
                </div>
                <p class="hint" data-tr="Baskı İpucu: Yazdırma penceresinde 'Kenar Boşlukları: Yok / Sıfır', 'Ölçek: %100' ve 'Arka Plan Grafikleri: Açık' seçin. Çift yönlü A4 baskıda yazıcınızın 'Uzun Kenardan Çevir (Flip on Long Edge)' ayarını kullanın." data-en="Print Tip: Select 'Margins: None', 'Scale: 100%', and 'Background graphics: On' in the print dialog. For duplex A4 printing, use 'Flip on Long Edge'.">Baskı İpucu: Yazdırma penceresinde 'Kenar Boşlukları: Yok / Sıfır', 'Ölçek: %100' ve 'Arka Plan Grafikleri: Açık' seçin. Çift yönlü A4 baskıda yazıcınızın 'Uzun Kenardan Çevir (Flip on Long Edge)' ayarını kullanın.</p>
            </div>
            <p id="as-status" class="as-status" role="status" aria-live="polite"></p>
            <p class="muted" data-tr="QR kodları cihazınızda üretilir. E-posta imzalarında Gmail/Outlook uyumluluğu için 'Logo URL' alanına medya kütüphanesi adresinizi ekleyebilirsiniz." data-en="QR codes are generated on your device. For Gmail/Outlook signature compatibility, provide a public Media Library URL in the 'Logo URL' field.">QR kodları cihazınızda üretilir. E-posta imzalarında Gmail/Outlook uyumluluğu için 'Logo URL' alanına medya kütüphanesi adresinizi ekleyebilirsiniz.</p>
        </section>
    </main>
    <p class="privacy" data-tr="Ücretsiz · Hesap veya API anahtarı gerekmez · Veriler yalnız sizin WordPress sitenizde veya indirdiğiniz JSON dosyasında tutulur." data-en="Free · No account or API key required · Data is stored only on your own WordPress site or exported JSON file.">Ücretsiz · Hesap veya API anahtarı gerekmez · Veriler yalnız sizin WordPress sitenizde veya indirdiğiniz JSON dosyasında tutulur.</p>
</div>
