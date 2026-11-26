<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
?>
<div id="awosign-root" data-theme="auto" data-card-dir="ltr">
    <header>
        <div>
            <h1>AwoSign <span style="color:#e7b52e">2.2.0 Global</span> — 10 Dilli Kurumsal Kimlik, İmza, Kartvizit (Çince/Arapça/RTL), Yaka Kartı &amp; IBAN Stüdyosu</h1>
            <small data-tr="10 Dil (TR · EN · 中文 · العربية RTL · DE · RU · ES · FR · 日本語 · 한국어) · Çift dilli kartvizit · 85×55 mm matbaa baskı · CR80 yaka kartı · Fatura &amp; IBAN kartları" data-en="10 Languages (TR · EN · 中文 · العربية RTL · DE · RU · ES · FR · 日本語 · 한국어) · Bilingual business cards · 85×55 mm print · CR80 ID badge · Invoice &amp; IBAN cards">10 Dil (TR · EN · 中文 · العربية RTL · DE · RU · ES · FR · 日本語 · 한국어) · Çift dilli kartvizit · 85×55 mm matbaa baskı · CR80 yaka kartı · Fatura &amp; IBAN kartları</small>
        </div>
        <div class="two" style="min-width:460px;grid-template-columns:repeat(3,minmax(130px,1fr))">
            <div>
                <label for="uiLanguage" data-tr="🖥️ Panel Dili (UI)" data-en="🖥️ Panel UI Lang">🖥️ Panel Dili (UI)</label>
                <select id="uiLanguage">
                    <option value="tr">🇹🇷 Panel: Türkçe</option>
                    <option value="en">🇬🇧 UI: English</option>
                </select>
            </div>
            <div>
                <label for="language" data-tr="🌍 Kartvizit / Çıktı Dili" data-en="🌍 Card Output Lang">🌍 Kartvizit / Çıktı Dili</label>
                <select id="language">
                    <option value="tr">🇹🇷 Türkçe</option>
                    <option value="en">🇬🇧 English</option>
                    <option value="zh">🇨🇳 中文 (Çince · Chinese) ★ PRO</option>
                    <option value="ar">🇸🇦 العربية (Arapça · Arabic RTL) ★ PRO</option>
                    <option value="de">🇩🇪 Deutsch (Almanca) ★ PRO</option>
                    <option value="ru">🇷🇺 Русский (Rusça) ★ PRO</option>
                    <option value="es">🇪🇸 Español (İspanyolca) ★ PRO</option>
                    <option value="fr">🇫🇷 Français (Fransızca) ★ PRO</option>
                    <option value="ja">🇯🇵 日本語 (Japonca) ★ PRO</option>
                    <option value="ko">🇰🇷 한국어 (Korece) ★ PRO</option>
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

    <!-- AWO-Guard v1.0 Polar.sh Free / PRO License Bar -->
    <div id="asLicenseBar" style="margin:0 0 16px;padding:12px 16px;border-radius:12px;background:linear-gradient(90deg,#0f233a,#172e49);border:1px solid rgba(231,181,46,0.45);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;color:#fff;">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span id="asPlanBadge" style="background:rgba(231,181,46,0.2);color:#e7b52e;border:1px solid #e7b52e;padding:4px 10px;border-radius:999px;font-weight:800;font-size:11.5px;">FREE SÜRÜM (1 Profil · 1 IBAN · TR/EN · 300 PPI)</span>
            <span id="asPlanDesc" style="font-size:12.5px;color:#cbd9ea;" data-tr="Sınırsız personel, 10 küresel dil (Çince/Arapça RTL), çoklu döviz IBAN, 600 DPI kroslu matbaa kalıbı ve WooCommerce BACS için PRO anahtarınızı girin." data-en="Enter your Polar PRO key for unlimited staff, 10 global languages, multi-currency IBAN, 600 DPI print bleed, and WooCommerce BACS.">Sınırsız personel, 10 küresel dil (Çince/Arapça RTL), çoklu döviz IBAN, 600 DPI kroslu matbaa kalıbı ve WooCommerce BACS için PRO anahtarınızı girin.</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <input id="asLicenseKeyInput" type="text" placeholder="AWO-SIGN-XXXX-XXXX veya AWO-SUITE-XXXX" style="width:240px;margin:0;padding:7px 11px;border-radius:7px;border:1px solid rgba(255,255,255,0.25);background:rgba(0,0,0,0.28);color:#fff;font-family:monospace;font-size:12px;">
            <button type="button" id="asActivateLicenseBtn" style="background:#e7b52e;color:#0b1524;border:none;padding:7px 13px;border-radius:7px;font-weight:800;font-size:12px;cursor:pointer;" data-tr="🔑 PRO Etkinleştir" data-en="🔑 Activate PRO">🔑 PRO Etkinleştir</button>
            <button type="button" id="asDeactivateLicenseBtn" class="hidden" style="background:rgba(239,68,68,0.2);color:#fca5a5;border:1px solid rgba(239,68,68,0.45);padding:7px 11px;border-radius:7px;font-weight:700;font-size:11.5px;cursor:pointer;" data-tr="🔓 Kilidi Kaldır" data-en="🔓 Unbind Domain">🔓 Kilidi Kaldır</button>
            <a href="https://buy.polar.sh/polar_cl_Nj52muWJk4XEcSXXqbMfqJnBPL7STm3eDufzD0FQdR8" target="_blank" rel="noopener noreferrer" id="asBuySingleBtn" style="background:rgba(255,255,255,0.12);color:#fff;text-decoration:none;padding:7px 11px;border-radius:7px;font-weight:700;font-size:11.5px;border:1px solid rgba(255,255,255,0.2);" data-tr="⚡ AwoSign PRO ($19/Yıl)" data-en="⚡ Get AwoSign PRO ($19/yr)">⚡ AwoSign PRO ($19/Yıl)</a>
            <a href="https://buy.polar.sh/polar_cl_OBPp6aT5pZPKqUeMHq4iEXzFwgOzCt7LJIZWh33d2m8" target="_blank" rel="noopener noreferrer" id="asBuyBundleBtn" style="background:rgba(16,185,129,0.18);color:#6ee7b7;text-decoration:none;padding:7px 11px;border-radius:7px;font-weight:800;font-size:11.5px;border:1px solid rgba(16,185,129,0.4);" data-tr="💎 21 Eklenti Master PRO ($99/Yıl)" data-en="💎 21-Plugin Master PRO ($99/yr)">💎 21 Eklenti Master PRO ($99/Yıl)</a>
            <a href="https://awosign.awoscan.com" target="_blank" rel="noopener noreferrer" style="color:#93c5fd;text-decoration:none;font-size:11.5px;font-weight:700;padding:4px 6px;" data-tr="🌐 Web/Masaüstü Stüdyo ↗" data-en="🌐 Web/Desktop Studio ↗">🌐 Web/Masaüstü Stüdyo ↗</a>
        </div>
    </div>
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
                    <button type="button" id="deleteProfile" data-tr="🗑️ Sil" data-en="🗑️ Delete">🗑️ Sil</button>
                    <label for="csvStaffImport" class="as-file-btn" data-tr="📥 CSV Toplu Yükle" data-en="📥 CSV Bulk Import">📥 CSV Toplu Yükle</label>
                    <input id="csvStaffImport" type="file" accept=".csv,text/csv" class="hidden">
                    <button type="button" id="saveWpDb" class="as-btn-primary" data-tr="💾 WordPress'e Kaydet" data-en="💾 Save to WordPress">💾 WordPress'e Kaydet</button>
                </div>
                <div class="as-shortcode-box">
                    <label for="shortcodeTypeSelect" data-tr="Sayfa / Yazı Kısa Kodu (Shortcode Türü)" data-en="Page / Post Shortcode Type">Sayfa / Yazı Kısa Kodu (Shortcode Türü)</label>
                    <select id="shortcodeTypeSelect" style="margin-bottom:6px">
                        <option value="card" data-tr="📇 Dijital Personel Kartviziti — [awosign]" data-en="📇 Digital Staff Card — [awosign]">📇 Dijital Personel Kartviziti — [awosign]</option>
                        <option value="badge" data-tr="🪪 Dikey CR80 Personel Yaka Kartı — [awobadge]" data-en="🪪 Vertical CR80 Staff ID Badge — [awobadge]">🪪 Dikey CR80 Personel Yaka Kartı — [awobadge]</option>
                        <option value="billing" data-tr="🏦 Şirket Fatura &amp; Banka IBAN Kartları — [awocard]" data-en="🏦 Company Invoice &amp; Bank IBAN Cards — [awocard]">🏦 Şirket Fatura &amp; Banka IBAN Kartları — [awocard]</option>
                    </select>
                    <div class="as-shortcode-row">
                        <input id="shortcodeDisplay" readonly value='[awosign id="prof_1"]'>
                        <button type="button" id="copyShortcode" data-tr="📋 Kopyala" data-en="📋 Copy">📋 Kopyala</button>
                    </div>
                </div>
            </div>

            <div class="as-lang-preset-bar">
                <strong style="font-size:11.5px;color:#e7b52e;width:100%" data-tr="🌍 Tek Tıkla Çok Dilli / Fuar Kartvizit Örneği Doldur (Çince, Arapça RTL, Çift Dilli):" data-en="🌍 1-Click Global &amp; Fair Business Card Presets (Chinese, Arabic RTL, Bilingual):">🌍 Tek Tıkla Çok Dilli / Fuar Kartvizit Örneği Doldur (Çince, Arapça RTL, Çift Dilli):</strong>
                <button type="button" class="as-lang-preset-btn" data-preset="tr">🇹🇷 Türkçe</button>
                <button type="button" class="as-lang-preset-btn" data-preset="en">🇬🇧 English</button>
                <button type="button" class="as-lang-preset-btn" data-preset="zh">🇨🇳 中文 (Çince Kartvizit)</button>
                <button type="button" class="as-lang-preset-btn" data-preset="ar">🇸🇦 العربية (Arapça RTL)</button>
                <button type="button" class="as-lang-preset-btn" data-preset="bilingual_zh">🇹🇷+🇨🇳 Çift Dilli (TR+Çince)</button>
                <button type="button" class="as-lang-preset-btn" data-preset="bilingual_ar">🇹🇷+🇸🇦 Çift Dilli (TR+Arapça)</button>
                <button type="button" class="as-lang-preset-btn" data-preset="de">🇩🇪 Deutsch</button>
                <button type="button" class="as-lang-preset-btn" data-preset="ru">🇷🇺 Русский</button>
                <button type="button" class="as-lang-preset-btn" data-preset="ja">🇯🇵 日本語</button>
                <button type="button" class="as-lang-preset-btn" data-preset="ko">🇰🇷 한국어</button>
            </div>

            <h2 data-tr="🏢 Ortak Kurumsal Kimlik (Tüm Kartlar)" data-en="🏢 Shared Brand Identity (All Cards)" style="margin-top:18px">🏢 Ortak Kurumsal Kimlik (Tüm Kartlar)</h2>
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
            <div class="two">
                <div>
                    <label data-tr="Şirket / Kurum Unvanı" data-en="Company / Legal Name">Şirket / Kurum Unvanı</label>
                    <input id="company" value="Example Studio A.Ş.">
                </div>
                <div>
                    <label data-tr="2. Dil Şirket Unvanı (Opsiyonel: Çince/Arapça/EN)" data-en="2nd Language Company Name (Optional: 中文/العربية)">2. Dil Şirket Unvanı (Opsiyonel: Çince/Arapça/EN)</label>
                    <input id="companyAlt" placeholder="Örn: 奥沃科技股份有限公司 veya شركة أوو للتكنولوجيا">
                </div>
            </div>
            <label data-tr="Web sitesi" data-en="Website">Web sitesi</label>
            <input id="website" value="https://example.com">
            <label data-tr="Adres (Merkez / Fatura Adresi)" data-en="Address (HQ / Billing Address)">Adres (Merkez / Fatura Adresi)</label>
            <textarea id="address" rows="2">123 Example Street, Levent, Istanbul, TR</textarea>

            <h2 data-tr="👤 Seçili Personel &amp; Yaka Kartı Bilgileri" data-en="👤 Selected Staff &amp; ID Badge Details" style="margin-top:18px">👤 Seçili Personel &amp; Yaka Kartı Bilgileri</h2>
            <div class="two">
                <div>
                    <label data-tr="Ad soyad" data-en="Full name">Ad soyad</label>
                    <input id="person" value="Alex Morgan">
                </div>
                <div>
                    <label data-tr="Unvan / Görev" data-en="Job title">Unvan / Görev</label>
                    <input id="job" value="Creative Director">
                </div>
            </div>
            <div class="two">
                <div>
                    <label data-tr="2. Dil Ad Soyad (Opsiyonel: Çince / Arapça / Global)" data-en="2nd Language Name (Optional: 中文 / العربية)">2. Dil Ad Soyad (Opsiyonel: Çince / Arapça / Global)</label>
                    <input id="personAlt" placeholder="Örn: 张伟 (Alex) veya طارق المنصور">
                </div>
                <div>
                    <label data-tr="2. Dil Unvan / Görev (Opsiyonel: Çince / Arapça / Global)" data-en="2nd Language Job Title (Optional: 中文 / العربية)">2. Dil Unvan / Görev (Opsiyonel: Çince / Arapça / Global)</label>
                    <input id="jobAlt" placeholder="Örn: 全球出口总监 veya مدير التصدير العالمي">
                </div>
            </div>
            <div class="two">
                <div>
                    <label data-tr="Departman / Birim (Yaka Kartı)" data-en="Department / Unit (ID Badge)">Departman / Birim (Yaka Kartı)</label>
                    <input id="department" value="Tasarım &amp; Mühendislik">
                </div>
                <div>
                    <label data-tr="Sicil / Kart No (Yaka Kartı)" data-en="Staff / Badge ID No">Sicil / Kart No (Yaka Kartı)</label>
                    <input id="staffNo" value="PER-2026-001">
                </div>
            </div>
            <div class="two">
                <div>
                    <label for="blood" data-tr="Kan Grubu (Yaka Kartı)" data-en="Blood Type (ID Badge)">Kan Grubu (Yaka Kartı)</label>
                    <select id="blood">
                        <option value="A Rh (+)">A Rh (+)</option>
                        <option value="A Rh (-)">A Rh (-)</option>
                        <option value="B Rh (+)">B Rh (+)</option>
                        <option value="B Rh (-)">B Rh (-)</option>
                        <option value="AB Rh (+)">AB Rh (+)</option>
                        <option value="AB Rh (-)">AB Rh (-)</option>
                        <option value="0 Rh (+)">0 Rh (+)</option>
                        <option value="0 Rh (-)">0 Rh (-)</option>
                    </select>
                </div>
                <div>
                    <label for="roleBadge" data-tr="Yetki Şeridi (Yaka Kartı)" data-en="Role Band (ID Badge)">Yetki Şeridi (Yaka Kartı)</label>
                    <select id="roleBadge">
                        <option value="PERSONEL" data-tr="PERSONEL" data-en="STAFF">PERSONEL</option>
                        <option value="YETKİLİ / MÜHENDİS" data-tr="YETKİLİ / MÜHENDİS" data-en="ENGINEER / AUTHORIZED">YETKİLİ / MÜHENDİS</option>
                        <option value="YÖNETİCİ" data-tr="YÖNETİCİ" data-en="EXECUTIVE">YÖNETİCİ</option>
                        <option value="TAŞERON / EKİP" data-tr="TAŞERON / EKİP" data-en="CONTRACTOR">TAŞERON / EKİP</option>
                        <option value="ZİYARETÇİ" data-tr="ZİYARETÇİ" data-en="VISITOR">ZİYARETÇİ</option>
                    </select>
                </div>
            </div>
            <label for="staffPhotoFile" data-tr="Personel Vesikalık Fotoğrafı (Yaka Kartı için — Boşsa Baş Harf Avatar)" data-en="Staff Portrait Photo (For ID Badge — Initials if empty)">Personel Vesikalık Fotoğrafı (Yaka Kartı için — Boşsa Baş Harf Avatar)</label>
            <div class="as-logo-row">
                <input id="staffPhotoFile" type="file" accept="image/png,image/jpeg">
                <button type="button" id="pickWpMediaPhoto" data-tr="🖼️ Medya Seç" data-en="🖼️ Media Library">🖼️ Medya Seç</button>
                <button type="button" id="clearStaffPhoto" data-tr="✕ Fotoğrafı Kaldır" data-en="✕ Clear Photo">✕ Fotoğrafı Kaldır</button>
            </div>
            <input id="photoUrl" type="hidden" value="">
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
            <div class="two">
                <div>
                    <label for="emergency" data-tr="Acil Durum / İSG Tel (Yaka Kartı Arka Yüz)" data-en="Emergency / HSE Phone (Badge Back)">Acil Durum / İSG Tel (Yaka Kartı Arka Yüz)</label>
                    <input id="emergency" value="+90 212 444 0 112 (İSG &amp; Güvenlik)">
                </div>
                <div>
                    <label for="badgeRules" data-tr="Yaka Kartı İade Notu (Arka Yüz)" data-en="Badge Return Rules (Back)">Yaka Kartı İade Notu (Arka Yüz)</label>
                    <input id="badgeRules" value="Bu kimlik kartı kurum mülkiyetindedir. Bulunduğunda güvenlik birimine teslim ediniz.">
                </div>
            </div>

            <h3 data-tr="Gösterilecek sosyal medya ikonları" data-en="Social icons to display">Gösterilecek sosyal medya ikonları</h3>
            <div class="social" id="socials"></div>
            <div id="socialInputs"></div>

            <div class="as-staff-bar" style="margin-top:20px">
                <div class="as-staff-header">
                    <h2 data-tr="🏦 Fatura Künyesi &amp; Banka / IBAN Hesapları" data-en="🏦 Invoice Details &amp; Bank / IBAN Accounts">🏦 Fatura Künyesi &amp; Banka / IBAN Hesapları</h2>
                    <span class="as-badge" id="bankCountBadge">2 Banka</span>
                </div>
                <div class="two">
                    <div>
                        <label for="taxOffice" data-tr="Vergi Dairesi" data-en="Tax Office">Vergi Dairesi</label>
                        <input id="taxOffice" value="Büyük Mükellefler V.D.">
                    </div>
                    <div>
                        <label for="taxId" data-tr="Vergi No / VKN / TCKN" data-en="Tax ID / Reg. Number">Vergi No / VKN / TCKN</label>
                        <input id="taxId" value="1234567890">
                    </div>
                </div>
                <div class="two">
                    <div>
                        <label for="mersis" data-tr="MERSİS / Ticaret Sicil No" data-en="MERSIS / Trade Reg. No">MERSİS / Ticaret Sicil No</label>
                        <input id="mersis" value="0123456789000015">
                    </div>
                    <div>
                        <label for="kep" data-tr="KEP / E-Fatura Adresi" data-en="KEP / E-Invoice Address">KEP / E-Fatura Adresi</label>
                        <input id="kep" value="ornek@hs01.kep.tr">
                    </div>
                </div>
                <div class="two">
                    <div>
                        <label for="billingPhone" data-tr="Muhasebe Telefonu" data-en="Accounting Phone">Muhasebe Telefonu</label>
                        <input id="billingPhone" value="+90 212 555 00 00">
                    </div>
                    <div>
                        <label for="billingEmail" data-tr="Muhasebe E-postası" data-en="Accounting Email">Muhasebe E-postası</label>
                        <input id="billingEmail" value="muhasebe@example.com">
                    </div>
                </div>
                <label class="as-inline-toggle" style="margin-top:10px">
                    <input type="checkbox" id="wooBacsEnabled">
                    <span data-tr="🛒 WooCommerce 'Banka Havalesi / EFT' sipariş sonu sayfasında otomatik göster" data-en="🛒 Auto-display on WooCommerce Bank Transfer (BACS) thank-you page">🛒 WooCommerce 'Banka Havalesi / EFT' sipariş sonu sayfasında otomatik göster</span>
                </label>

                <h3 data-tr="💳 Banka / IBAN Hesap Listesi" data-en="💳 Bank / IBAN Account List" style="margin-top:12px">💳 Banka / IBAN Hesap Listesi</h3>
                <div id="bankAccountsList"></div>
                <div class="buttons" style="margin-top:8px">
                    <button type="button" id="addBankAccount" data-tr="➕ Yeni Banka / IBAN Ekle" data-en="➕ Add Bank / IBAN">➕ Yeni Banka / IBAN Ekle</button>
                </div>
            </div>

            <div class="buttons">
                <button type="button" id="saveProject" data-tr="📦 Tüm Çalışma Alanını İndir (JSON)" data-en="📦 Export Workspace (JSON)">📦 Tüm Çalışma Alanını İndir (JSON)</button>
                <label for="loadProject" class="as-file-btn" data-tr="📂 JSON Yükle" data-en="📂 Import JSON">📂 JSON Yükle</label>
                <input id="loadProject" type="file" accept="application/json,.json" class="hidden">
            </div>
        </section>

        <section class="panel">
            <div class="tabs" role="tablist" aria-label="AwoSign Çıktı Modülleri">
                <button id="tabBtnSignature" class="active" role="tab" aria-selected="true" aria-controls="viewSignature" data-tab="Signature" data-tr="✉️ E-posta İmzası" data-en="✉️ Email Signature">✉️ E-posta İmzası</button>
                <button id="tabBtnDigital" role="tab" aria-selected="false" aria-controls="viewDigital" data-tab="Digital" data-tr="📇 Dijital Kartvizit" data-en="📇 Digital Card">📇 Dijital Kartvizit</button>
                <button id="tabBtnPrint" role="tab" aria-selected="false" aria-controls="viewPrint" data-tab="Print" data-tr="🖨️ Kartvizit Baskı (85×55)" data-en="🖨️ Business Card (85×55)">🖨️ Kartvizit Baskı (85×55)</button>
                <button id="tabBtnBadge" role="tab" aria-selected="false" aria-controls="viewBadge" data-tab="Badge" data-tr="🪪 Yaka Kartı (54×86 CR80)" data-en="🪪 Staff ID Badge (54×86)">🪪 Yaka Kartı (54×86 CR80)</button>
                <button id="tabBtnBilling" role="tab" aria-selected="false" aria-controls="viewBilling" data-tab="Billing" data-tr="🏦 Fatura &amp; IBAN Kartları" data-en="🏦 Invoice &amp; IBAN Cards">🏦 Fatura &amp; IBAN Kartları</button>
            </div>

            <!-- TAB 1: EMAIL SIGNATURE -->
            <div id="viewSignature" class="stage" role="tabpanel" aria-labelledby="tabBtnSignature">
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

            <!-- TAB 2: DIGITAL BUSINESS CARD -->
            <div id="viewDigital" class="stage hidden" role="tabpanel" aria-labelledby="tabBtnDigital">
                <h3 data-tr="Dijital kartvizit — 540 px" data-en="Digital business card — 540 px">Dijital kartvizit — 540 px</h3>
                <div id="digital" class="digital"></div>
                <div class="buttons">
                    <button id="downloadDigitalPng" data-tr="🖼️ Dijital Kartvizit PNG İndir" data-en="🖼️ Download Digital Card PNG">🖼️ Dijital Kartvizit PNG İndir</button>
                    <button id="vcf" class="btn-secondary" data-tr="📇 VCF Rehber İndir" data-en="📇 Download VCF">📇 VCF Rehber İndir</button>
                    <button id="shareWhatsapp" class="as-btn-primary" data-tr="💬 WhatsApp ile Paylaş" data-en="💬 Share via WhatsApp">💬 WhatsApp ile Paylaş</button>
                </div>
            </div>

            <!-- TAB 3: HORIZONTAL 85x55mm BUSINESS CARD PRINT -->
            <div id="viewPrint" class="stage hidden" role="tabpanel" aria-labelledby="tabBtnPrint">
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
            </div>

            <!-- TAB 4: VERTICAL CR80 (54x86mm) STAFF ID BADGE STUDIO -->
            <div id="viewBadge" class="stage hidden" role="tabpanel" aria-labelledby="tabBtnBadge">
                <h3 data-tr="Dikey CR80 Personel &amp; Ziyaretçi Yaka Kartı — 54 × 86 mm Ön ve Arka Yüz" data-en="Vertical CR80 Staff &amp; Visitor ID Badge — 54 × 86 mm Front and Back">Dikey CR80 Personel &amp; Ziyaretçi Yaka Kartı — 54 × 86 mm Ön ve Arka Yüz</h3>
                <div class="cards" style="justify-content:center">
                    <div class="cardwrap" style="align-items:center">
                        <h3 data-tr="ÖN YÜZ (54 × 86 mm CR80)" data-en="FRONT (54 × 86 mm CR80)">ÖN YÜZ (54 × 86 mm CR80)</h3>
                        <div id="badgeFront" class="as-cr80-card"></div>
                    </div>
                    <div class="cardwrap" style="align-items:center">
                        <h3 data-tr="ARKA YÜZ (54 × 86 mm CR80)" data-en="BACK (54 × 86 mm CR80)">ARKA YÜZ (54 × 86 mm CR80)</h3>
                        <div id="badgeBack" class="as-cr80-card"></div>
                    </div>
                </div>
                <div class="as-print-panel">
                    <h4 data-tr="🪪 Yaka Kartı Baskı &amp; A4 8'li Çoklu Dizilim Ayarları" data-en="🪪 ID Badge Print &amp; A4 8-Up Multi-Sheet Settings">🪪 Yaka Kartı Baskı &amp; A4 8'li Çoklu Dizilim Ayarları</h4>
                    <div class="as-print-grid">
                        <div>
                            <label for="badgePrintLayout" data-tr="Yaka Kartı Baskı Düzeni" data-en="Badge Print Layout">Yaka Kartı Baskı Düzeni</label>
                            <select id="badgePrintLayout">
                                <option value="a4_8up_all" data-tr="A4 8'li Tüm Personel Listesi — Her Personeli A4'e Diz (4×2 Dikey)" data-en="A4 8-Up All Staff Roster — Fill Sheet with Staff (4×2 Vertical)">A4 8'li Tüm Personel Listesi — Her Personeli A4'e Diz (4×2 Dikey)</option>
                                <option value="a4_8up_current" data-tr="A4 8'li Seçili Personel — Aktif Karttan 8 Adet Çoğalt" data-en="A4 8-Up Current Staff — 8 Copies of Selected Badge">A4 8'li Seçili Personel — Aktif Karttan 8 Adet Çoğalt</option>
                                <option value="single_cr80" data-tr="Tekil PVC Yaka Kartı — Ön + Arka Yan Yana (54×86 mm)" data-en="Single PVC ID Badge — Front + Back Side-by-Side (54×86 mm)">Tekil PVC Yaka Kartı — Ön + Arka Yan Yana (54×86 mm)</option>
                            </select>
                        </div>
                        <div>
                            <label for="badgeCropMarks" data-tr="Kesim Kılavuz Çizgileri" data-en="Cut Guide Lines">Kesim Kılavuz Çizgileri</label>
                            <select id="badgeCropMarks">
                                <option value="1" data-tr="Göster (Giyotin / Makas Kılavuzu)" data-en="Show (Cut Guide)">Göster (Giyotin / Makas Kılavuzu)</option>
                                <option value="0" data-tr="Gizle" data-en="Hide">Gizle</option>
                            </select>
                        </div>
                    </div>
                    <div class="buttons">
                        <button type="button" id="printBadgesBtn" data-tr="🖨️ Yaka Kartlarını Yazdır / PDF Kaydet" data-en="🖨️ Print ID Badges / Save PDF">🖨️ Yaka Kartlarını Yazdır / PDF Kaydet</button>
                        <button type="button" id="downloadBadge600Png" class="as-btn-accent" data-tr="📐 600 DPI Kroslu PVC Kalıp PNG" data-en="📐 600 DPI Print-Shop PVC PNG">📐 600 DPI Kroslu PVC Kalıp PNG</button>
                        <button type="button" id="downloadBadge300Png" class="btn-secondary" data-tr="🖼️ 300 PPI Standart Yaka Kartı PNG" data-en="🖼️ 300 PPI Standard Badge PNG">🖼️ 300 PPI Standart Yaka Kartı PNG</button>
                    </div>
                </div>
            </div>

            <!-- TAB 5: COMPANY INVOICE & BANK / IBAN CARDS STUDIO -->
            <div id="viewBilling" class="stage hidden" role="tabpanel" aria-labelledby="tabBtnBilling">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
                    <h3 style="margin:0" data-tr="Şirket Resmi Fatura Künyesi &amp; Banka / IBAN Hesap Kartları (85 × 55 mm)" data-en="Official Company Invoice &amp; Bank / IBAN Cards (85 × 55 mm)">Şirket Resmi Fatura Künyesi &amp; Banka / IBAN Hesap Kartları (85 × 55 mm)</h3>
                    <div style="min-width:230px;">
                        <select id="billingFilterMode" aria-label="Kart görünüm filtresi">
                            <option value="all" data-tr="Tüm Kartlar (Fatura + Bankalar)" data-en="All Cards (Invoice + Banks)">Tüm Kartlar (Fatura + Bankalar)</option>
                            <option value="invoice" data-tr="Yalnız Fatura Künye Kartı" data-en="Invoice Card Only">Yalnız Fatura Künye Kartı</option>
                            <option value="bank" data-tr="Yalnız Banka / IBAN Kartları" data-en="Bank / IBAN Cards Only">Yalnız Banka / IBAN Kartları</option>
                        </select>
                    </div>
                </div>
                <div id="billingCardsGrid" class="cards"></div>
                <div class="as-print-panel">
                    <h4 data-tr="🏦 Fatura &amp; IBAN Kartları Paylaşım ve A4 10'lu Baskı" data-en="🏦 Invoice &amp; IBAN Cards Sharing and A4 10-Up Print">🏦 Fatura &amp; IBAN Kartları Paylaşım ve A4 10'lu Baskı</h4>
                    <div class="buttons">
                        <button type="button" id="printBillingA4Btn" data-tr="🖨️ A4'te 10'lu Fatura/IBAN Kartviziti Yazdır (PDF)" data-en="🖨️ Print 10-Up Invoice/IBAN Cards on A4 (PDF)">🖨️ A4'te 10'lu Fatura/IBAN Kartviziti Yazdır (PDF)</button>
                        <button type="button" id="copyAllBillingTextBtn" class="as-btn-accent" data-tr="📋 Tüm Fatura &amp; IBAN Bilgilerini Metin Olarak Kopyala" data-en="📋 Copy All Invoice &amp; IBAN Details as Text">📋 Tüm Fatura &amp; IBAN Bilgilerini Metin Olarak Kopyala</button>
                        <button type="button" id="shareBillingWhatsappBtn" class="as-btn-primary" data-tr="💬 Fatura &amp; IBAN Bilgilerini WhatsApp'tan Gönder" data-en="💬 Share Invoice &amp; IBAN via WhatsApp">💬 Fatura &amp; IBAN Bilgilerini WhatsApp'tan Gönder</button>
                    </div>
                </div>
            </div>

            <p id="as-status" class="as-status" role="status" aria-live="polite"></p>
            <p class="muted" data-tr="QR kodları cihazınızda çevrimdışı üretilir. [awosign], [awobadge] ve [awocard] kısa kodlarının tamamı bu eklenti tarafından otomatik desteklenir." data-en="QR codes are generated offline on your device. All [awosign], [awobadge], and [awocard] shortcodes are natively supported by this plugin.">QR kodları cihazınızda çevrimdışı üretilir. [awosign], [awobadge] ve [awocard] kısa kodlarının tamamı bu eklenti tarafından otomatik desteklenir.</p>
        </section>
    </main>
    <p class="privacy" data-tr="Ücretsiz temel sürüm hesap gerektirmez · Veriler yalnız sizin WordPress sitenizde veya indirdiğiniz JSON dosyasında tutulur · İsteğe bağlı PRO lisans doğrulaması AWO-Guard (awosign.awoscan.com / Polar.sh) üzerinden yapılır." data-en="Free tier requires no account · Data is stored only on your own WordPress site or exported JSON file · Optional PRO license verification is powered by AWO-Guard (awosign.awoscan.com / Polar.sh).">Ücretsiz temel sürüm hesap gerektirmez · Veriler yalnız sizin WordPress sitenizde veya indirdiğiniz JSON dosyasında tutulur · İsteğe bağlı PRO lisans doğrulaması AWO-Guard (awosign.awoscan.com / Polar.sh) üzerinden yapılır.</p>

    <!-- PRO Upgrade Modal -->
    <div id="asProModal" class="hidden" style="position:fixed;inset:0;background:rgba(6,13,24,0.82);backdrop-filter:blur(6px);z-index:99999;display:flex;align-items:center;justify-content:center;padding:18px;">
        <div style="background:#0f2036;color:#fff;border:2px solid #e7b52e;border-radius:16px;max-width:540px;width:100%;padding:26px;box-shadow:0 24px 60px rgba(0,0,0,0.55);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <span style="background:rgba(231,181,46,0.2);color:#e7b52e;padding:4px 12px;border-radius:999px;font-weight:800;font-size:12px;">💎 AWOSIGN PRO ÖZELLİĞİ</span>
                <button type="button" id="asCloseProModalBtn" style="background:transparent;border:none;color:#94a3b8;font-size:20px;cursor:pointer;">✕</button>
            </div>
            <h3 id="asProModalTitle" style="margin:6px 0 10px;font-size:20px;color:#fff;">Bu Özellik AwoSign PRO Sürümünde Aktiftir</h3>
            <p id="asProModalReason" style="color:#cbd9ea;font-size:13.5px;line-height:1.55;margin-bottom:16px;">Ücretsiz sürümde 1 Personel Profili, 1 Banka IBAN Hesabı, TR/EN Dil ve 300 PPI Standart çıktı sunulmaktadır. Sınırsız personel, CSV toplu aktarım, 10 küresel dil (Çince/Arapça RTL), 600 DPI kroslu matbaa kalıbı ve WooCommerce BACS için PRO lisansınızı etkinleştirin.</p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;">
                <a href="https://buy.polar.sh/polar_cl_Nj52muWJk4XEcSXXqbMfqJnBPL7STm3eDufzD0FQdR8" target="_blank" rel="noopener noreferrer" style="background:#e7b52e;color:#0b1524;text-decoration:none;padding:11px 14px;border-radius:9px;font-weight:800;font-size:13px;text-align:center;">⚡ AwoSign PRO Al ($19/Yıl)</a>
                <a href="https://buy.polar.sh/polar_cl_OBPp6aT5pZPKqUeMHq4iEXzFwgOzCt7LJIZWh33d2m8" target="_blank" rel="noopener noreferrer" style="background:#10b981;color:#052e16;text-decoration:none;padding:11px 14px;border-radius:9px;font-weight:800;font-size:13px;text-align:center;">💎 21'li Master PRO ($99/Yıl)</a>
            </div>
            <div style="background:rgba(0,0,0,0.28);padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);">
                <label for="asModalLicenseInput" style="font-size:11.5px;color:#cbd9ea;display:block;margin-bottom:6px;">Zaten Polar.sh PRO anahtarınız var mı? Buradan etkinleştirin:</label>
                <div style="display:flex;gap:8px;">
                    <input id="asModalLicenseInput" type="text" placeholder="AWO-SIGN-XXXX-XXXX-XXXX" style="flex:1;margin:0;padding:8px 10px;border-radius:7px;border:1px solid rgba(255,255,255,0.25);background:#091423;color:#fff;font-family:monospace;">
                    <button type="button" id="asModalActivateBtn" style="background:#e7b52e;color:#0b1524;border:none;padding:8px 14px;border-radius:7px;font-weight:800;cursor:pointer;">Etkinleştir</button>
                </div>
            </div>
        </div>
    </div>
</div>
