/* AwoSign Free 1.0.1 — GPL-2.0-or-later */
(function () {
  "use strict";

  const root = document.getElementById('awosign-root');
  if (!root) return;
  const $ = id => root.querySelector('[id="' + id + '"]'),
    fields = ['company', 'person', 'job', 'phone', 'email', 'website', 'address', 'qrUrl'];
  let logo = '';
  const platforms = [['LinkedIn', 'in', 'https://www.linkedin.com/in/'], ['Instagram', '◎', 'https://www.instagram.com/'], ['Facebook', 'f', 'https://www.facebook.com/'], ['X', 'X', 'https://x.com/'], ['YouTube', '▶', 'https://www.youtube.com/@'], ['WhatsApp', '☎', 'https://wa.me/'], ['TikTok', '♪', 'https://www.tiktok.com/@'], ['Pinterest', 'P', 'https://www.pinterest.com/'], ['GitHub', 'GH', 'https://github.com/'], ['Telegram', '✈', 'https://t.me/']];
  let active = 'Signature';
  // Escape contact text before inserting it into preview or exported HTML.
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
    return $(k).value.trim();
  }
  // Only HTTP(S) links are accepted for profiles and QR destinations.
  function validUrl(s) {
    try {
      let u = new URL(s);
      return ['https:', 'http:'].includes(u.protocol) ? u.href : '';
    } catch {
      return '';
    }
  }
  function profile(p) {
    let s = $('soc_' + p[0]).value.trim();
    if (!s) return '';
    if (/^https?:\/\//i.test(s)) return validUrl(s);
    if (p[0] === 'WhatsApp') s = s.replace(/\D/g, '');
    return validUrl(p[2] + encodeURIComponent(s.replace(/^@/, '')));
  }
  function socialHtml() {
    return platforms.filter(p => $('check_' + p[0]).checked && profile(p)).map(p => '<a href="' + esc(profile(p)) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none"><span>' + esc(p[1]) + '</span></a>').join('');
  }
  function logoHtml(style) {
    return logo ? '<img src="' + logo + '" alt="Company logo" style="' + style + '">' : '<div style="font-size:24px;font-weight:bold">' + esc(val('company')) + '</div>';
  }
  let qrKey = '',
    qrMarkup = '';
  // Generate and cache QR images locally using the bundled MIT library.
  function qrHtml() {
    const url = validUrl(val('qrUrl')) || validUrl(val('website'));
    if (url === qrKey && qrMarkup) return qrMarkup;
    qrKey = url;
    try {
      if (!url) throw new Error('URL required');
      const code = qrcode(0, 'M');
      code.addData(url, 'Byte');
      code.make();
      qrMarkup = '<img class="qr" src="' + code.createDataURL(5, 8) + '" alt="QR code">';
    } catch (e) {
      qrMarkup = '<span class="qr" style="color:#333;font-size:11px">' + (val('language') === 'en' ? 'QR unavailable: check URL' : 'QR oluşturulamadı: adresi kontrol edin') + '</span>';
    }
    return qrMarkup;
  }
  // Update the signature, both print faces, and digital contact preview.
  function render() {
    root.style.setProperty('--brand', $('brand').value);
    root.style.setProperty('--accent', $('accent').value);
    let name = esc(val('person')),
      company = esc(val('company')),
      job = esc(val('job')),
      phone = esc(val('phone')),
      email = esc(val('email')),
      web = esc(val('website')),
      address = esc(val('address'));
    let icons = socialHtml();
    $('sig').innerHTML = '<div class="sigrow"><div class="siglogo">' + logoHtml('max-width:100%;max-height:100px;object-fit:contain') + '</div><div class="siginfo"><strong>' + name + '</strong><br>' + job + '<br>' + company + '<br>' + phone + '<br>' + email + '<br>' + web + '<div class="socialicons">' + icons + '</div></div></div><div class="sigaddress">' + address + '</div>';
    $('front').innerHTML = logoHtml('max-width:55%;max-height:95px;object-fit:contain') + '<strong>' + company + '</strong><small>' + web + '</small>';
    $('back').innerHTML = '<div class="details"><strong>' + name + '</strong><br>' + job + '<br>' + company + '<br>' + phone + '<br>' + email + '<br>' + web + '<br>' + address + '<div class="socialicons">' + icons + '</div></div>' + qrHtml();
    $('digital').innerHTML = '<div class="details">' + logoHtml('max-width:100px;max-height:70px;object-fit:contain') + '<br><strong>' + name + '</strong><br>' + job + '<br>' + company + '<br>' + phone + '<br>' + email + '<br>' + web + '<div class="socialicons">' + icons + '</div></div>' + qrHtml();
  }
  function download(name, content, type) {
    let b = new Blob([content], {
      type
    });
    let a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  // Export vCard 3.0 with escaped field separators and line breaks.
  function vcf() {
    const clean = v => String(v).replace(/\\/g, '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/[,;]/g, c => '\\' + c);
    download('awosign-contact.vcf', ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + clean(val('person')), 'ORG:' + clean(val('company')), 'TITLE:' + clean(val('job')), 'TEL;TYPE=WORK,VOICE:' + clean(val('phone')), 'EMAIL:' + clean(val('email')), 'URL:' + clean(validUrl(val('website'))), 'ADR;TYPE=WORK:;;' + clean(val('address')) + ';;;;', 'END:VCARD'].join('\r\n'), 'text/vcard;charset=utf-8');
  }
  platforms.forEach((p, i) => {
    $('socials').insertAdjacentHTML('beforeend', '<label><input type="checkbox" id="check_' + p[0] + '" ' + (i < 3 ? 'checked' : '') + '>' + p[0] + '</label>');
    $('socialInputs').insertAdjacentHTML('beforeend', '<label>' + p[0] + ' — ' + p[2] + '</label><input id="soc_' + p[0] + '" placeholder="username / URL" value="' + (i < 3 ? 'example' : '') + '">');
  });
  root.querySelectorAll('input,textarea,select').forEach(el => el.addEventListener('input', render));
  $('logoFile').addEventListener('change', e => {
    let f = e.target.files[0];
    if (!f) return;
    if (!['image/png', 'image/jpeg'].includes(f.type) || f.size > 3e6) {
      alert('PNG veya JPG · en fazla 3 MB');
      return;
    }
    let r = new FileReader();
    r.onload = () => {
      logo = r.result;
      render();
    };
    r.readAsDataURL(f);
  });
  root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
    active = b.dataset.tab;
    root.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('active', x === b));
    ['Signature', 'Digital', 'Print'].forEach(t => $('view' + t).classList.toggle('hidden', t !== active));
  });
  $('language').onchange = () => {
    let l = val('language');
    root.lang = l;
    root.querySelectorAll('[data-tr]').forEach(x => x.textContent = x.dataset[l]);
    render();
  };
  $('theme').onchange = () => root.classList.toggle('light', val('theme') === 'light');
  $('vcf').onclick = vcf;
  $('vcf2').onclick = vcf;
  $('print').onclick = () => {
    const w = window.open('', '_blank');
    if (!w) {
      alert('Please allow popups for printing.');
      return;
    }
    w.opener = null;
    w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>AwoSign Print</title><style>@page{size:91mm 61mm;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif}.card{width:91mm;height:61mm;padding:9mm;overflow:hidden;break-after:page;print-color-adjust:exact;-webkit-print-color-adjust:exact}.front{background:' + val('brand') + ';color:white;display:flex;flex-direction:column;align-items:center;justify-content:center;border-top:3mm solid ' + val('accent') + '}.back{background:white;color:#15263c;display:flex;align-items:center;justify-content:space-between;border-left:3mm solid ' + val('accent') + ';break-after:auto}.details{font-size:9pt;line-height:1.4;overflow-wrap:anywhere}.qr{width:22mm;height:22mm}.socialicons{display:flex;gap:3px}.socialicons span{font-size:8pt}small{font-size:8pt}strong{font-size:14pt}</style></head><body>' + document.getElementById('front').outerHTML + document.getElementById('back').outerHTML + '</body></html>');
    w.document.close();
    const imgs = Array.from(w.document.images);
    Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(resolve => {
      img.onload = resolve;
      img.onerror = resolve;
    }))).then(() => {
      w.focus();
      w.print();
    });
  };
  function signatureHtml() {
    const brand = val('brand'),
      accent = val('accent');
    return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:100%;font-family:Arial,Helvetica,sans-serif;color:#15263c;background:#fff"><tr><td style="width:170px;padding:18px;vertical-align:middle">' + logoHtml('max-width:150px;max-height:100px;width:auto;height:auto') + '</td><td style="padding:18px;border-left:2px solid ' + accent + ';font-size:12px;line-height:1.6"><strong style="font-size:19px">' + esc(val('person')) + '</strong><br>' + esc(val('job')) + '<br>' + esc(val('company')) + '<br>' + esc(val('phone')) + '<br>' + esc(val('email')) + '<br>' + esc(val('website')) + '<div style="margin-top:8px">' + socialHtml().replace(/<span>/g, '<span style="display:inline-block;margin:2px;padding:4px;background:' + brand + ';color:white;font-size:11px">') + '</div></td></tr><tr><td colspan="2" style="padding:12px 18px;border-top:1px solid #ddd;font-size:11px">' + esc(val('address')) + '</td></tr></table>';
  }
  $('downloadSig').onclick = () => download('awosign-signature.html', '<!doctype html><html><head><meta charset="utf-8"><title>AwoSign signature</title></head><body>' + signatureHtml() + '</body></html>', 'text/html;charset=utf-8');
  $('copySig').onclick = async () => {
    try {
      await navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([signatureHtml()], {
          type: 'text/html'
        }),
        'text/plain': new Blob([$('sig').innerText], {
          type: 'text/plain'
        })
      })]);
      alert(val('language') === 'en' ? 'Copied' : 'Kopyalandı');
    } catch {
      alert(val('language') === 'en' ? 'Clipboard blocked. Use Download HTML.' : 'Kopyalama engellendi. HTML indir seçeneğini kullanın.');
    }
  };
  $('saveProject').onclick = () => {
    const data = {
      version: 1,
      logo,
      fields: {},
      social: {}
    };
    [...fields, 'brand', 'accent', 'language', 'theme'].forEach(k => data.fields[k] = val(k));
    platforms.forEach(p => data.social[p[0]] = {
      enabled: $('check_' + p[0]).checked,
      value: $('soc_' + p[0]).value
    });
    download('awosign-project.json', JSON.stringify(data, null, 2), 'application/json');
  };
  // Validate imported project fields; accept PNG/JPEG data URLs only.
  $('loadProject').onchange = async e => {
    try {
      const f = e.target.files[0];
      if (!f || f.size > 5000000) throw Error('Invalid file');
      const data = JSON.parse(await f.text());
      if (data.version !== 1 || !data.fields) throw Error('Invalid format');
      [...fields, 'brand', 'accent', 'language', 'theme'].forEach(k => {
        if (typeof data.fields[k] === 'string') {
          if (['brand', 'accent'].includes(k) && !/^#[0-9a-f]{6}$/i.test(data.fields[k])) return;
          $(k).value = data.fields[k].slice(0, 5000);
        }
      });
      logo = typeof data.logo === 'string' && /^data:image\/(png|jpeg);base64,[a-z0-9+/=]+$/i.test(data.logo) ? data.logo : '';
      platforms.forEach(p => {
        const v = data.social && data.social[p[0]];
        if (v) {
          $('check_' + p[0]).checked = v.enabled === true;
          $('soc_' + p[0]).value = typeof v.value === 'string' ? v.value.slice(0, 2000) : '';
        }
      });
      $('language').onchange();
      $('theme').onchange();
      render();
    } catch {
      alert('Invalid AwoSign JSON / Geçersiz proje dosyası');
    }
    e.target.value = '';
  };
  // Associate existing visible labels with their fields.
  root.querySelectorAll('input,select,textarea').forEach(el => {
    const label = el.previousElementSibling;
    if (label && label.tagName === 'LABEL' && el.id) label.htmlFor = el.id;
  });
  render();
})();
