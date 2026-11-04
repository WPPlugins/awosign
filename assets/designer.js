/* AwoSign 2.0.0 — All-in-One Corporate Identity, Signature, Business Card, CR80 ID Badge & IBAN Studio (GPL-2.0-or-later) */
(function () {
  "use strict";

  const root = document.getElementById('awosign-root');
  if (!root) return;

  const $ = id => root.querySelector('[id="' + id + '"]');
  const brandFields = [
    'company', 'brand', 'accent', 'website', 'address', 'logoUrl', 'sigTemplate', 'language', 'theme',
    'emergency', 'badgeRules', 'taxOffice', 'taxId', 'mersis', 'kep', 'billingPhone', 'billingEmail'
  ];
  const staffFields = [
    'person', 'job', 'department', 'staffNo', 'blood', 'roleBadge', 'phone', 'email', 'qrMode', 'qrUrl'
  ];
  const STORAGE_KEY = 'awosign_workspace_v200';

  let logo = '';
  let active = 'Signature';

  const platforms = [
    ['LinkedIn', 'in', 'https://www.linkedin.com/in/'],
    ['Instagram', '◎', 'https://www.instagram.com/'],
    ['Facebook', 'f', 'https://www.facebook.com/'],
    ['X', 'X', 'https://x.com/'],
    ['YouTube', '▶', 'https://www.youtube.com/@'],
    ['WhatsApp', '☎', 'https://wa.me/'],
    ['TikTok', '♪', 'https://www.tiktok.com/@'],
    ['Pinterest', 'P', 'https://www.pinterest.com/'],
    ['GitHub', 'GH', 'https://github.com/'],
    ['Telegram', '✈', 'https://t.me/']
  ];

  let workspace = {
    version: 4,
    activeProfileId: 'prof_1',
    brand: {
      company: 'Example Studio A.Ş.',
      brand: '#172e49',
      accent: '#e7b52e',
      website: 'https://example.com',
      address: '123 Example Street, Levent, Istanbul, TR',
      logo: '',
      logoUrl: '',
      sigTemplate: 'classic',
      language: 'tr',
      theme: 'auto',
      emergency: '+90 212 444 0 112 (İSG & Güvenlik)',
      badgeRules: 'Bu kimlik kartı kurum mülkiyetindedir. Bulunduğunda güvenlik birimine teslim ediniz.',
      taxOffice: 'Büyük Mükellefler V.D.',
      taxId: '1234567890',
      mersis: '0123456789000015',
      kep: 'ornek@hs01.kep.tr',
      billingPhone: '+90 212 555 00 00',
      billingEmail: 'muhasebe@example.com',
      wooBacsEnabled: false
    },
    profiles: [
      {
        id: 'prof_1',
        person: 'Alex Morgan',
        job: 'Creative Director',
        department: 'Tasarım & Mühendislik',
        staffNo: 'PER-2026-001',
        blood: 'A Rh (+)',
        roleBadge: 'YETKİLİ / MÜHENDİS',
        photo: '',
        phone: '+90 555 123 4567',
        email: 'alex@example.com',
        qrMode: 'url',
        qrUrl: '',
        social: {
          LinkedIn: { enabled: true, value: 'example' },
          Instagram: { enabled: true, value: 'example' },
          Facebook: { enabled: true, value: 'example' }
        }
      }
    ],
    banks: [
      {
        id: 'bank_1',
        holder: 'Example Studio A.Ş.',
        bank: 'Garanti BBVA',
        branch: 'Levent Ticari (0412)',
        iban: 'TR330006100519786457841326',
        currency: 'TRY',
        swift: 'TGBATRISXXX'
      },
      {
        id: 'bank_2',
        holder: 'Example Studio A.Ş.',
        bank: 'Türkiye İş Bankası',
        branch: 'Maslak Kurumsal (1205)',
        iban: 'TR640006400000212050012345',
        currency: 'EUR',
        swift: 'ISBKTRISXXX'
      }
    ]
  };

  function esc(v) {
    return String(v || '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[c]);
  }

  function val(k) {
    const el = $(k);
    return el ? el.value.trim() : '';
  }

  function formatIban(iban) {
    const cleaned = String(iban || '').replace(/\s+/g, '').toUpperCase();
    if (!cleaned) return '';
    return cleaned.replace(/(.{4})/g, '$1 ').trim();
  }

  function getInitials(name) {
    return (
      String(name || 'AS')
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(w => (w[0] ? w[0].toUpperCase() : ''))
        .join('') || 'AS'
    );
  }

  function makeQrDataUrl(payload, cellSize, margin) {
    try {
      if (!payload || typeof qrcode !== 'function') return '';
      const q = qrcode(0, 'L');
      q.addData(String(payload), 'Byte');
      q.make();
      return q.createDataURL(cellSize || 4, margin ?? 3);
    } catch (_e) {
      return '';
    }
  }

  function isShowCrop() {
    const el = $('cropMarks');
    if (!el) return true;
    if (el.type === 'checkbox') return el.checked;
    return el.value !== '0';
  }

  function setStatus(msg) {
    const s = $('as-status');
    if (s) s.textContent = msg || '';
  }

  function validUrl(s) {
    try {
      const u = new URL(s);
      return ['https:', 'http:'].includes(u.protocol) ? u.href : '';
    } catch {
      return '';
    }
  }

  function profile(p) {
    const inputEl = $('soc_' + p[0]);
    let s = inputEl ? inputEl.value.trim() : '';
    if (!s) return '';
    if (/^https?:\/\//i.test(s)) return validUrl(s);
    if (p[0] === 'WhatsApp') s = s.replace(/\D/g, '');
    return validUrl(p[2] + encodeURIComponent(s.replace(/^@/, '')));
  }

  function socialHtml() {
    return platforms
      .filter(p => $('check_' + p[0]) && $('check_' + p[0]).checked && profile(p))
      .map(p => '<a href="' + esc(profile(p)) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none"><span>' + esc(p[1]) + '</span></a>')
      .join('');
  }

  function getSignatureLogoSrc() {
    return validUrl(val('logoUrl')) || logo || '';
  }

  function logoHtml(style, preferUrlForEmail) {
    const src = preferUrlForEmail ? getSignatureLogoSrc() : (logo || validUrl(val('logoUrl')));
    return src
      ? '<img src="' + esc(src) + '" alt="Company logo" style="' + style + '">'
      : '<div style="font-size:22px;font-weight:bold">' + esc(val('company')) + '</div>';
  }

  function getActiveProfile() {
    let found = workspace.profiles.find(p => p.id === workspace.activeProfileId);
    if (!found) {
      found = workspace.profiles[0];
      workspace.activeProfileId = found.id;
    }
    return found;
  }

  function updateShortcodeDisplay() {
    const sc = $('shortcodeDisplay');
    if (!sc) return;
    const scType = $('shortcodeTypeSelect') ? $('shortcodeTypeSelect').value : 'card';
    if (scType === 'badge') {
      sc.value = '[awobadge id="' + workspace.activeProfileId + '"]';
    } else if (scType === 'billing') {
      sc.value = '[awocard]';
    } else {
      sc.value = '[awosign id="' + workspace.activeProfileId + '"]';
    }
  }

  function syncFormToWorkspace() {
    brandFields.forEach(k => {
      if ($(k)) workspace.brand[k] = val(k);
    });
    if ($('wooBacsEnabled')) {
      workspace.brand.wooBacsEnabled = $('wooBacsEnabled').checked;
    }
    workspace.brand.logo = logo;

    const current = getActiveProfile();
    if (current) {
      staffFields.forEach(k => {
        if ($(k)) current[k] = val(k);
      });
      current.social = {};
      platforms.forEach(p => {
        const chk = $('check_' + p[0]);
        const inp = $('soc_' + p[0]);
        current.social[p[0]] = {
          enabled: chk ? chk.checked : false,
          value: inp ? inp.value.trim() : ''
        };
      });
    }
    refreshProfileSelectLabels();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    } catch (_e) {}
  }

  function renderBankAccountsEditor() {
    const container = $('bankAccountsList');
    if (!container) return;
    if (!Array.isArray(workspace.banks)) workspace.banks = [];
    const isEn = val('language') === 'en';
    if ($('bankCountBadge')) {
      $('bankCountBadge').textContent = workspace.banks.length + (isEn ? ' Banks' : ' Banka');
    }
    container.innerHTML = workspace.banks
      .map((b, idx) => `
        <div class="as-bank-item-box" data-bank-idx="${idx}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <strong style="font-size:12.5px;color:#e7b52e">#${idx + 1} ${esc(b.bank || (isEn ? 'Bank Account' : 'Banka Hesabı'))} (${esc(b.currency || 'TRY')})</strong>
            <button type="button" class="as-del-bank-btn" data-bank-idx="${idx}" style="padding:3px 8px;font-size:11px;background:#7f1d1d;border-color:#991b1b">🗑️ ${isEn ? 'Remove' : 'Sil'}</button>
          </div>
          <div class="two">
            <div>
              <label>${isEn ? 'Bank Name' : 'Banka Adı'}</label>
              <input class="as-bank-input" data-idx="${idx}" data-field="bank" value="${esc(b.bank || '')}" placeholder="Garanti BBVA">
            </div>
            <div>
              <label>${isEn ? 'Currency' : 'Döviz Cinsi'}</label>
              <select class="as-bank-input" data-idx="${idx}" data-field="currency">
                ${['TRY', 'EUR', 'USD', 'GBP', 'CHF'].map(cur => `<option value="${cur}" ${b.currency === cur ? 'selected' : ''}>${cur}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="two">
            <div>
              <label>${isEn ? 'Branch Name / Code' : 'Şube Adı / Kodu'}</label>
              <input class="as-bank-input" data-idx="${idx}" data-field="branch" value="${esc(b.branch || '')}" placeholder="Levent Ticari">
            </div>
            <div>
              <label>SWIFT / BIC</label>
              <input class="as-bank-input" data-idx="${idx}" data-field="swift" value="${esc(b.swift || '')}" placeholder="TGBATRISXXX">
            </div>
          </div>
          <label>${isEn ? 'Account Holder (Legal Name)' : 'Hesap Sahibi (Resmi Unvan)'}</label>
          <input class="as-bank-input" data-idx="${idx}" data-field="holder" value="${esc(b.holder || workspace.brand.company || '')}">
          <label>IBAN</label>
          <input class="as-bank-input" data-idx="${idx}" data-field="iban" value="${esc(b.iban || '')}" placeholder="TR00 0000 0000 0000 0000 0000 00">
        </div>
      `)
      .join('');

    container.querySelectorAll('.as-bank-input').forEach(inp => {
      inp.addEventListener('input', e => {
        const i = Number(e.target.dataset.idx);
        const f = e.target.dataset.field;
        if (workspace.banks[i] && f) {
          workspace.banks[i][f] = e.target.value.trim();
          render();
        }
      });
    });

    container.querySelectorAll('.as-del-bank-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.bankIdx);
        workspace.banks.splice(i, 1);
        renderBankAccountsEditor();
        render();
      });
    });
  }

  function loadWorkspaceIntoForm() {
    if (workspace.brand) {
      brandFields.forEach(k => {
        if ($(k) && typeof workspace.brand[k] === 'string') {
          $(k).value = workspace.brand[k];
        }
      });
      if ($('wooBacsEnabled')) {
        $('wooBacsEnabled').checked = !!workspace.brand.wooBacsEnabled;
      }
      logo = workspace.brand.logo || '';
    }
    const current = getActiveProfile();
    if (current) {
      staffFields.forEach(k => {
        if ($(k)) {
          const def = k === 'qrMode' ? 'url' : k === 'blood' ? 'A Rh (+)' : k === 'roleBadge' ? 'PERSONEL' : '';
          $(k).value = current[k] || def;
        }
      });
      platforms.forEach(p => {
        const s = current.social && current.social[p[0]];
        if ($('check_' + p[0])) $('check_' + p[0]).checked = !!(s && s.enabled);
        if ($('soc_' + p[0])) $('soc_' + p[0]).value = s && typeof s.value === 'string' ? s.value : '';
      });
    }
    rebuildProfileSelect();
    renderBankAccountsEditor();
    applyLanguageText();
    applyTheme();
  }

  function rebuildProfileSelect() {
    const sel = $('profileSelect');
    if (!sel) return;
    sel.innerHTML = '';
    workspace.profiles.forEach((p, idx) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = (p.person || ('Personel #' + (idx + 1))) + (p.job ? ' — ' + p.job : '');
      if (p.id === workspace.activeProfileId) opt.selected = true;
      sel.appendChild(opt);
    });
    const badge = $('profileCountBadge');
    if (badge) {
      const count = workspace.profiles.length;
      badge.textContent = val('language') === 'en' ? count + (count === 1 ? ' Profile' : ' Profiles') : count + ' Profil';
    }
    updateShortcodeDisplay();
    if ($('deleteProfile')) {
      $('deleteProfile').disabled = workspace.profiles.length <= 1;
    }
  }

  function refreshProfileSelectLabels() {
    const sel = $('profileSelect');
    if (!sel) return;
    Array.from(sel.options).forEach((opt, idx) => {
      const p = workspace.profiles[idx];
      if (p) {
        opt.textContent = (p.person || ('Personel #' + (idx + 1))) + (p.job ? ' — ' + p.job : '');
      }
    });
    updateShortcodeDisplay();
  }

  function buildVCardPayload(compactForQr) {
    const clean = v =>
      String(v || '')
        .replace(/\\/g, '\\\\')
        .replace(/\r\n|\r|\n/g, '\\n')
        .replace(/[,;]/g, c => '\\' + c);

    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'FN:' + clean(val('person')),
      'ORG:' + clean(val('company')),
      'TITLE:' + clean(val('job')),
      val('phone') ? 'TEL;TYPE=WORK,VOICE:' + clean(val('phone')) : '',
      val('email') ? 'EMAIL:' + clean(val('email')) : '',
      validUrl(val('website')) ? 'URL:' + clean(validUrl(val('website'))) : '',
      !compactForQr && val('address') ? 'ADR;TYPE=WORK:;;' + clean(val('address')) + ';;;;' : '',
      'END:VCARD'
    ].filter(Boolean);
    return lines.join('\r\n');
  }

  let qrKey = '';
  let qrMarkup = '';
  let lastQrDataUrl = '';

  function qrHtml() {
    const qrMode = val('qrMode') || 'url';
    const payload =
      qrMode === 'vcard'
        ? buildVCardPayload(true)
        : (validUrl(val('qrUrl')) || validUrl(val('website')));

    const cacheKey = qrMode + ':' + payload;
    if (cacheKey === qrKey && qrMarkup) return qrMarkup;
    qrKey = cacheKey;

    try {
      if (!payload) throw new Error('Payload required');
      const code = qrcode(0, 'L');
      code.addData(payload, 'Byte');
      code.make();
      lastQrDataUrl = code.createDataURL(5, 6);
      qrMarkup = '<img class="qr" src="' + lastQrDataUrl + '" alt="QR code">';
    } catch (_e) {
      lastQrDataUrl = '';
      qrMarkup =
        '<span class="qr" style="color:#333;font-size:10px;display:flex;align-items:center;justify-content:center;text-align:center">' +
        (val('language') === 'en' ? 'QR unavailable: check URL' : 'QR oluşturulamadı: adresi kontrol edin') +
        '</span>';
    }
    return qrMarkup;
  }

  function applyTheme() {
    const tMode = val('theme') || 'auto';
    root.setAttribute('data-theme', tMode);
  }

  function applyLanguageText() {
    const l = val('language') || 'tr';
    root.lang = l;
    root.querySelectorAll('[data-tr]').forEach(x => {
      x.textContent = x.dataset[l];
    });
  }

  function signatureHtml() {
    const brand = val('brand') || '#172e49';
    const accent = val('accent') || '#e7b52e';
    const tpl = val('sigTemplate') || 'classic';
    const name = esc(val('person'));
    const job = esc(val('job'));
    const company = esc(val('company'));
    const phone = esc(val('phone'));
    const email = esc(val('email'));
    const web = esc(val('website'));
    const addr = esc(val('address'));
    const badges = socialHtml().replace(
      /<span>/g,
      '<span style="display:inline-block;margin:2px;padding:4px 6px;border-radius:3px;background:' +
        brand +
        ';color:white;font-size:11px;font-weight:bold">'
    );

    if (tpl === 'compact') {
      return (
        '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:520px;max-width:100%;font-family:Arial,Helvetica,sans-serif;color:#15263c;background:#fff;border-top:4px solid ' +
        brand +
        ';border-bottom:2px solid ' +
        accent +
        '"><tr><td style="padding:14px 16px;vertical-align:middle;width:130px">' +
        logoHtml('max-width:115px;max-height:70px;width:auto;height:auto', true) +
        '</td><td style="padding:14px 16px;font-size:12px;line-height:1.5"><strong style="font-size:16px;color:' +
        brand +
        '">' +
        name +
        '</strong> · <span style="color:#475569;font-weight:bold">' +
        job +
        '</span><br><span style="color:' +
        brand +
        ';font-weight:bold">' +
        company +
        '</span><br>' +
        phone +
        ' · ' +
        email +
        '<br>' +
        web +
        '<div style="margin-top:6px">' +
        badges +
        '</div></td></tr></table>'
      );
    }

    if (tpl === 'banner') {
      const qrImg = lastQrDataUrl
        ? '<img src="' + lastQrDataUrl + '" alt="QR" style="width:78px;height:78px;display:block;border:1px solid #e2e8f0;padding:3px;border-radius:4px">'
        : '';
      return (
        '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:100%;font-family:Arial,Helvetica,sans-serif;color:#15263c;background:#fff;border:1px solid #dbe3ec;border-radius:6px;overflow:hidden"><tr style="background:' +
        brand +
        ';color:#fff"><td colspan="2" style="padding:12px 18px;border-bottom:3px solid ' +
        accent +
        '"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td><strong style="font-size:18px;color:#fff">' +
        name +
        '</strong><br><span style="font-size:12px;color:#dbe7f5">' +
        job +
        ' · ' +
        company +
        '</span></td><td align="right">' +
        logoHtml('max-width:110px;max-height:46px;width:auto;height:auto', true) +
        '</td></tr></table></td></tr><tr><td style="padding:14px 18px;font-size:12px;line-height:1.6;vertical-align:middle">' +
        '📞 ' +
        phone +
        '<br>✉️ ' +
        email +
        '<br>🌐 ' +
        web +
        '<br>📍 ' +
        addr +
        '<div style="margin-top:8px">' +
        badges +
        '</div></td><td style="padding:14px 18px;width:96px;vertical-align:middle" align="right">' +
        qrImg +
        '</td></tr></table>'
      );
    }

    return (
      '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:100%;font-family:Arial,Helvetica,sans-serif;color:#15263c;background:#fff"><tr><td style="width:170px;padding:18px;vertical-align:middle">' +
      logoHtml('max-width:150px;max-height:100px;width:auto;height:auto', true) +
      '</td><td style="padding:18px;border-left:2px solid ' +
      accent +
      ';font-size:12px;line-height:1.6"><strong style="font-size:19px">' +
      name +
      '</strong><br>' +
      job +
      '<br>' +
      company +
      '<br>' +
      phone +
      '<br>' +
      email +
      '<br>' +
      web +
      '<div style="margin-top:8px">' +
      badges +
      '</div></td></tr><tr><td colspan="2" style="padding:12px 18px;border-top:1px solid #ddd;font-size:11px">' +
      addr +
      '</td></tr></table>'
    );
  }

  /**
   * Build Vertical CR80 (54x86mm) Staff ID Badge Front & Back HTML
   */
  function buildBadgeFrontHtml(p, br) {
    const activeLogo = br.logo || validUrl(br.logoUrl);
    const logoImg = activeLogo
      ? `<img src="${esc(activeLogo)}" alt="Logo" style="max-height:6.5mm;max-width:32mm;object-fit:contain;display:block;margin:0.8mm auto">`
      : '';
    const photoHtml = p.photo
      ? `<img src="${esc(p.photo)}" alt="${esc(p.person)}">`
      : `<span>${esc(getInitials(p.person))}</span>`;

    return `
      <div style="background:${esc(br.brand || '#172e49')};color:#fff;padding:2.4mm 3mm 2mm;border-bottom:1.2mm solid ${esc(br.accent || '#e7b52e')}">
        <div class="as-cr80-slot"></div>
        ${logoImg}
        <div style="font-size:7.3pt;font-weight:800;letter-spacing:0.3px">${esc(br.company)}</div>
      </div>
      <div style="padding:1mm 3mm;flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center">
        <div class="as-cr80-photo" style="border-color:${esc(br.accent || '#e7b52e')};color:${esc(br.brand || '#172e49')}">
          ${photoHtml}
        </div>
        <div style="font-size:10.8pt;font-weight:800;color:#0f172a;line-height:1.15">${esc(p.person)}</div>
        <div style="font-size:7.4pt;font-weight:700;color:#334155;margin-top:0.7mm">${esc(p.job)}</div>
        <div style="font-size:6.6pt;color:#64748b;margin-top:0.5mm">${esc(p.department || '')}</div>
        <div style="display:flex;gap:1.5mm;margin-top:2mm;font-size:6.3pt;font-weight:700;flex-wrap:wrap;justify-content:center">
          <span style="background:#f1f5f9;border:0.2mm solid #cbd5e1;padding:0.7mm 1.5mm;border-radius:1mm">ID: ${esc(p.staffNo || 'PER-001')}</span>
          <span style="background:#fee2e2;color:#991b1b;border:0.2mm solid #fca5a5;padding:0.7mm 1.5mm;border-radius:1mm">🩸 ${esc(p.blood || 'A Rh (+)')}</span>
        </div>
      </div>
      <div style="background:${esc(br.accent || '#e7b52e')};color:#0f172a;font-weight:800;font-size:7.4pt;padding:1.6mm;letter-spacing:0.6px;text-transform:uppercase">
        ${esc(p.roleBadge || 'PERSONEL')}
      </div>
    `;
  }

  function buildBadgeBackHtml(p, br) {
    const qrPayload = `ID:${p.staffNo || 'PER-001'}|${p.person}|${p.job}|${br.company}|KAN:${p.blood || 'A Rh (+)'}|TEL:${p.phone}`;
    const qrUrl = makeQrDataUrl(qrPayload, 3, 2);
    const qrImg = qrUrl
      ? `<img src="${qrUrl}" alt="QR" style="width:19mm;height:19mm;object-fit:contain;border:0.2mm solid #cbd5e1;border-radius:1mm;padding:0.6mm;background:#fff">`
      : '';

    return `
      <div style="background:${esc(br.brand || '#172e49')};color:#fff;padding:2.4mm;border-bottom:1.2mm solid ${esc(br.accent || '#e7b52e')}">
        <div class="as-cr80-slot"></div>
        <div style="font-size:6.8pt;font-weight:800">KURUMSAL KİMLİK &amp; GİRİŞ KARTI</div>
      </div>
      <div style="padding:2.2mm 3.2mm;flex:1;display:flex;flex-direction:column;justify-content:space-between;align-items:center">
        <div>
          ${qrImg}
          <div style="font-size:5.8pt;color:#475569;margin-top:0.4mm">${esc(p.staffNo || 'PER-001')}</div>
        </div>
        <div style="width:100%;text-align:left;font-size:6.3pt;background:#f8fafc;border:0.2mm solid #cbd5e1;border-radius:1.2mm;padding:1.6mm;line-height:1.35">
          <div><b>Tel:</b> ${esc(p.phone || '-')}</div>
          <div><b>Kan Grubu:</b> <span style="color:#b91c1c;font-weight:700">${esc(p.blood || 'A Rh (+)')}</span></div>
          <div><b>Acil / İSG:</b> ${esc(br.emergency || '-')}</div>
        </div>
        <div style="font-size:5.5pt;color:#475569;line-height:1.26;text-align:center">
          ${esc(br.badgeRules || '')}
        </div>
      </div>
      <div style="background:${esc(br.brand || '#172e49')};color:#fff;font-size:5.8pt;padding:1.1mm">
        ${esc(br.company)}
      </div>
    `;
  }

  /**
   * Render Company Invoice & Bank / IBAN Cards inside Tab 5
   */
  function renderBillingCardsTab() {
    const grid = $('billingCardsGrid');
    if (!grid) return;
    const mode = $('billingFilterMode') ? $('billingFilterMode').value : 'all';
    const isEn = val('language') === 'en';
    const br = workspace.brand;
    const activeLogo = logo || validUrl(br.logoUrl);
    const logoSmall = activeLogo
      ? `<img src="${esc(activeLogo)}" alt="Logo" style="max-height:8mm;max-width:26mm;object-fit:contain;display:block;margin-bottom:1mm">`
      : '';

    const cardsHtml = [];

    if (mode === 'all' || mode === 'invoice') {
      const invQrData = `${br.company} | VD:${br.taxOffice} | VKN:${br.taxId} | MERSIS:${br.mersis}`;
      const invQrUrl = makeQrDataUrl(invQrData, 3, 2);
      const rows = [
        [isEn ? 'Tax Office' : 'Vergi Dairesi', br.taxOffice],
        [isEn ? 'Tax ID / VKN' : 'Vergi No / VKN', br.taxId],
        ['MERSİS No', br.mersis],
        ['KEP / E-Fatura', br.kep],
        [isEn ? 'Address' : 'Fatura Adresi', br.address],
        [isEn ? 'Accounting' : 'Muhasebe', [br.billingPhone, br.billingEmail].filter(Boolean).join(' · ')]
      ].filter(r => r[1]);

      cardsHtml.push(`
        <div class="cardwrap">
          <h3>${isEn ? 'INVOICE DETAILS CARD (85 × 55 mm)' : 'FATURA KÜNYE KARTI (85 × 55 mm)'}</h3>
          <div class="as-billing-card" id="billingInvoiceCard">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:2mm">
              <div>
                ${logoSmall}
                <div style="font-size:8.5pt;font-weight:800;line-height:1.15">${esc(br.company)}</div>
                <div style="font-size:6pt;color:${esc(br.accent)};font-weight:800;letter-spacing:0.4px;margin-top:0.4mm">${isEn ? 'OFFICIAL INVOICE INFORMATION' : 'RESMİ FATURA BİLGİLERİ'}</div>
              </div>
              ${invQrUrl ? `<img src="${invQrUrl}" alt="QR" style="width:14.5mm;height:14.5mm;background:#fff;padding:0.6mm;border-radius:1mm;flex-shrink:0">` : ''}
            </div>
            <div style="margin-top:1.2mm">
              ${rows.map(r => `<div class="as-billing-row"><span>${esc(r[0])}</span><strong>${esc(r[1])}</strong></div>`).join('')}
            </div>
          </div>
          <div class="buttons" style="margin-top:6px">
            <button type="button" class="as-copy-inline-btn" data-copy="${esc(br.taxId || '')}">📋 ${isEn ? 'Copy Tax ID' : 'Vergi No Kopyala'}</button>
          </div>
        </div>
      `);
    }

    if (mode === 'all' || mode === 'bank') {
      (workspace.banks || []).forEach((b, idx) => {
        const fmtIban = formatIban(b.iban);
        const cleanIban = String(b.iban || '').replace(/\s+/g, '').toUpperCase();
        const bQrUrl = makeQrDataUrl(`IBAN:${cleanIban}\n${b.holder || br.company}\n${b.bank}`, 3, 2);
        cardsHtml.push(`
          <div class="cardwrap">
            <h3>#${idx + 1} ${esc(b.bank || 'Banka')} (${esc(b.currency || 'TRY')}) — 85 × 55 mm</h3>
            <div class="as-billing-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:2mm">
                <div>
                  ${logoSmall}
                  <div style="font-size:8.5pt;font-weight:800;line-height:1.15">${esc(b.bank || '')} <span style="background:${esc(br.accent)};color:#102032;padding:0.3mm 1.4mm;border-radius:0.8mm;font-size:6pt">${esc(b.currency || 'TRY')}</span></div>
                  <div style="font-size:6.2pt;color:#cbd9ea;margin-top:0.4mm">${esc(b.branch || '')}</div>
                </div>
                ${bQrUrl ? `<img src="${bQrUrl}" alt="QR" style="width:14.5mm;height:14.5mm;background:#fff;padding:0.6mm;border-radius:1mm;flex-shrink:0">` : ''}
              </div>
              <div>
                <div class="as-billing-row"><span>${isEn ? 'Account Holder' : 'Hesap Sahibi'}</span><strong>${esc(b.holder || br.company)}</strong></div>
                ${b.swift ? `<div class="as-billing-row"><span>SWIFT / BIC</span><strong>${esc(b.swift)}</strong></div>` : ''}
                <div style="margin-top:1.5mm;background:rgba(0,0,0,0.28);padding:1.4mm 2mm;border-radius:1.2mm;border-left:0.9mm solid ${esc(br.accent)}">
                  <div style="font-size:5.5pt;color:#cbd9ea">IBAN (${esc(b.currency || 'TRY')})</div>
                  <div style="font-family:monospace;font-size:7.6pt;font-weight:800;color:${esc(br.accent)};letter-spacing:0.3px">${esc(fmtIban)}</div>
                </div>
              </div>
            </div>
            <div class="buttons" style="margin-top:6px">
              <button type="button" class="as-copy-inline-btn" data-copy="${esc(cleanIban)}">📋 ${isEn ? 'Copy IBAN' : 'IBAN Kopyala'}</button>
            </div>
          </div>
        `);
      });
    }

    grid.innerHTML = cardsHtml.join('');
    grid.querySelectorAll('.as-copy-inline-btn').forEach(btn => {
      btn.onclick = async () => {
        const txt = btn.getAttribute('data-copy') || '';
        if (!txt) return;
        try {
          await navigator.clipboard.writeText(txt);
          setStatus((isEn ? 'Copied to clipboard: ' : 'Panoya kopyalandı: ') + txt);
        } catch (_e) {}
      };
    });
  }

  function render() {
    syncFormToWorkspace();
    applyTheme();
    root.style.setProperty('--brand', val('brand') || '#172e49');
    root.style.setProperty('--accent', val('accent') || '#e7b52e');

    const name = esc(val('person'));
    const company = esc(val('company'));
    const job = esc(val('job'));
    const phone = esc(val('phone'));
    const email = esc(val('email'));
    const web = esc(val('website'));
    const address = esc(val('address'));
    const icons = socialHtml();
    const showCrop = isShowCrop();

    const qrMarkupNow = qrHtml();

    if ($('sig')) $('sig').innerHTML = signatureHtml();

    if ($('front')) {
      $('front').innerHTML =
        logoHtml('max-width:55%;max-height:85px;object-fit:contain', false) +
        '<strong>' +
        company +
        '</strong><small>' +
        web +
        '</small>';
      $('front').classList.toggle('show-crop-guide', showCrop);
    }

    if ($('back')) {
      $('back').innerHTML =
        '<div class="details"><strong>' +
        name +
        '</strong><br>' +
        job +
        '<br>' +
        company +
        '<br>' +
        phone +
        '<br>' +
        email +
        '<br>' +
        web +
        '<br>' +
        address +
        '<div class="socialicons">' +
        icons +
        '</div></div>' +
        qrMarkupNow;
      $('back').classList.toggle('show-crop-guide', showCrop);
    }

    if ($('digital')) {
      $('digital').innerHTML =
        '<div class="details">' +
        logoHtml('max-width:100px;max-height:70px;object-fit:contain', false) +
        '<br><strong>' +
        name +
        '</strong><br>' +
        job +
        '<br>' +
        company +
        '<br>' +
        phone +
        '<br>' +
        email +
        '<br>' +
        web +
        '<div class="socialicons">' +
        icons +
        '</div></div>' +
        qrMarkupNow;
    }

    // Tab 4: CR80 Vertical Staff ID Badge
    const curProf = getActiveProfile();
    const showBadgeCrop = $('badgeCropMarks') ? $('badgeCropMarks').value !== '0' : true;
    if ($('badgeFront') && curProf) {
      $('badgeFront').innerHTML = buildBadgeFrontHtml(curProf, workspace.brand);
      $('badgeFront').classList.toggle('show-crop-guide', showBadgeCrop);
    }
    if ($('badgeBack') && curProf) {
      $('badgeBack').innerHTML = buildBadgeBackHtml(curProf, workspace.brand);
      $('badgeBack').classList.toggle('show-crop-guide', showBadgeCrop);
    }

    // Tab 5: Company Invoice & Bank / IBAN Cards
    renderBillingCardsTab();
  }

  function download(name, content, type) {
    const b = content instanceof Blob ? content : new Blob([content], { type });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const i = new Image();
      i.crossOrigin = 'anonymous';
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = src;
    });
  }

  function vcf() {
    download('awosign-contact.vcf', buildVCardPayload(false), 'text/vcard;charset=utf-8');
    setStatus(val('language') === 'en' ? 'VCF contact card downloaded.' : 'VCF rehber kartı indirildi.');
  }

  async function renderPrintFaceToPngBlob(face, withBleedAndCrop) {
    const scale = withBleedAndCrop ? 2 : 1;
    const trimW = 1004 * scale;
    const trimH = 650 * scale;
    const marginPx = withBleedAndCrop ? Math.round(71 * scale) : 0;
    const bleedPx = withBleedAndCrop ? Math.round(35.4 * scale) : 0;

    const canvas = document.createElement('canvas');
    canvas.width = trimW + marginPx * 2;
    canvas.height = trimH + marginPx * 2;
    const ctx = canvas.getContext('2d');

    const brand = val('brand') || '#172e49';
    const accent = val('accent') || '#e7b52e';
    const originX = marginPx;
    const originY = marginPx;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (face === 'front') {
      ctx.fillStyle = brand;
      ctx.fillRect(originX - bleedPx, originY - bleedPx, trimW + bleedPx * 2, trimH + bleedPx * 2);
      ctx.fillStyle = accent;
      ctx.fillRect(originX - bleedPx, originY - bleedPx, trimW + bleedPx * 2, Math.round(18 * scale) + bleedPx);

      let centerY = originY + Math.round(trimH * 0.42);
      const activeLogo = logo || validUrl(val('logoUrl'));
      if (activeLogo) {
        try {
          const img = await loadImage(activeLogo);
          const maxW = 520 * scale;
          const maxH = 220 * scale;
          const ratio = Math.min(maxW / img.width, maxH / img.height, 1);
          const drawW = img.width * ratio;
          const drawH = img.height * ratio;
          ctx.drawImage(img, originX + (trimW - drawW) / 2, originY + Math.round(135 * scale), drawW, drawH);
          centerY = originY + Math.round(155 * scale) + drawH + Math.round(55 * scale);
        } catch (_e) {}
      }

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = `bold ${Math.round(52 * scale)}px Arial, sans-serif`;
      ctx.fillText(val('company'), originX + trimW / 2, centerY);

      ctx.fillStyle = '#dbe7f5';
      ctx.font = `${Math.round(28 * scale)}px Arial, sans-serif`;
      ctx.fillText(val('website'), originX + trimW / 2, centerY + Math.round(48 * scale));
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(originX - bleedPx, originY - bleedPx, trimW + bleedPx * 2, trimH + bleedPx * 2);
      ctx.fillStyle = accent;
      ctx.fillRect(originX - bleedPx, originY - bleedPx, Math.round(22 * scale) + bleedPx, trimH + bleedPx * 2);

      const padX = originX + Math.round(68 * scale);
      let curY = originY + Math.round(115 * scale);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#102032';
      ctx.font = `bold ${Math.round(46 * scale)}px Arial, sans-serif`;
      ctx.fillText(val('person'), padX, curY);

      curY += Math.round(42 * scale);
      ctx.fillStyle = '#243f5d';
      ctx.font = `bold ${Math.round(29 * scale)}px Arial, sans-serif`;
      ctx.fillText(val('job') + (val('company') ? ' · ' + val('company') : ''), padX, curY);

      curY += Math.round(46 * scale);
      ctx.fillStyle = '#15263c';
      ctx.font = `${Math.round(27 * scale)}px Arial, sans-serif`;
      [val('phone'), val('email'), val('website'), val('address')].filter(Boolean).forEach(line => {
        ctx.fillText(line.slice(0, 52), padX, curY);
        curY += Math.round(38 * scale);
      });

      const activeSocials = platforms.filter(p => $('check_' + p[0]) && $('check_' + p[0]).checked && profile(p));
      if (activeSocials.length) {
        let socX = padX;
        const socY = originY + trimH - Math.round(75 * scale);
        ctx.font = `bold ${Math.round(22 * scale)}px Arial, sans-serif`;
        activeSocials.forEach(p => {
          const badge = p[1];
          const w = Math.max(Math.round(42 * scale), ctx.measureText(badge).width + Math.round(24 * scale));
          ctx.fillStyle = brand;
          ctx.fillRect(socX, socY, w, Math.round(38 * scale));
          ctx.fillStyle = '#ffffff';
          ctx.fillText(badge, socX + Math.round(11 * scale), socY + Math.round(26 * scale));
          socX += w + Math.round(10 * scale);
        });
      }

      if (lastQrDataUrl) {
        try {
          const qImg = await loadImage(lastQrDataUrl);
          const qSize = Math.round(255 * scale);
          ctx.drawImage(qImg, originX + trimW - Math.round(55 * scale) - qSize, originY + (trimH - qSize) / 2, qSize, qSize);
        } catch (_e) {}
      }
    }

    if (withBleedAndCrop) {
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = Math.max(1, Math.round(1.5 * scale));
      const markLen = Math.round(42 * scale);
      const markGap = Math.round(18 * scale);
      const drawCorner = (cx, cy, dx, dy) => {
        ctx.beginPath();
        ctx.moveTo(cx + dx * markGap, cy);
        ctx.lineTo(cx + dx * (markGap + markLen), cy);
        ctx.moveTo(cx, cy + dy * markGap);
        ctx.lineTo(cx, cy + dy * (markGap + markLen));
        ctx.stroke();
      };
      drawCorner(originX, originY, -1, -1);
      drawCorner(originX + trimW, originY, 1, -1);
      drawCorner(originX, originY + trimH, -1, 1);
      drawCorner(originX + trimW, originY + trimH, 1, 1);
    }

    return new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  }

  /**
   * High-DPI Canvas Renderer for CR80 Vertical Staff ID Badge (54x86 mm)
   */
  async function exportBadgeCanvasPng(highDpiBleed) {
    const scale = highDpiBleed ? 2 : 1;
    const w = 638 * scale;
    const h = 1016 * scale;
    const margin = highDpiBleed ? 48 * scale : 0;

    const canvas = document.createElement('canvas');
    canvas.width = w + margin * 2;
    canvas.height = h + margin * 2;
    const ctx = canvas.getContext('2d');

    const p = getActiveProfile();
    const br = workspace.brand;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = br.brand || '#172e49';
    ctx.fillRect(margin, margin, w, Math.round(210 * scale));
    ctx.fillStyle = br.accent || '#e7b52e';
    ctx.fillRect(margin, margin + Math.round(210 * scale), w, Math.round(18 * scale));

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = `bold ${Math.round(28 * scale)}px Arial, sans-serif`;
    ctx.fillText((br.company || '').slice(0, 28), margin + w / 2, margin + Math.round(150 * scale));

    const cx = margin + w / 2;
    const cy = margin + Math.round(410 * scale);
    const r = Math.round(135 * scale);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    ctx.lineWidth = Math.round(12 * scale);
    ctx.strokeStyle = br.accent || '#e7b52e';
    ctx.stroke();

    if (p.photo) {
      try {
        const pImg = await loadImage(p.photo);
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r - Math.round(6 * scale), 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(pImg, cx - r, cy - r, r * 2, r * 2);
        ctx.restore();
      } catch (_e) {}
    } else {
      ctx.fillStyle = br.brand || '#172e49';
      ctx.font = `bold ${Math.round(78 * scale)}px Arial, sans-serif`;
      ctx.fillText(getInitials(p.person), cx, cy + Math.round(26 * scale));
    }

    ctx.fillStyle = '#0f172a';
    ctx.font = `bold ${Math.round(46 * scale)}px Arial, sans-serif`;
    ctx.fillText(p.person || '', cx, margin + Math.round(625 * scale));

    ctx.fillStyle = '#334155';
    ctx.font = `bold ${Math.round(30 * scale)}px Arial, sans-serif`;
    ctx.fillText(p.job || '', cx, margin + Math.round(675 * scale));

    ctx.fillStyle = '#64748b';
    ctx.font = `${Math.round(26 * scale)}px Arial, sans-serif`;
    ctx.fillText(p.department || '', cx, margin + Math.round(720 * scale));

    ctx.fillStyle = '#b91c1c';
    ctx.font = `bold ${Math.round(28 * scale)}px Arial, sans-serif`;
    ctx.fillText(`ID: ${p.staffNo || 'PER-001'}  ·  Kan: ${p.blood || 'A Rh (+)'}`, cx, margin + Math.round(790 * scale));

    ctx.fillStyle = br.accent || '#e7b52e';
    ctx.fillRect(margin, margin + h - Math.round(92 * scale), w, Math.round(92 * scale));
    ctx.fillStyle = '#0f172a';
    ctx.font = `bold ${Math.round(32 * scale)}px Arial, sans-serif`;
    ctx.fillText(p.roleBadge || 'PERSONEL', cx, margin + h - Math.round(35 * scale));

    if (highDpiBleed) {
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      const drawMark = (x, y, dx, dy) => {
        ctx.beginPath();
        ctx.moveTo(x + dx * 12, y);
        ctx.lineTo(x + dx * 38, y);
        ctx.moveTo(x, y + dy * 12);
        ctx.lineTo(x, y + dy * 38);
        ctx.stroke();
      };
      drawMark(margin, margin, -1, -1);
      drawMark(margin + w, margin, 1, -1);
      drawMark(margin, margin + h, -1, 1);
      drawMark(margin + w, margin + h, 1, 1);
    }

    canvas.toBlob(blob => {
      if (!blob) return;
      download(`awosign-badge-${p.staffNo || 'staff'}-${highDpiBleed ? '600dpi-kroslu' : '300ppi'}.png`, blob, 'image/png');
      setStatus(highDpiBleed ? '600 DPI Kroslu PVC Yaka Kartı PNG indirildi.' : '300 PPI Yaka Kartı PNG indirildi.');
    }, 'image/png');
  }

  function applyDynamicPageSize(sizeCss) {
    let styleEl = document.getElementById('as-dynamic-page-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'as-dynamic-page-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `@page { size: ${sizeCss}; margin: 0; }`;
  }

  function buildBleedSheet(cardEl, isFront) {
    const sheet = document.createElement('div');
    sheet.className = 'as-bleed-sheet';

    const bg = document.createElement('div');
    bg.className = isFront ? 'as-bleed-bg-front' : 'as-bleed-bg-back';
    sheet.appendChild(bg);

    const clone = cardEl.cloneNode(true);
    clone.classList.remove('show-crop-guide');
    sheet.appendChild(clone);

    [
      'as-crop-tl-h', 'as-crop-tl-v',
      'as-crop-tr-h', 'as-crop-tr-v',
      'as-crop-bl-h', 'as-crop-bl-v',
      'as-crop-br-h', 'as-crop-br-v'
    ].forEach(cls => {
      const m = document.createElement('div');
      m.className = 'as-crop-mark ' + cls;
      sheet.appendChild(m);
    });
    return sheet;
  }

  function ensurePrintHost() {
    let host = document.getElementById('as-print-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'as-print-host';
      document.body.appendChild(host);
    }
    host.style.setProperty('--brand', val('brand') || '#172e49');
    host.style.setProperty('--accent', val('accent') || '#e7b52e');
    return host;
  }

  function printBusinessCards() {
    const host = ensurePrintHost();
    const layout = val('printLayout') || 'a4_10up_duplex';
    const copies = Math.max(1, Math.min(20, Number(val('printCopies')) || 1));
    const showCrop = isShowCrop();
    const frontEl = $('front');
    const backEl = $('back');
    const nodes = [];

    const makeA4SheetOf = cardEl => {
      const sheet = document.createElement('div');
      sheet.className = 'as-a4-sheet';
      for (let i = 0; i < 10; i++) {
        const cell = document.createElement('div');
        cell.className = 'as-a4-cell' + (showCrop ? ' has-crop-lines' : '');
        const clone = cardEl.cloneNode(true);
        clone.classList.remove('show-crop-guide');
        cell.appendChild(clone);
        sheet.appendChild(cell);
      }
      return sheet;
    };

    if (layout === 'a4_10up_duplex') {
      applyDynamicPageSize('210mm 297mm');
      for (let c = 0; c < copies; c++) {
        nodes.push(makeA4SheetOf(frontEl));
        nodes.push(makeA4SheetOf(backEl));
      }
    } else if (layout === 'a4_10up_front') {
      applyDynamicPageSize('210mm 297mm');
      for (let c = 0; c < copies; c++) {
        nodes.push(makeA4SheetOf(frontEl));
      }
    } else if (layout === 'a4_10up_back') {
      applyDynamicPageSize('210mm 297mm');
      for (let c = 0; c < copies; c++) {
        nodes.push(makeA4SheetOf(backEl));
      }
    } else if (layout === 'single_bleed' || layout === 'bleed_91x61') {
      applyDynamicPageSize('97mm 67mm');
      for (let c = 0; c < copies; c++) {
        nodes.push(buildBleedSheet(frontEl, true));
        nodes.push(buildBleedSheet(backEl, false));
      }
    } else {
      applyDynamicPageSize('85mm 55mm');
      for (let c = 0; c < copies; c++) {
        const fCopy = frontEl.cloneNode(true);
        const bCopy = backEl.cloneNode(true);
        fCopy.classList.remove('show-crop-guide');
        bCopy.classList.remove('show-crop-guide');
        nodes.push(fCopy, bCopy);
      }
    }

    host.replaceChildren(...nodes);
    window.print();
  }

  function printStaffBadges() {
    const host = ensurePrintHost();
    const layout = $('badgePrintLayout') ? $('badgePrintLayout').value : 'a4_8up_all';
    const showCrop = $('badgeCropMarks') ? $('badgeCropMarks').value !== '0' : true;
    const br = workspace.brand;
    const cur = getActiveProfile();

    applyDynamicPageSize('210mm 297mm');
    if (layout === 'single_cr80') {
      host.innerHTML = `
        <div style="display:flex;gap:8mm;padding:12mm;background:#fff;justify-content:center">
          <div class="as-cr80-card ${showCrop ? 'show-crop-guide' : ''}">${buildBadgeFrontHtml(cur, br)}</div>
          <div class="as-cr80-card ${showCrop ? 'show-crop-guide' : ''}">${buildBadgeBackHtml(cur, br)}</div>
        </div>
      `;
    } else if (layout === 'a4_8up_current') {
      const cells = Array.from({ length: 9 })
        .map(() => `<div class="as-cr80-card ${showCrop ? 'show-crop-guide' : ''}">${buildBadgeFrontHtml(cur, br)}</div>`)
        .join('');
      host.innerHTML = `<div class="as-a4-badge-sheet">${cells}</div>`;
    } else {
      const list = workspace.profiles;
      const cells = Array.from({ length: 9 })
        .map((_, idx) => {
          const item = list[idx % list.length];
          return `<div class="as-cr80-card ${showCrop ? 'show-crop-guide' : ''}">${buildBadgeFrontHtml(item, br)}</div>`;
        })
        .join('');
      host.innerHTML = `<div class="as-a4-badge-sheet">${cells}</div>`;
    }
    window.print();
  }

  function printBillingCardsA4() {
    const host = ensurePrintHost();
    const cards = Array.from(root.querySelectorAll('#billingCardsGrid .as-billing-card'));
    if (!cards.length) return;
    applyDynamicPageSize('210mm 297mm');
    const sheet = document.createElement('div');
    sheet.className = 'as-a4-sheet';
    for (let i = 0; i < 10; i++) {
      const cell = document.createElement('div');
      cell.className = 'as-a4-cell has-crop-lines';
      const clone = cards[i % cards.length].cloneNode(true);
      cell.appendChild(clone);
      sheet.appendChild(cell);
    }
    host.replaceChildren(sheet);
    window.print();
  }

  function buildAllBillingPlainText() {
    const br = workspace.brand;
    const lines = [
      '🏢 ' + (br.company || ''),
      br.taxOffice || br.taxId ? `Vergi Dairesi / VKN: ${br.taxOffice || '-'} / ${br.taxId || '-'}` : '',
      br.mersis ? `MERSİS: ${br.mersis}` : '',
      br.kep ? `KEP: ${br.kep}` : '',
      br.address ? `Adres: ${br.address}` : '',
      ''
    ].filter(Boolean);

    (workspace.banks || []).forEach(b => {
      lines.push(`🏦 ${b.bank || 'Banka'} (${b.currency || 'TRY'}) — ${b.branch || ''}`);
      lines.push(`Hesap Sahibi: ${b.holder || br.company}`);
      lines.push(`IBAN: ${formatIban(b.iban)}`);
      if (b.swift) lines.push(`SWIFT: ${b.swift}`);
      lines.push('');
    });
    return lines.join('\n').trim();
  }

  platforms.forEach((p, i) => {
    $('socials').insertAdjacentHTML(
      'beforeend',
      '<label><input type="checkbox" id="check_' + p[0] + '" ' + (i < 3 ? 'checked' : '') + '>' + p[0] + '</label>'
    );
    $('socialInputs').insertAdjacentHTML(
      'beforeend',
      '<label>' + p[0] + ' — ' + p[2] + '</label><input id="soc_' + p[0] + '" placeholder="username / URL" value="' + (i < 3 ? 'example' : '') + '">'
    );
  });

  if (typeof window.awosignWpConfig === 'object' && window.awosignWpConfig && window.awosignWpConfig.workspace) {
    workspace = Object.assign(workspace, window.awosignWpConfig.workspace);
    workspace.brand = Object.assign({}, workspace.brand, window.awosignWpConfig.workspace.brand || {});
    if (!Array.isArray(workspace.banks) || !workspace.banks.length) {
      workspace.banks = [
        {
          id: 'bank_1',
          holder: workspace.brand.company || 'Example Studio A.Ş.',
          bank: 'Garanti BBVA',
          branch: 'Levent Ticari (0412)',
          iban: 'TR330006100519786457841326',
          currency: 'TRY',
          swift: 'TGBATRISXXX'
        }
      ];
    }
  } else {
    try {
      const savedLocal = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('awosign_workspace_v130');
      if (savedLocal) {
        const parsed = JSON.parse(savedLocal);
        if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length) {
          workspace = Object.assign(workspace, parsed);
        }
      }
    } catch (_e) {}
  }

  loadWorkspaceIntoForm();

  root.querySelectorAll('input,textarea,select').forEach(el => {
    if (['profileSelect', 'loadProject', 'logoFile', 'staffPhotoFile', 'csvStaffImport'].includes(el.id)) return;
    el.addEventListener('input', render);
  });
  root.querySelectorAll('select,input[type="checkbox"]').forEach(el => {
    if (el.id === 'profileSelect') return;
    el.addEventListener('change', render);
  });

  if ($('shortcodeTypeSelect')) {
    $('shortcodeTypeSelect').onchange = updateShortcodeDisplay;
  }

  if ($('profileSelect')) {
    $('profileSelect').onchange = e => {
      workspace.activeProfileId = e.target.value;
      loadWorkspaceIntoForm();
      render();
      setStatus(
        val('language') === 'en'
          ? 'Switched to profile: ' + val('person')
          : 'Aktif personel değiştirildi: ' + val('person')
      );
    };
  }

  if ($('addProfile')) {
    $('addProfile').onclick = () => {
      syncFormToWorkspace();
      const newId = 'prof_' + Date.now().toString(36);
      const count = workspace.profiles.length + 1;
      workspace.profiles.push({
        id: newId,
        person: val('language') === 'en' ? 'New Staff #' + count : 'Yeni Personel #' + count,
        job: val('language') === 'en' ? 'Team Member' : 'Uzman / Yetkili',
        department: 'Operasyon & Saha',
        staffNo: 'PER-2026-00' + count,
        blood: '0 Rh (+)',
        roleBadge: 'PERSONEL',
        photo: '',
        phone: val('phone') || '+90 555 000 0000',
        email:
          'personel' +
          count +
          '@' +
          ((val('website') || 'example.com').replace(/^https?:\/\/(www\.)?/i, '').split('/')[0] || 'example.com'),
        qrMode: 'url',
        qrUrl: '',
        social: {}
      });
      workspace.activeProfileId = newId;
      loadWorkspaceIntoForm();
      render();
      setStatus(val('language') === 'en' ? 'New staff profile added.' : 'Yeni personel profili oluşturuldu.');
    };
  }

  if ($('deleteProfile')) {
    $('deleteProfile').onclick = () => {
      if (workspace.profiles.length <= 1) return;
      workspace.profiles = workspace.profiles.filter(p => p.id !== workspace.activeProfileId);
      workspace.activeProfileId = workspace.profiles[0].id;
      loadWorkspaceIntoForm();
      render();
      setStatus(val('language') === 'en' ? 'Staff profile deleted.' : 'Personel profili silindi.');
    };
  }

  if ($('csvStaffImport')) {
    $('csvStaffImport').onchange = async e => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        const text = await f.text();
        const lines = text.split(/\r?\n/).filter(l => l.trim());
        let added = 0;
        lines.forEach((line, idx) => {
          const parts = line.split(/[;,]/).map(s => s.replace(/^"|"$/g, '').trim());
          if (idx === 0 && /ad|name|personel/i.test(parts[0] || '')) return;
          if (!parts[0]) return;
          workspace.profiles.push({
            id: 'prof_csv_' + Date.now().toString(36) + '_' + idx,
            person: parts[0] || 'Personel',
            job: parts[1] || 'Uzman',
            department: parts[2] || 'Genel Müdürlük',
            staffNo: parts[3] || 'PER-' + (100 + idx),
            blood: parts[4] || 'A Rh (+)',
            roleBadge: parts[5] || 'PERSONEL',
            phone: parts[6] || '',
            email: parts[7] || '',
            photo: '',
            qrMode: 'url',
            qrUrl: '',
            social: {}
          });
          added++;
        });
        if (added > 0) {
          workspace.activeProfileId = workspace.profiles[workspace.profiles.length - 1].id;
          loadWorkspaceIntoForm();
          render();
          setStatus(`CSV dosyasından ${added} personel profili ve yaka kartı içe aktarıldı.`);
        }
      } catch (_err) {
        setStatus('CSV dosyası okunamadı.');
      }
      e.target.value = '';
    };
  }

  if ($('staffPhotoFile')) {
    $('staffPhotoFile').onchange = e => {
      const f = e.target.files[0];
      if (!f) return;
      if (!['image/png', 'image/jpeg'].includes(f.type) || f.size > 3e6) {
        setStatus('Personel fotoğrafı için en çok 3 MB PNG/JPG seçin.');
        return;
      }
      const r = new FileReader();
      r.onload = () => {
        const cur = getActiveProfile();
        if (cur) cur.photo = r.result;
        render();
        setStatus('Personel vesikalık fotoğrafı güncellendi.');
      };
      r.readAsDataURL(f);
    };
  }

  if ($('clearStaffPhoto')) {
    $('clearStaffPhoto').onclick = () => {
      const cur = getActiveProfile();
      if (cur) cur.photo = '';
      if ($('staffPhotoFile')) $('staffPhotoFile').value = '';
      render();
      setStatus('Personel fotoğrafı kaldırıldı (Baş harf avatar aktif).');
    };
  }

  if ($('addBankAccount')) {
    $('addBankAccount').onclick = () => {
      if (!Array.isArray(workspace.banks)) workspace.banks = [];
      workspace.banks.push({
        id: 'bank_' + Date.now().toString(36),
        holder: val('company') || 'Example Studio A.Ş.',
        bank: 'Yeni Banka Hesabı',
        branch: 'Merkez Şube',
        iban: 'TR000000000000000000000000',
        currency: 'TRY',
        swift: ''
      });
      renderBankAccountsEditor();
      render();
      setStatus('Yeni banka / IBAN hesabı eklendi.');
    };
  }

  if ($('copyShortcode')) {
    $('copyShortcode').onclick = async () => {
      const code = $('shortcodeDisplay') ? $('shortcodeDisplay').value : '[awosign]';
      try {
        await navigator.clipboard.writeText(code);
        setStatus(val('language') === 'en' ? 'Shortcode copied: ' + code : 'Kısa kod kopyalandı: ' + code);
      } catch (_e) {
        if ($('shortcodeDisplay')) $('shortcodeDisplay').select();
        setStatus(code);
      }
    };
  }

  if ($('pickWpMediaLogo')) {
    $('pickWpMediaLogo').onclick = () => {
      if (typeof window.wp !== 'undefined' && window.wp && window.wp.media) {
        const frame = window.wp.media({
          title: val('language') === 'en' ? 'Select Company Logo' : 'Şirket Logosu Seçin',
          multiple: false,
          library: { type: 'image' }
        });
        frame.on('select', () => {
          const attachment = frame.state().get('selection').first().toJSON();
          if (attachment && attachment.url) {
            if ($('logoUrl')) $('logoUrl').value = attachment.url;
            render();
            setStatus(val('language') === 'en' ? 'Media library logo selected.' : 'Medya kütüphanesi logosu seçildi.');
          }
        });
        frame.open();
      } else {
        setStatus(
          val('language') === 'en'
            ? 'WP Media Library is available inside WordPress admin. Paste any image URL in the field.'
            : 'WP Medya Kütüphanesi WordPress yönetim panelinde aktif olur. Kutuya doğrudan görsel URL yapıştırabilirsiniz.'
        );
      }
    };
  }

  if ($('shareWhatsapp')) {
    $('shareWhatsapp').onclick = () => {
      const text = [
        '📇 *' + val('person') + '*',
        val('job') + (val('company') ? ' · ' + val('company') : ''),
        val('phone') ? '📞 ' + val('phone') : '',
        val('email') ? '✉️ ' + val('email') : '',
        val('website') ? '🌐 ' + val('website') : '',
        val('address') ? '📍 ' + val('address') : ''
      ]
        .filter(Boolean)
        .join('\n');
      window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
    };
  }

  if ($('saveWpDb')) {
    $('saveWpDb').onclick = async () => {
      syncFormToWorkspace();
      if (typeof window.awosignWpConfig === 'object' && window.awosignWpConfig && window.awosignWpConfig.ajaxUrl) {
        try {
          setStatus(val('language') === 'en' ? 'Saving to WordPress...' : 'WordPress veritabanına kaydediliyor...');
          const body = new URLSearchParams();
          body.set('action', 'awosign_save_workspace');
          body.set('nonce', window.awosignWpConfig.nonce || '');
          body.set('workspace', JSON.stringify(workspace));
          const res = await fetch(window.awosignWpConfig.ajaxUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
            body: body.toString()
          });
          const json = await res.json();
          if (json && json.success) {
            setStatus(
              val('language') === 'en'
                ? 'Saved to WordPress database (' + workspace.profiles.length + ' profiles, ' + workspace.banks.length + ' banks).'
                : 'WordPress veritabanına kaydedildi (' + workspace.profiles.length + ' personel, ' + workspace.banks.length + ' banka).'
            );
          } else {
            throw new Error((json && json.data && json.data.message) || 'Save error');
          }
        } catch (err) {
          setStatus(
            val('language') === 'en'
              ? 'WordPress save failed: ' + err.message
              : 'WordPress kaydı başarısız: ' + err.message
          );
        }
      } else {
        setStatus(
          val('language') === 'en'
            ? 'Saved in browser storage (Preview mode). In WordPress this saves to wp_options.'
            : 'Tarayıcı belleğine kaydedildi (Önizleme modu). WordPress içinde wp_options veritabanına kaydedilir.'
        );
      }
    };
  }

  if ($('useSiteLogo')) {
    $('useSiteLogo').onclick = async () => {
      const wpLogo =
        typeof window.awosignWpConfig === 'object' &&
        window.awosignWpConfig &&
        window.awosignWpConfig.siteLogoUrl
          ? window.awosignWpConfig.siteLogoUrl
          : '';
      if (wpLogo) {
        if ($('logoUrl') && !$('logoUrl').value) $('logoUrl').value = wpLogo;
        try {
          const img = await loadImage(wpLogo);
          const c = document.createElement('canvas');
          c.width = img.naturalWidth || img.width || 300;
          c.height = img.naturalHeight || img.height || 120;
          c.getContext('2d').drawImage(img, 0, 0);
          logo = c.toDataURL('image/png');
        } catch (_e) {
          logo = wpLogo;
        }
        render();
        setStatus(val('language') === 'en' ? 'WordPress site logo loaded.' : 'WordPress site logosu yüklendi.');
        return;
      }
      const comp = val('company') || 'AWO';
      const initials = getInitials(comp);
      const c = document.createElement('canvas');
      c.width = 360;
      c.height = 140;
      const ctx = c.getContext('2d');
      ctx.fillStyle = val('accent') || '#e7b52e';
      ctx.beginPath();
      ctx.roundRect(10, 15, 110, 110, 22);
      ctx.fill();
      ctx.fillStyle = val('brand') || '#172e49';
      ctx.font = 'bold 50px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(initials, 65, 72);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 34px Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(comp.slice(0, 14), 138, 72);
      logo = c.toDataURL('image/png');
      render();
      setStatus(
        val('language') === 'en'
          ? 'Generated company emblem logo.'
          : 'Kurumsal amblem logosu otomatik oluşturuldu.'
      );
    };
  }

  $('logoFile').addEventListener('change', e => {
    const f = e.target.files[0];
    if (!f) return;
    if (!['image/png', 'image/jpeg'].includes(f.type) || f.size > 3e6) {
      setStatus(val('language') === 'en' ? 'Choose PNG/JPG up to 3 MB.' : 'En çok 3 MB PNG veya JPG seçin.');
      return;
    }
    const r = new FileReader();
    r.onload = () => {
      logo = r.result;
      render();
      setStatus(val('language') === 'en' ? 'Logo updated.' : 'Logo güncellendi.');
    };
    r.readAsDataURL(f);
  });

  root.querySelectorAll('[data-tab]').forEach(b => {
    b.onclick = () => {
      active = b.dataset.tab;
      root.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('active', x === b));
      ['Signature', 'Digital', 'Print', 'Badge', 'Billing'].forEach(t => {
        if ($('view' + t)) $('view' + t).classList.toggle('hidden', t !== active);
      });
    };
  });

  $('language').onchange = () => {
    applyLanguageText();
    rebuildProfileSelect();
    renderBankAccountsEditor();
    render();
  };

  $('theme').onchange = () => {
    applyTheme();
    syncFormToWorkspace();
  };
  $('vcf').onclick = vcf;
  $('vcf2').onclick = vcf;
  $('print').onclick = printBusinessCards;

  if ($('printBadgesBtn')) $('printBadgesBtn').onclick = printStaffBadges;
  if ($('downloadBadge600Png')) $('downloadBadge600Png').onclick = () => exportBadgeCanvasPng(true);
  if ($('downloadBadge300Png')) $('downloadBadge300Png').onclick = () => exportBadgeCanvasPng(false);

  if ($('printBillingA4Btn')) $('printBillingA4Btn').onclick = printBillingCardsA4;
  if ($('copyAllBillingTextBtn')) {
    $('copyAllBillingTextBtn').onclick = async () => {
      try {
        await navigator.clipboard.writeText(buildAllBillingPlainText());
        setStatus('Tüm fatura künyesi ve banka IBAN bilgileri panoya kopyalandı.');
      } catch (_e) {}
    };
  }
  if ($('shareBillingWhatsappBtn')) {
    $('shareBillingWhatsappBtn').onclick = () => {
      window.open('https://wa.me/?text=' + encodeURIComponent(buildAllBillingPlainText()), '_blank', 'noopener,noreferrer');
    };
  }

  if ($('downloadPrintPng')) {
    $('downloadPrintPng').onclick = async () => {
      const fBlob = await renderPrintFaceToPngBlob('front', true);
      const bBlob = await renderPrintFaceToPngBlob('back', true);
      if (fBlob) download('awosign-on-yuz-600dpi-kroslu.png', fBlob, 'image/png');
      if (bBlob) download('awosign-arka-yuz-600dpi-kroslu.png', bBlob, 'image/png');
      setStatus(
        val('language') === 'en'
          ? 'Exported 600 DPI Front & Back PNGs with 3 mm bleed & crop marks.'
          : 'Ön ve arka yüz 600 DPI matbaa PNG kalıpları (3 mm taşma + kroslu) indirildi.'
      );
    };
  }

  if ($('downloadStandardPng')) {
    $('downloadStandardPng').onclick = async () => {
      const fBlob = await renderPrintFaceToPngBlob('front', false);
      const bBlob = await renderPrintFaceToPngBlob('back', false);
      if (fBlob) download('awosign-on-yuz-300ppi.png', fBlob, 'image/png');
      if (bBlob) download('awosign-arka-yuz-300ppi.png', bBlob, 'image/png');
      setStatus(
        val('language') === 'en'
          ? 'Exported 300 PPI Front & Back PNG cards.'
          : 'Ön ve arka yüz 300 PPI PNG kartvizitler indirildi.'
      );
    };
  }

  if ($('downloadDigitalPng')) {
    $('downloadDigitalPng').onclick = async () => {
      const bBlob = await renderPrintFaceToPngBlob('back', false);
      if (bBlob) download('awosign-dijital-kart.png', bBlob, 'image/png');
      setStatus(
        val('language') === 'en'
          ? 'Digital business card PNG downloaded.'
          : 'Dijital kartvizit PNG olarak indirildi.'
      );
    };
  }

  $('downloadSig').onclick = () => {
    download(
      'awosign-signature.html',
      '<!doctype html><html><head><meta charset="utf-8"><title>AwoSign signature</title></head><body>' +
        signatureHtml() +
        '</body></html>',
      'text/html;charset=utf-8'
    );
    setStatus(val('language') === 'en' ? 'Signature HTML downloaded.' : 'İmza HTML dosyası indirildi.');
  };

  $('copySig').onclick = async () => {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([signatureHtml()], { type: 'text/html' }),
          'text/plain': new Blob([$('sig').innerText], { type: 'text/plain' })
        })
      ]);
      setStatus(val('language') === 'en' ? 'Signature copied to clipboard.' : 'E-posta imzası panoya kopyalandı.');
    } catch {
      setStatus(
        val('language') === 'en'
          ? 'Clipboard blocked. Use Download HTML.'
          : 'Kopyalama engellendi. HTML indir seçeneğini kullanın.'
      );
    }
  };

  $('saveProject').onclick = () => {
    syncFormToWorkspace();
    download('awosign-workspace.json', JSON.stringify(workspace, null, 2), 'application/json');
    setStatus(val('language') === 'en' ? 'Workspace JSON downloaded.' : 'Tüm çalışma alanı JSON olarak indirildi.');
  };

  $('loadProject').onchange = async e => {
    try {
      const f = e.target.files[0];
      if (!f || f.size > 5000000) throw Error('Invalid file');
      const data = JSON.parse(await f.text());
      if (Array.isArray(data.profiles) && data.profiles.length) {
        workspace = Object.assign(workspace, data);
        workspace.version = 4;
      } else {
        throw Error('Invalid format');
      }
      loadWorkspaceIntoForm();
      render();
      setStatus(val('language') === 'en' ? 'Workspace loaded.' : 'Çalışma alanı yüklendi.');
    } catch {
      setStatus(val('language') === 'en' ? 'Invalid AwoSign JSON file.' : 'Geçersiz AwoSign proje dosyası.');
    }
    e.target.value = '';
  };

  root.querySelectorAll('input,select,textarea').forEach(el => {
    const label = el.previousElementSibling;
    if (label && label.tagName === 'LABEL' && el.id) label.htmlFor = el.id;
  });

  render();
})();
