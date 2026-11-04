/* AwoSign Free 1.3.0 — GPL-2.0-or-later */
(function () {
  "use strict";

  const root = document.getElementById('awosign-root');
  if (!root) return;

  const $ = id => root.querySelector('[id="' + id + '"]');
  const brandFields = ['company', 'brand', 'accent', 'website', 'address', 'logoUrl', 'sigTemplate', 'language', 'theme'];
  const staffFields = ['person', 'job', 'phone', 'email', 'qrMode', 'qrUrl'];
  const STORAGE_KEY = 'awosign_workspace_v130';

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
    version: 3,
    activeProfileId: 'prof_1',
    brand: {
      company: 'Example Studio',
      brand: '#172e49',
      accent: '#e7b52e',
      website: 'https://example.com',
      address: '123 Example Street, Istanbul, TR',
      logo: '',
      logoUrl: '',
      sigTemplate: 'classic',
      language: 'tr',
      theme: 'auto'
    },
    profiles: [
      {
        id: 'prof_1',
        person: 'Alex Morgan',
        job: 'Creative Director',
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

  function syncFormToWorkspace() {
    brandFields.forEach(k => {
      if ($(k)) workspace.brand[k] = val(k);
    });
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

  function loadWorkspaceIntoForm() {
    if (workspace.brand) {
      brandFields.forEach(k => {
        if ($(k) && typeof workspace.brand[k] === 'string') {
          $(k).value = workspace.brand[k];
        }
      });
      logo = workspace.brand.logo || '';
    }
    const current = getActiveProfile();
    if (current) {
      staffFields.forEach(k => {
        if ($(k)) $(k).value = current[k] || (k === 'qrMode' ? 'url' : '');
      });
      platforms.forEach(p => {
        const s = current.social && current.social[p[0]];
        if ($('check_' + p[0])) $('check_' + p[0]).checked = !!(s && s.enabled);
        if ($('soc_' + p[0])) $('soc_' + p[0]).value = s && typeof s.value === 'string' ? s.value : '';
      });
    }
    rebuildProfileSelect();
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
    const sc = $('shortcodeDisplay');
    if (sc) {
      sc.value = '[awosign id="' + workspace.activeProfileId + '"]';
    }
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
    const sc = $('shortcodeDisplay');
    if (sc) {
      sc.value = '[awosign id="' + workspace.activeProfileId + '"]';
    }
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

  /**
   * Build Table-based Email Signature HTML for Selected Template (classic | compact | banner)
   */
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

    // Ensure QR cache is up-to-date before signatureHtml() uses lastQrDataUrl
    const qrMarkupNow = qrHtml();

    $('sig').innerHTML = signatureHtml();

    $('front').innerHTML =
      logoHtml('max-width:55%;max-height:85px;object-fit:contain', false) +
      '<strong>' +
      company +
      '</strong><small>' +
      web +
      '</small>';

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

    $('front').classList.toggle('show-crop-guide', showCrop);
    $('back').classList.toggle('show-crop-guide', showCrop);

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

  /**
   * High-DPI Canvas Renderer for Front & Back Print Cards (300 PPI or 600 DPI with 3mm Bleed & Crop Marks)
   */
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
      ctx.fillRect(
        originX - bleedPx,
        originY - bleedPx,
        trimW + bleedPx * 2,
        trimH + bleedPx * 2
      );
      ctx.fillStyle = accent;
      ctx.fillRect(
        originX - bleedPx,
        originY - bleedPx,
        trimW + bleedPx * 2,
        Math.round(18 * scale) + bleedPx
      );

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
          ctx.drawImage(
            img,
            originX + (trimW - drawW) / 2,
            originY + Math.round(135 * scale),
            drawW,
            drawH
          );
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
      ctx.fillRect(
        originX - bleedPx,
        originY - bleedPx,
        trimW + bleedPx * 2,
        trimH + bleedPx * 2
      );
      ctx.fillStyle = accent;
      ctx.fillRect(
        originX - bleedPx,
        originY - bleedPx,
        Math.round(22 * scale) + bleedPx,
        trimH + bleedPx * 2
      );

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
          ctx.drawImage(
            qImg,
            originX + trimW - Math.round(55 * scale) - qSize,
            originY + (trimH - qSize) / 2,
            qSize,
            qSize
          );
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

  function printBusinessCards() {
    let host = document.getElementById('as-print-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'as-print-host';
      document.body.appendChild(host);
    }
    host.style.setProperty('--brand', val('brand') || '#172e49');
    host.style.setProperty('--accent', val('accent') || '#e7b52e');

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
    workspace = window.awosignWpConfig.workspace;
  } else {
    try {
      const savedLocal = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('awosign_workspace_v120');
      if (savedLocal) {
        const parsed = JSON.parse(savedLocal);
        if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length) {
          workspace = parsed;
        }
      }
    } catch (_e) {}
  }

  loadWorkspaceIntoForm();

  root.querySelectorAll('input,textarea,select').forEach(el => {
    if (el.id === 'profileSelect' || el.id === 'loadProject' || el.id === 'logoFile') return;
    el.addEventListener('input', render);
  });
  root.querySelectorAll('select,input[type="checkbox"]').forEach(el => {
    if (el.id === 'profileSelect') return;
    el.addEventListener('change', render);
  });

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
                ? 'Saved to WordPress database (' + workspace.profiles.length + ' profiles).'
                : 'WordPress veritabanına kaydedildi (' + workspace.profiles.length + ' personel profili).'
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
      const initials =
        comp
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map(w => w[0].toUpperCase())
          .join('') || 'AW';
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
      ['Signature', 'Digital', 'Print'].forEach(t => $('view' + t).classList.toggle('hidden', t !== active));
    };
  });

  $('language').onchange = () => {
    applyLanguageText();
    rebuildProfileSelect();
    render();
  };

  $('theme').onchange = () => {
    applyTheme();
    syncFormToWorkspace();
  };
  $('vcf').onclick = vcf;
  $('vcf2').onclick = vcf;
  $('print').onclick = printBusinessCards;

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
    setStatus(val('language') === 'en' ? 'Workspace JSON downloaded.' : 'Tüm profiller JSON olarak indirildi.');
  };

  $('loadProject').onchange = async e => {
    try {
      const f = e.target.files[0];
      if (!f || f.size > 5000000) throw Error('Invalid file');
      const data = JSON.parse(await f.text());
      if ((data.version === 2 || data.version === 3) && Array.isArray(data.profiles) && data.profiles.length) {
        workspace = data;
        workspace.version = 3;
      } else if (data.version === 1 && data.fields) {
        workspace = {
          version: 3,
          activeProfileId: 'prof_1',
          brand: {
            company: data.fields.company || 'Example Studio',
            brand: data.fields.brand || '#172e49',
            accent: data.fields.accent || '#e7b52e',
            website: data.fields.website || '',
            address: data.fields.address || '',
            logo: typeof data.logo === 'string' ? data.logo : '',
            logoUrl: '',
            sigTemplate: 'classic',
            language: data.fields.language || 'tr',
            theme: data.fields.theme || 'auto'
          },
          profiles: [
            {
              id: 'prof_1',
              person: data.fields.person || '',
              job: data.fields.job || '',
              phone: data.fields.phone || '',
              email: data.fields.email || '',
              qrMode: data.fields.qrMode || 'url',
              qrUrl: data.fields.qrUrl || '',
              social: data.social || {}
            }
          ]
        };
      } else {
        throw Error('Invalid format');
      }
      loadWorkspaceIntoForm();
      render();
      setStatus(val('language') === 'en' ? 'Workspace loaded.' : 'Proje ve personel profilleri yüklendi.');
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
