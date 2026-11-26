/* AwoSign 2.2.0 Global — 10-Language (TR, EN, ZH, AR RTL, DE, RU, ES, FR, JA, KO) & Bilingual Corporate Identity Studio (GPL-2.0-or-later) */
(function () {
  "use strict";

  // Enable UTF-8 multibyte support in qrcode.js for Chinese, Arabic, Turkish, Cyrillic, Japanese, Korean
  if (typeof qrcode === 'function' && qrcode.stringToBytesFuncs && qrcode.stringToBytesFuncs['UTF-8']) {
    qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
  }

  const root = document.getElementById('awosign-root');
  if (!root) return;

  const $ = id => root.querySelector('[id="' + id + '"]');
  const brandFields = [
    'company', 'companyAlt', 'brand', 'accent', 'website', 'address', 'logoUrl', 'sigTemplate', 'uiLanguage', 'language', 'theme',
    'emergency', 'badgeRules', 'taxOffice', 'taxId', 'mersis', 'kep', 'billingPhone', 'billingEmail'
  ];
  const staffFields = [
    'person', 'personAlt', 'job', 'jobAlt', 'department', 'staffNo', 'blood', 'roleBadge', 'photoUrl', 'phone', 'email', 'qrMode', 'qrUrl'
  ];
  const STORAGE_KEY = 'awosign_workspace_v200';
  const CJK_ARABIC_FONT = '"Segoe UI", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", "Hiragino Sans", "Malgun Gothic", "Tahoma", Arial, sans-serif';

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

  // 10-Language Card, Badge & Invoice Labels
  const I18N_LABELS = {
    tr: {
      dir: 'ltr',
      profiles: 'Profil',
      banks: 'Banka',
      badgeBackTitle: 'KURUMSAL KİMLİK & GİRİŞ KARTI',
      tel: 'Tel',
      blood: 'Kan Grubu',
      emergency: 'Acil / İSG',
      invoiceCardTitle: 'FATURA KÜNYE KARTI (85 × 55 mm)',
      officialInvoiceInfo: 'RESMİ FATURA BİLGİLERİ',
      taxOffice: 'Vergi Dairesi',
      taxId: 'Vergi No / VKN',
      mersis: 'MERSİS No',
      kep: 'KEP / E-Fatura',
      address: 'Fatura Adresi',
      accounting: 'Muhasebe',
      copyTaxId: 'Vergi No Kopyala',
      accountHolder: 'Hesap Sahibi',
      copyIban: 'IBAN Kopyala',
      copied: 'Panoya kopyalandı: ',
      qrError: 'QR oluşturulamadı: adresi kontrol edin'
    },
    en: {
      dir: 'ltr',
      profiles: 'Profiles',
      banks: 'Banks',
      badgeBackTitle: 'CORPORATE ID & ACCESS PASS',
      tel: 'Phone',
      blood: 'Blood Type',
      emergency: 'Emergency / HSE',
      invoiceCardTitle: 'INVOICE DETAILS CARD (85 × 55 mm)',
      officialInvoiceInfo: 'OFFICIAL INVOICE INFORMATION',
      taxOffice: 'Tax Office',
      taxId: 'Tax ID / VAT',
      mersis: 'Trade Reg. No',
      kep: 'E-Invoice / KEP',
      address: 'Billing Address',
      accounting: 'Accounting',
      copyTaxId: 'Copy Tax ID',
      accountHolder: 'Account Holder',
      copyIban: 'Copy IBAN',
      copied: 'Copied to clipboard: ',
      qrError: 'QR unavailable: check URL'
    },
    zh: {
      dir: 'ltr',
      profiles: '名片档案',
      banks: '银行账户',
      badgeBackTitle: '企业员工证件与门禁卡',
      tel: '电话',
      blood: '血型',
      emergency: '紧急联系 / 安全',
      invoiceCardTitle: '企业开票信息卡 (85 × 55 mm)',
      officialInvoiceInfo: '官方税务与开票资料',
      taxOffice: '主管税务局',
      taxId: '统一社会信用代码/税号',
      mersis: '工商注册号',
      kep: '电子发票邮箱',
      address: '注册与开票地址',
      accounting: '财务部联系',
      copyTaxId: '复制税号',
      accountHolder: '开户名称 (公司全称)',
      copyIban: '复制账号 / IBAN',
      copied: '已复制到剪贴板：',
      qrError: '无法生成二维码：请检查网址'
    },
    ar: {
      dir: 'rtl',
      profiles: 'ملفات',
      banks: 'بنوك',
      badgeBackTitle: 'بطاقة الهوية المؤسسية والدخول',
      tel: 'هاتف',
      blood: 'فصيلة الدم',
      emergency: 'الطوارئ والسلامة',
      invoiceCardTitle: 'بطاقة الفوترة الرسمية (85 × 55 مم)',
      officialInvoiceInfo: 'البيانات الضريبية والفوترة الرسمية',
      taxOffice: 'مكتب الضرائب',
      taxId: 'الرقم الضريبي (VAT)',
      mersis: 'السجل التجاري',
      kep: 'الفاتورة الإلكترونية',
      address: 'عنوان الفوترة',
      accounting: 'المحاسبة',
      copyTaxId: 'نسخ الرقم الضريبي',
      accountHolder: 'اسم صاحب الحساب',
      copyIban: 'نسخ الآيبان IBAN',
      copied: 'تم النسخ إلى الحافظة: ',
      qrError: 'تعذر إنشاء رمز QR'
    },
    de: {
      dir: 'ltr',
      profiles: 'Profile',
      banks: 'Banken',
      badgeBackTitle: 'FIRMENAUSWEIS & ZUTRITTSKARTE',
      tel: 'Tel.',
      blood: 'Blutgruppe',
      emergency: 'Notfall / HSE',
      invoiceCardTitle: 'RECHNUNGSDATEN-KARTE (85 × 55 mm)',
      officialInvoiceInfo: 'OFFIZIELLE RECHNUNGSANGABEN',
      taxOffice: 'Finanzamt',
      taxId: 'USt-IdNr. / Steuernr.',
      mersis: 'Handelsregister',
      kep: 'E-Rechnung',
      address: 'Rechnungsadresse',
      accounting: 'Buchhaltung',
      copyTaxId: 'Steuernr. kopieren',
      accountHolder: 'Kontoinhaber',
      copyIban: 'IBAN kopieren',
      copied: 'In Zwischenablage kopiert: ',
      qrError: 'QR-Fehler: URL prüfen'
    },
    ru: {
      dir: 'ltr',
      profiles: 'Профили',
      banks: 'Банки',
      badgeBackTitle: 'КОРПОРАТИВНЫЙ ПРОПУСК И УДОСТОВЕРЕНИЕ',
      tel: 'Тел.',
      blood: 'Группа крови',
      emergency: 'Экстренная связь',
      invoiceCardTitle: 'КАРТОЧКА РЕКВИЗИТОВ (85 × 55 мм)',
      officialInvoiceInfo: 'ОФИЦИАЛЬНЫЕ ПЛАТЕЖНЫЕ РЕКВИЗИТЫ',
      taxOffice: 'Налоговый орган',
      taxId: 'ИНН / КПП',
      mersis: 'ОГРН',
      kep: 'ЭДО / E-mail',
      address: 'Юридический адрес',
      accounting: 'Бухгалтерия',
      copyTaxId: 'Копировать ИНН',
      accountHolder: 'Получатель счета',
      copyIban: 'Копировать IBAN/Счет',
      copied: 'Скопировано: ',
      qrError: 'Ошибка QR: проверьте URL'
    },
    es: {
      dir: 'ltr',
      profiles: 'Perfiles',
      banks: 'Bancos',
      badgeBackTitle: 'CREDENCIAL CORPORATIVA Y ACCESO',
      tel: 'Tel.',
      blood: 'Grupo Sanguíneo',
      emergency: 'Emergencias',
      invoiceCardTitle: 'TARJETA DE FACTURACIÓN (85 × 55 mm)',
      officialInvoiceInfo: 'DATOS FISCALES OFICIALES',
      taxOffice: 'Agencia Tributaria',
      taxId: 'NIF / CIF',
      mersis: 'Reg. Mercantil',
      kep: 'Factura Electrónica',
      address: 'Dirección Fiscal',
      accounting: 'Contabilidad',
      copyTaxId: 'Copiar NIF/CIF',
      accountHolder: 'Titular de la Cuenta',
      copyIban: 'Copiar IBAN',
      copied: 'Copiado al portapapeles: ',
      qrError: 'Error QR'
    },
    fr: {
      dir: 'ltr',
      profiles: 'Profils',
      banks: 'Banques',
      badgeBackTitle: "BADGE D'IDENTITÉ & ACCÈS ENTREPRISE",
      tel: 'Tél.',
      blood: 'Groupe Sanguin',
      emergency: 'Urgence / HSE',
      invoiceCardTitle: 'CARTE DE FACTURATION (85 × 55 mm)',
      officialInvoiceInfo: 'INFORMATIONS FISCALES OFFICIELLES',
      taxOffice: 'Centre des Impôts',
      taxId: 'N° TVA / SIRET',
      mersis: 'RCS',
      kep: 'Facture Électronique',
      address: 'Adresse de Facturation',
      accounting: 'Comptabilité',
      copyTaxId: 'Copier SIRET/TVA',
      accountHolder: 'Titulaire du Compte',
      copyIban: 'Copier IBAN',
      copied: 'Copié : ',
      qrError: 'Erreur QR'
    },
    ja: {
      dir: 'ltr',
      profiles: 'プロフィール',
      banks: '銀行口座',
      badgeBackTitle: '社員証・入館許可証 (ID BADGE)',
      tel: '電話',
      blood: '血液型',
      emergency: '緊急連絡先',
      invoiceCardTitle: '適格請求書・振込先カード (85 × 55 mm)',
      officialInvoiceInfo: '公式インボイス・法人登録情報',
      taxOffice: '管轄税務署',
      taxId: '登録番号 (T番号)',
      mersis: '法人番号',
      kep: '電子請求書メール',
      address: '本社所在地',
      accounting: '経理部連絡先',
      copyTaxId: '登録番号をコピー',
      accountHolder: '口座名義',
      copyIban: 'IBAN / 口座番号コピー',
      copied: 'コピーしました: ',
      qrError: 'QRコード生成エラー'
    },
    ko: {
      dir: 'ltr',
      profiles: '프로필',
      banks: '은행 계좌',
      badgeBackTitle: '사원증 및 출입증 (CORPORATE ID)',
      tel: '전화',
      blood: '혈액형',
      emergency: '비상연락망',
      invoiceCardTitle: '사업자 및 계좌 정보 카드 (85 × 55 mm)',
      officialInvoiceInfo: '공식 세금계산서 발행 정보',
      taxOffice: '관할 세무서',
      taxId: '사업자등록번호',
      mersis: '법인등록번호',
      kep: '전자세금계산서 이메일',
      address: '사업장 주소',
      accounting: '회계팀 연락처',
      copyTaxId: '사업자번호 복사',
      accountHolder: '예금주',
      copyIban: 'IBAN / 계좌 복사',
      copied: '복사되었습니다: ',
      qrError: 'QR 생성 오류'
    }
  };

  // 1-Click Global & Fair Business Card Presets
  const GLOBAL_CARD_PRESETS = {
    tr: {
      language: 'tr',
      company: 'AWO Teknoloji ve Yazılım A.Ş.',
      companyAlt: '',
      address: 'Büyükdere Cad. No:194 Levent, Beşiktaş, İstanbul, TR',
      emergency: '+90 212 444 0 112 (İSG & Güvenlik)',
      badgeRules: 'Bu kimlik kartı kurum mülkiyetindedir. Bulunduğunda güvenlik birimine teslim ediniz.',
      taxOffice: 'Büyük Mükellefler V.D.',
      person: 'Ahmet Yılmaz',
      personAlt: '',
      job: 'Uluslararası İhracat Direktörü',
      jobAlt: '',
      department: 'Global Satış & Dış Ticaret',
      roleBadge: 'YÖNETİCİ / YETKİLİ'
    },
    en: {
      language: 'en',
      company: 'AWO Technology & Software Inc.',
      companyAlt: '',
      address: '123 Innovation Way, Canary Wharf, London, UK',
      emergency: '+44 20 7946 0999 (HSE & Security Desk)',
      badgeRules: 'This ID badge remains property of the company. If found, please return to Security.',
      taxOffice: 'HMRC London Corporate',
      person: 'Alex Morgan',
      personAlt: '',
      job: 'VP of Global Business Development',
      jobAlt: '',
      department: 'International Trade & Enterprise',
      roleBadge: 'EXECUTIVE'
    },
    zh: {
      language: 'zh',
      company: '奥沃科技与工业软件股份有限公司',
      companyAlt: 'AWO Technology & Industrial Co., Ltd.',
      address: '中国上海市浦东新区陆家嘴环路1000号恒生银行大厦28楼',
      emergency: '+86 21 6888 0112（安全生产与保卫处）',
      badgeRules: '此工作证为公司财产，在厂区及办公区内须全程佩戴。如拾获请交还保安室。',
      taxOffice: '上海市浦东新区税务局',
      person: '张伟 (Zhang Wei)',
      personAlt: 'Alex Zhang',
      job: '亚太区出口与供应链总监',
      jobAlt: 'APAC Export & Supply Chain Director',
      department: '国际贸易与智能制造部',
      roleBadge: '高级总监 / 授权代表'
    },
    ar: {
      language: 'ar',
      company: 'شركة أوو للتكنولوجيا والحلول الصناعية ذ.م.م',
      companyAlt: 'AWO Industrial & Technology LLC',
      address: 'مركز دبي المالي العالمي، شارع الشيخ زايد، برج البوابة، دبي، الإمارات',
      emergency: '+971 4 555 0112 (إدارة الأمن والسلامة المهنية)',
      badgeRules: 'هذه البطاقة ملك للشركة ويجب إبرازها طوال فترة التواجد. في حال العثور عليها يرجى تسليمها للأمن.',
      taxOffice: 'الهيئة الاتحادية للضرائب - دبي',
      person: 'طارق المنصور',
      personAlt: 'Tariq Al-Mansoor',
      job: 'المدير التنفيذي للتجارة الدولية',
      jobAlt: 'Executive Director of International Trade',
      department: 'إدارة التصدير وتطوير الأعمال',
      roleBadge: 'مدير تنفيذي معتمد'
    },
    bilingual_zh: {
      language: 'zh',
      company: 'AWO Teknoloji ve Sanayi A.Ş.',
      companyAlt: '奥沃科技与工业股份有限公司 (土耳其伊斯坦布尔)',
      address: 'Levent, İstanbul, Türkiye  |  土耳其伊斯坦布尔莱文特商务区194号',
      emergency: '+90 212 444 0 112 (安全与应急中心)',
      badgeRules: 'Bu kart kurum mülkiyetindedir / 此证件为公司财产，请妥善保管。',
      taxOffice: 'Büyük Mükellefler V.D. (伊斯坦布尔税务局)',
      person: 'Ahmet Yılmaz',
      personAlt: '艾哈迈德·耶尔马兹',
      job: 'Global Export Director',
      jobAlt: '全球出口与大客户总监',
      department: 'Dış Ticaret / 国际贸易部',
      roleBadge: 'EXPORT DIRECTOR / 出口总监'
    },
    bilingual_ar: {
      language: 'ar',
      company: 'AWO Teknoloji ve Sanayi A.Ş.',
      companyAlt: 'شركة أوو للتكنولوجيا والصناعة (إسطنبول - تركيا)',
      address: 'Levent, İstanbul, Türkiye  |  ليفنت، إسطنبول، تركيا',
      emergency: '+90 212 444 0 112 (الأمن والسلامة)',
      badgeRules: 'Bu kart kurum mülkiyetindedir / هذه البطاقة ملك للشركة.',
      taxOffice: 'Büyük Mükellefler V.D. (إدارة ضرائب إسطنبول)',
      person: 'Ahmet Yılmaz',
      personAlt: 'أحمد يلماز',
      job: 'MENA & Gulf Export Director',
      jobAlt: 'مدير التصدير لمنطقة الشرق الأوسط والخليج',
      department: 'Dış Ticaret / التجارة الدولية',
      roleBadge: 'مدير التصدير / EXPORT DIRECTOR'
    },
    de: {
      language: 'de',
      company: 'AWO Technologie & Industrie GmbH',
      companyAlt: '',
      address: 'Friedrichstraße 120, 10117 Berlin, Deutschland',
      emergency: '+49 30 555 0112 (Arbeitssicherheit & Werksschutz)',
      badgeRules: 'Dieser Ausweis ist Eigentum des Unternehmens und sichtbar zu tragen.',
      taxOffice: 'Finanzamt Berlin-Mitte',
      person: 'Lukas Schneider',
      personAlt: '',
      job: 'Leiter Vertrieb & Export (Prokurist)',
      jobAlt: '',
      department: 'Maschinenbau & B2B Vertrieb',
      roleBadge: 'PROKURIST / LEITUNG'
    },
    ru: {
      language: 'ru',
      company: 'ООО «АВО Технологии и Промышленность»',
      companyAlt: 'AWO Industrial Group',
      address: 'Пресненская наб., 12, Москва-Сити, Москва, РФ',
      emergency: '+7 495 555 01 12 (Служба безопасности и ОТ)',
      badgeRules: 'Данный пропуск является собственностью компании. При обнаружении просьба вернуть охране.',
      taxOffice: 'ИФНС России № 3 по г. Москве',
      person: 'Дмитрий Волков',
      personAlt: 'Dmitry Volkov',
      job: 'Директор по международному развитию',
      jobAlt: 'International Development Director',
      department: 'Департамент ВЭД и логистики',
      roleBadge: 'РУКОВОДИТЕЛЬ'
    },
    ja: {
      language: 'ja',
      company: 'AWOテクノロジー株式会社',
      companyAlt: 'AWO Technology Japan Co., Ltd.',
      address: '東京都千代田区丸の内1-9-1 丸の内中央ビル18F',
      emergency: '+81 3 5555 0112（防災・セキュリティセンター）',
      badgeRules: '本証は会社貸与品です。社内では常時携帯し、拾得された方は警備室までお届けください。',
      taxOffice: '麹町税務署',
      person: '佐藤 健太 (Kenta Sato)',
      personAlt: '',
      job: '海外事業開発本部長',
      jobAlt: 'Head of Global Business Development',
      department: '国際営業・技術統括部',
      roleBadge: '本部長 / EXECUTIVE'
    },
    ko: {
      language: 'ko',
      company: 'AWO 테크놀로지 코리아 (주)',
      companyAlt: 'AWO Technology Korea Inc.',
      address: '서울특별시 강남구 테헤란로 152 강남파이낸스센터 24층',
      emergency: '+82 2 555 0112 (안전보건 및 보안팀)',
      badgeRules: '본 사원증은 회사의 자산이므로 사내에서 패용해야 하며, 습득 시 보안실로 전달바랍니다.',
      taxOffice: '역삼세무서',
      person: '김민준 (Min-Jun Kim)',
      personAlt: '',
      job: '글로벌 수출 총괄 이사',
      jobAlt: 'Global Export Director',
      department: '해외영업 및 엔지니어링 본부',
      roleBadge: '임원 / DIRECTOR'
    }
  };

  let workspace = {
    version: 4,
    activeProfileId: 'prof_1',
    brand: {
      company: 'Example Studio A.Ş.',
      companyAlt: '',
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
        personAlt: '',
        job: 'Creative Director',
        jobAlt: '',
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
        iban: 'TR170006400000212050012345',
        currency: 'EUR',
        swift: 'ISBKTRISXXX'
      }
    ]
  };

  function getLangDict() {
    const code = val('language') || 'tr';
    return I18N_LABELS[code] || I18N_LABELS.en;
  }

  function isRtlCard() {
    if (getLangDict().dir === 'rtl') return true;
    // Also auto-detect if primary person or company is written in Arabic script
    const sample = (val('person') + ' ' + val('company')).trim();
    return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(sample) && val('language') === 'ar';
  }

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

  /**
   * ISO 13616 MOD-97 IBAN Validator (AWO-QS-06 / O-01)
   */
  function validateIbanMod97(rawIban) {
    const iban = String(rawIban || '').replace(/\s+/g, '').toUpperCase();
    if (!iban || iban.length < 15 || iban.length > 34 || !/^[A-Z]{2}[0-9]{2}[A-Z0-9]+$/.test(iban)) {
      return false;
    }
    if (iban.startsWith('TR') && iban.length !== 26) {
      return false;
    }
    const rearranged = iban.slice(4) + iban.slice(0, 4);
    let numericStr = '';
    for (let i = 0; i < rearranged.length; i++) {
      const code = rearranged.charCodeAt(i);
      numericStr += code >= 65 && code <= 90 ? String(code - 55) : rearranged[i];
    }
    let remainder = 0;
    for (let i = 0; i < numericStr.length; i += 7) {
      const part = String(remainder) + numericStr.slice(i, i + 7);
      remainder = Number(part) % 97;
    }
    return remainder === 1;
  }

  function sanitizeCsvCell(val) {
    return String(val || '').replace(/^"|"$/g, '').trim().replace(/^[=+\-@\t\r]+/, '');
  }

  function getInitials(name) {
    const clean = String(name || 'AS').replace(/\(.*?\)/g, '').trim();
    if (!clean) return 'AS';
    // If CJK (Chinese/Japanese/Korean) without spaces, take first 2 characters
    if (/[\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/.test(clean) && !/\s/.test(clean)) {
      return clean.slice(0, 2);
    }
    return (
      clean
        .split(/\s+/)
        .slice(0, 2)
        .map(w => (w[0] ? w[0].toUpperCase() : ''))
        .join('') || 'AS'
    );
  }

  function makeQrDataUrl(payload, cellSize, margin) {
    try {
      if (!payload || typeof qrcode !== 'function') return '';
      if (qrcode.stringToBytesFuncs && qrcode.stringToBytesFuncs['UTF-8']) {
        qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
      }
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
      const raw = String(s || '').trim();
      if (!raw) return '';
      if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) && !/^https?:\/\//i.test(raw)) {
        return '';
      }
      const u = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw);
      return ['https:', 'http:'].includes(u.protocol) ? u.href : '';
    } catch {
      return '';
    }
  }
  const safeUrl = validUrl;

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
    const dict = getLangDict();
    const isTr = (val('language') || 'tr') === 'tr';
    if ($('bankCountBadge')) {
      $('bankCountBadge').textContent = workspace.banks.length + ' ' + dict.banks;
    }
    container.innerHTML = workspace.banks
      .map((b, idx) => `
        <div class="as-bank-item-box" data-bank-idx="${idx}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <strong style="font-size:12.5px;color:#e7b52e">#${idx + 1} ${esc(b.bank || (isTr ? 'Banka Hesabı' : 'Bank Account'))} (${esc(b.currency || 'TRY')})</strong>
            <button type="button" class="as-del-bank-btn" data-bank-idx="${idx}" style="padding:3px 8px;font-size:11px;background:#7f1d1d;border-color:#991b1b">🗑️ ${isTr ? 'Sil' : 'Remove'}</button>
          </div>
          <div class="two">
            <div>
              <label>${isTr ? 'Banka Adı' : 'Bank Name'}</label>
              <input class="as-bank-input" data-idx="${idx}" data-field="bank" value="${esc(b.bank || '')}" placeholder="Garanti BBVA / ICBC / Emirates NBD">
            </div>
            <div>
              <label>${isTr ? 'Döviz Cinsi' : 'Currency'}</label>
              <select class="as-bank-input" data-idx="${idx}" data-field="currency">
                ${['TRY', 'EUR', 'USD', 'GBP', 'CNY', 'AED', 'SAR', 'CHF', 'RUB', 'JPY'].map(cur => `<option value="${cur}" ${b.currency === cur ? 'selected' : ''}>${cur}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="two">
            <div>
              <label>${isTr ? 'Şube Adı / Kodu' : 'Branch Name / Code'}</label>
              <input class="as-bank-input" data-idx="${idx}" data-field="branch" value="${esc(b.branch || '')}" placeholder="Levent Ticari">
            </div>
            <div>
              <label>SWIFT / BIC</label>
              <input class="as-bank-input" data-idx="${idx}" data-field="swift" value="${esc(b.swift || '')}" placeholder="TGBATRISXXX">
            </div>
          </div>
          <label>${dict.accountHolder}</label>
          <input class="as-bank-input" data-idx="${idx}" data-field="holder" value="${esc(b.holder || workspace.brand.company || '')}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">
            <label style="margin:0">IBAN / Account No</label>
            <span class="as-iban-check-badge" style="font-size:11px;font-weight:700;color:${validateIbanMod97(b.iban) ? '#4ade80' : '#fbbf24'}">${validateIbanMod97(b.iban) ? '✓ ISO MOD-97 Geçerli' : '⚠️ IBAN Kontrol Basamağı'}</span>
          </div>
          <input class="as-bank-input" data-idx="${idx}" data-field="iban" value="${esc(b.iban || '')}" placeholder="TR33 0006 1005 1978 6457 8413 26">
        </div>
      `)
      .join('');

    container.querySelectorAll('.as-bank-input').forEach(inp => {
      inp.addEventListener('input', e => {
        const i = Number(e.target.dataset.idx);
        const f = e.target.dataset.field;
        if (workspace.banks[i] && f) {
          workspace.banks[i][f] = e.target.value.trim();
          if (f === 'iban') {
            const box = e.target.closest('.as-bank-item-box');
            const badge = box ? box.querySelector('.as-iban-check-badge') : null;
            if (badge) {
              const ok = validateIbanMod97(workspace.banks[i].iban);
              badge.textContent = ok ? '✓ ISO MOD-97 Geçerli' : '⚠️ IBAN Kontrol Basamağı';
              badge.style.color = ok ? '#4ade80' : '#fbbf24';
            }
          }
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
      opt.textContent = (p.person || ('#' + (idx + 1))) + (p.job ? ' — ' + p.job : '');
      if (p.id === workspace.activeProfileId) opt.selected = true;
      sel.appendChild(opt);
    });
    const badge = $('profileCountBadge');
    if (badge) {
      const count = workspace.profiles.length;
      badge.textContent = count + ' ' + getLangDict().profiles;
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
        opt.textContent = (p.person || ('#' + (idx + 1))) + (p.job ? ' — ' + p.job : '');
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

    const fullPerson = val('person') + (val('personAlt') ? ' (' + val('personAlt') + ')' : '');
    const fullCompany = val('company') + (val('companyAlt') ? ' / ' + val('companyAlt') : '');
    const fullJob = val('job') + (val('jobAlt') ? ' / ' + val('jobAlt') : '');

    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'CHARSET:UTF-8',
      'FN:' + clean(fullPerson),
      'ORG:' + clean(fullCompany),
      'TITLE:' + clean(fullJob),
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
      if (qrcode.stringToBytesFuncs && qrcode.stringToBytesFuncs['UTF-8']) {
        qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
      }
      const code = qrcode(0, 'L');
      code.addData(payload, 'Byte');
      code.make();
      lastQrDataUrl = code.createDataURL(5, 6);
      qrMarkup = '<img class="qr" src="' + lastQrDataUrl + '" alt="QR code">';
    } catch (_e) {
      lastQrDataUrl = '';
      qrMarkup =
        '<span class="qr" style="color:#333;font-size:10px;display:flex;align-items:center;justify-content:center;text-align:center">' +
        esc(getLangDict().qrError) +
        '</span>';
    }
    return qrMarkup;
  }

  function applyTheme() {
    const tMode = val('theme') || 'auto';
    root.setAttribute('data-theme', tMode);
  }

  function applyLanguageText() {
    const cardLang = val('language') || 'tr';
    const uiLang = val('uiLanguage') || 'tr';
    const dict = getLangDict();
    root.lang = uiLang;
    root.setAttribute('data-card-dir', dict.dir);
    // Decoupled UI Language (AWO-QS-02): Admin UI uses #uiLanguage (tr/en) while cards use #language (10 languages)
    const uiKey = uiLang === 'en' ? 'en' : 'tr';
    root.querySelectorAll('[data-tr]').forEach(x => {
      x.textContent = x.dataset[uiKey] || x.dataset.tr;
    });
  }

  function signatureHtml() {
    const brand = val('brand') || '#172e49';
    const accent = val('accent') || '#e7b52e';
    const tpl = val('sigTemplate') || 'classic';
    const rtl = isRtlCard();
    const dirAttr = rtl ? ' dir="rtl"' : '';
    const alignAttr = rtl ? 'right' : 'left';
    const name = esc(val('person'));
    const nameAlt = esc(val('personAlt'));
    const job = esc(val('job'));
    const jobAlt = esc(val('jobAlt'));
    const company = esc(val('company'));
    const companyAlt = esc(val('companyAlt'));
    const phone = esc(val('phone'));
    const email = esc(val('email'));
    const web = esc(val('website'));
    const addr = esc(val('address'));

    const nameBlock = name + (nameAlt ? ' <span style="font-size:13px;font-weight:normal;opacity:0.85">(' + nameAlt + ')</span>' : '');
    const jobBlock = job + (jobAlt ? ' · ' + jobAlt : '');
    const companyBlock = company + (companyAlt ? ' <span style="font-weight:normal;opacity:0.88">(' + companyAlt + ')</span>' : '');

    const badges = socialHtml().replace(
      /<span>/g,
      '<span style="display:inline-block;margin:2px;padding:4px 6px;border-radius:3px;background:' +
        brand +
        ';color:white;font-size:11px;font-weight:bold">'
    );

    let campaignBannerHtml = '';
    try {
      const rawBanner = localStorage.getItem('awosign_campaign_banner_v1');
      if (rawBanner) {
        const bObj = JSON.parse(rawBanner);
        if (bObj && bObj.enabled && bObj.dataUrl) {
          const targetHref = validUrl(bObj.website) || validUrl(web) || 'https://awoscan.com';
          campaignBannerHtml =
            '<div style="margin-top:8px;max-width:600px"><a href="' +
            targetHref +
            '" target="_blank" rel="noopener noreferrer" style="display:block;text-decoration:none"><img src="' +
            bObj.dataUrl +
            '" alt="' +
            esc(bObj.occasionName || 'Kampanya') +
            '" width="600" style="display:block;max-width:100%;height:auto;border-radius:6px;border:0"></a></div>';
        }
      }
    } catch (_e) {}

    if (tpl === 'compact') {
      return (
        '<table role="presentation"' + dirAttr + ' cellpadding="0" cellspacing="0" border="0" style="width:520px;max-width:100%;font-family:' + CJK_ARABIC_FONT + ';color:#15263c;background:#fff;border-top:4px solid ' +
        brand +
        ';border-bottom:2px solid ' +
        accent +
        '"><tr><td style="padding:14px 16px;vertical-align:middle;width:130px">' +
        logoHtml('max-width:115px;max-height:70px;width:auto;height:auto', true) +
        '</td><td style="padding:14px 16px;font-size:12px;line-height:1.5;text-align:' + alignAttr + '"><strong style="font-size:16px;color:' +
        brand +
        '">' +
        nameBlock +
        '</strong> · <span style="color:#475569;font-weight:bold">' +
        jobBlock +
        '</span><br><span style="color:' +
        brand +
        ';font-weight:bold">' +
        companyBlock +
        '</span><br>' +
        phone +
        ' · ' +
        email +
        '<br>' +
        web +
        '<div style="margin-top:6px">' +
        badges +
        '</div></td></tr></table>' +
        campaignBannerHtml
      );
    }

    if (tpl === 'banner') {
      const qrImg = lastQrDataUrl
        ? '<img src="' + lastQrDataUrl + '" alt="QR" style="width:78px;height:78px;display:block;border:1px solid #e2e8f0;padding:3px;border-radius:4px">'
        : '';
      return (
        '<table role="presentation"' + dirAttr + ' cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:100%;font-family:' + CJK_ARABIC_FONT + ';color:#15263c;background:#fff;border:1px solid #dbe3ec;border-radius:6px;overflow:hidden"><tr style="background:' +
        brand +
        ';color:#fff"><td colspan="2" style="padding:12px 18px;border-bottom:3px solid ' +
        accent +
        '"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="text-align:' + alignAttr + '"><strong style="font-size:18px;color:#fff">' +
        nameBlock +
        '</strong><br><span style="font-size:12px;color:#dbe7f5">' +
        jobBlock +
        ' · ' +
        companyBlock +
        '</span></td><td align="' + (rtl ? 'left' : 'right') + '">' +
        logoHtml('max-width:110px;max-height:46px;width:auto;height:auto', true) +
        '</td></tr></table></td></tr><tr><td style="padding:14px 18px;font-size:12px;line-height:1.6;vertical-align:middle;text-align:' + alignAttr + '">' +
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
        '</div></td><td style="padding:14px 18px;width:96px;vertical-align:middle" align="' + (rtl ? 'left' : 'right') + '">' +
        qrImg +
        '</td></tr></table>' +
        campaignBannerHtml
      );
    }

    const borderSide = rtl ? 'border-right:2px solid ' : 'border-left:2px solid ';
    return (
      '<table role="presentation"' + dirAttr + ' cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:100%;font-family:' + CJK_ARABIC_FONT + ';color:#15263c;background:#fff"><tr><td style="width:170px;padding:18px;vertical-align:middle">' +
      logoHtml('max-width:150px;max-height:100px;width:auto;height:auto', true) +
      '</td><td style="padding:18px;' +
      borderSide +
      accent +
      ';font-size:12px;line-height:1.6;text-align:' + alignAttr + '"><strong style="font-size:19px">' +
      nameBlock +
      '</strong><br>' +
      jobBlock +
      '<br>' +
      companyBlock +
      '<br>' +
      phone +
      '<br>' +
      email +
      '<br>' +
      web +
      '<div style="margin-top:8px">' +
      badges +
      '</div></td></tr><tr><td colspan="2" style="padding:12px 18px;border-top:1px solid #ddd;font-size:11px;text-align:' + alignAttr + '">' +
      addr +
      '</td></tr></table>' +
      campaignBannerHtml
    );
  }

  /**
   * Build Vertical CR80 (54x86mm) Staff ID Badge Front & Back HTML (10-Language + Bilingual)
   */
  function buildBadgeFrontHtml(p, br) {
    const activeLogo = br.logo || validUrl(br.logoUrl);
    const logoImg = activeLogo
      ? `<img src="${esc(activeLogo)}" alt="Logo" style="max-height:6.5mm;max-width:32mm;object-fit:contain;display:block;margin:0.8mm auto">`
      : '';
    const activePhoto = p.photoUrl ? safeUrl(p.photoUrl) : p.photo;
    const photoHtml = activePhoto
      ? `<img src="${esc(activePhoto)}" alt="${esc(p.person)}">`
      : `<span>${esc(getInitials(p.person))}</span>`;

    return `
      <div style="background:${esc(br.brand || '#172e49')};color:#fff;padding:2.4mm 3mm 2mm;border-bottom:1.2mm solid ${esc(br.accent || '#e7b52e')}">
        <div class="as-cr80-slot"></div>
        ${logoImg}
        <div style="font-size:7.3pt;font-weight:800;letter-spacing:0.3px">${esc(br.company)}</div>
        ${br.companyAlt ? `<div style="font-size:5.6pt;color:#dbe7f5;margin-top:0.3mm">${esc(br.companyAlt)}</div>` : ''}
      </div>
      <div style="padding:1mm 3mm;flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center">
        <div class="as-cr80-photo" style="border-color:${esc(br.accent || '#e7b52e')};color:${esc(br.brand || '#172e49')}">
          ${photoHtml}
        </div>
        <div style="font-size:10.5pt;font-weight:800;color:#0f172a;line-height:1.15">${esc(p.person)}</div>
        ${p.personAlt ? `<div style="font-size:7.2pt;font-weight:700;color:#475569;margin-top:0.3mm">${esc(p.personAlt)}</div>` : ''}
        <div style="font-size:7.3pt;font-weight:700;color:#334155;margin-top:0.6mm">${esc(p.job)}</div>
        ${p.jobAlt ? `<div style="font-size:6.2pt;color:#64748b">${esc(p.jobAlt)}</div>` : ''}
        <div style="font-size:6.4pt;color:#64748b;margin-top:0.4mm">${esc(p.department || '')}</div>
        <div style="display:flex;gap:1.5mm;margin-top:1.8mm;font-size:6.2pt;font-weight:700;flex-wrap:wrap;justify-content:center">
          <span style="background:#f1f5f9;border:0.2mm solid #cbd5e1;padding:0.6mm 1.4mm;border-radius:1mm">ID: ${esc(p.staffNo || 'PER-001')}</span>
          <span style="background:#fee2e2;color:#991b1b;border:0.2mm solid #fca5a5;padding:0.6mm 1.4mm;border-radius:1mm">🩸 ${esc(p.blood || 'A Rh (+)')}</span>
        </div>
      </div>
      <div style="background:${esc(br.accent || '#e7b52e')};color:#0f172a;font-weight:800;font-size:7.2pt;padding:1.5mm;letter-spacing:0.5px;text-transform:uppercase">
        ${esc(p.roleBadge || 'PERSONEL')}
      </div>
    `;
  }

  function buildBadgeBackHtml(p, br) {
    const dict = getLangDict();
    const rtl = isRtlCard();
    const qrPayload = `ID:${p.staffNo || 'PER-001'}|${p.person}|${p.job}|${br.company}|BLOOD:${p.blood || 'A Rh (+)'}|TEL:${p.phone}`;
    const qrUrl = makeQrDataUrl(qrPayload, 3, 2);
    const qrImg = qrUrl
      ? `<img src="${qrUrl}" alt="QR" style="width:19mm;height:19mm;object-fit:contain;border:0.2mm solid #cbd5e1;border-radius:1mm;padding:0.6mm;background:#fff">`
      : '';

    return `
      <div style="background:${esc(br.brand || '#172e49')};color:#fff;padding:2.4mm;border-bottom:1.2mm solid ${esc(br.accent || '#e7b52e')}">
        <div class="as-cr80-slot"></div>
        <div style="font-size:6.6pt;font-weight:800">${esc(dict.badgeBackTitle)}</div>
      </div>
      <div style="padding:2.2mm 3.2mm;flex:1;display:flex;flex-direction:column;justify-content:space-between;align-items:center" dir="${rtl ? 'rtl' : 'ltr'}">
        <div>
          ${qrImg}
          <div style="font-size:5.8pt;color:#475569;margin-top:0.4mm">${esc(p.staffNo || 'PER-001')}</div>
        </div>
        <div style="width:100%;text-align:${rtl ? 'right' : 'left'};font-size:6.2pt;background:#f8fafc;border:0.2mm solid #cbd5e1;border-radius:1.2mm;padding:1.6mm;line-height:1.35">
          <div><b>${esc(dict.tel)}:</b> ${esc(p.phone || '-')}</div>
          <div><b>${esc(dict.blood)}:</b> <span style="color:#b91c1c;font-weight:700">${esc(p.blood || 'A Rh (+)')}</span></div>
          <div><b>${esc(dict.emergency)}:</b> ${esc(br.emergency || '-')}</div>
        </div>
        <div style="font-size:5.4pt;color:#475569;line-height:1.26;text-align:center">
          ${esc(br.badgeRules || '')}
        </div>
      </div>
      <div style="background:${esc(br.brand || '#172e49')};color:#fff;font-size:5.8pt;padding:1.1mm">
        ${esc(br.company)}
      </div>
    `;
  }

  /**
   * Render Company Invoice & Bank / IBAN Cards inside Tab 5 (10-Language + RTL)
   */
  function renderBillingCardsTab() {
    const grid = $('billingCardsGrid');
    if (!grid) return;
    const mode = $('billingFilterMode') ? $('billingFilterMode').value : 'all';
    const dict = getLangDict();
    const br = workspace.brand;
    const activeLogo = logo || validUrl(br.logoUrl);
    const logoSmall = activeLogo
      ? `<img src="${esc(activeLogo)}" alt="Logo" style="max-height:8mm;max-width:26mm;object-fit:contain;display:block;margin-bottom:1mm">`
      : '';

    const cardsHtml = [];

    if (mode === 'all' || mode === 'invoice') {
      const invQrData = `${br.company} | TAX:${br.taxOffice} | ID:${br.taxId} | REG:${br.mersis}`;
      const invQrUrl = makeQrDataUrl(invQrData, 3, 2);
      const rows = [
        [dict.taxOffice, br.taxOffice],
        [dict.taxId, br.taxId],
        [dict.mersis, br.mersis],
        [dict.kep, br.kep],
        [dict.address, br.address],
        [dict.accounting, [br.billingPhone, br.billingEmail].filter(Boolean).join(' · ')]
      ].filter(r => r[1]);

      cardsHtml.push(`
        <div class="cardwrap">
          <h3>${esc(dict.invoiceCardTitle)}</h3>
          <div class="as-billing-card" id="billingInvoiceCard">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:2mm">
              <div>
                ${logoSmall}
                <div style="font-size:8.3pt;font-weight:800;line-height:1.15">${esc(br.company)}</div>
                ${br.companyAlt ? `<div style="font-size:6.2pt;color:#dbe7f5">${esc(br.companyAlt)}</div>` : ''}
                <div style="font-size:5.8pt;color:${esc(br.accent)};font-weight:800;letter-spacing:0.3px;margin-top:0.4mm">${esc(dict.officialInvoiceInfo)}</div>
              </div>
              ${invQrUrl ? `<img src="${invQrUrl}" alt="QR" style="width:14.5mm;height:14.5mm;background:#fff;padding:0.6mm;border-radius:1mm;flex-shrink:0">` : ''}
            </div>
            <div style="margin-top:1mm">
              ${rows.map(r => `<div class="as-billing-row"><span>${esc(r[0])}</span><strong>${esc(r[1])}</strong></div>`).join('')}
            </div>
          </div>
          <div class="buttons" style="margin-top:6px">
            <button type="button" class="as-copy-inline-btn" data-copy="${esc(br.taxId || '')}">📋 ${esc(dict.copyTaxId)}</button>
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
            <h3>#${idx + 1} ${esc(b.bank || 'Bank')} (${esc(b.currency || 'TRY')}) — 85 × 55 mm</h3>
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
                <div class="as-billing-row"><span>${esc(dict.accountHolder)}</span><strong>${esc(b.holder || br.company)}</strong></div>
                ${b.swift ? `<div class="as-billing-row"><span>SWIFT / BIC</span><strong>${esc(b.swift)}</strong></div>` : ''}
                <div style="margin-top:1.5mm;background:rgba(0,0,0,0.28);padding:1.4mm 2mm;border-radius:1.2mm;border-left:0.9mm solid ${esc(br.accent)}" dir="ltr">
                  <div style="font-size:5.5pt;color:#cbd9ea;text-align:left">IBAN (${esc(b.currency || 'TRY')})</div>
                  <div style="font-family:monospace;font-size:7.6pt;font-weight:800;color:${esc(br.accent)};letter-spacing:0.3px;text-align:left">${esc(fmtIban)}</div>
                </div>
              </div>
            </div>
            <div class="buttons" style="margin-top:6px">
              <button type="button" class="as-copy-inline-btn" data-copy="${esc(cleanIban)}">📋 ${esc(dict.copyIban)}</button>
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
          setStatus(dict.copied + txt);
        } catch (_e) {}
      };
    });
  }

  function render() {
    syncFormToWorkspace();
    applyTheme();
    const dict = getLangDict();
    root.setAttribute('data-card-dir', dict.dir);
    root.style.setProperty('--brand', val('brand') || '#172e49');
    root.style.setProperty('--accent', val('accent') || '#e7b52e');

    const name = esc(val('person'));
    const nameAlt = esc(val('personAlt'));
    const company = esc(val('company'));
    const companyAlt = esc(val('companyAlt'));
    const job = esc(val('job'));
    const jobAlt = esc(val('jobAlt'));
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
        logoHtml('max-width:55%;max-height:80px;object-fit:contain', false) +
        '<strong>' +
        company +
        (companyAlt ? '<span class="as-alt-sub">' + companyAlt + '</span>' : '') +
        '</strong><small>' +
        web +
        '</small>';
      $('front').classList.toggle('show-crop-guide', showCrop);
    }

    if ($('back')) {
      $('back').innerHTML =
        '<div class="details"><strong>' +
        name +
        (nameAlt ? ' <span style="font-size:9pt;font-weight:600;color:#334155">(' + nameAlt + ')</span>' : '') +
        '</strong><br>' +
        job +
        (jobAlt ? '<br><span style="color:#475569;font-weight:600">' + jobAlt + '</span>' : '') +
        '<br>' +
        company +
        (companyAlt ? ' · ' + companyAlt : '') +
        '<br>' +
        '<span dir="ltr" style="display:inline-block">' + phone + '</span>' +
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
        (nameAlt ? ' <span style="font-size:15px;font-weight:600;color:#dbe7f5">(' + nameAlt + ')</span>' : '') +
        '</strong><br>' +
        job +
        (jobAlt ? ' · ' + jobAlt : '') +
        '<br>' +
        company +
        (companyAlt ? ' (' + companyAlt + ')' : '') +
        '<br>' +
        '<span dir="ltr" style="display:inline-block">' + phone + '</span>' +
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
    setStatus('VCF (UTF-8) downloaded.');
  }

  /**
   * High-DPI Canvas Renderer for 85x55mm Front & Back Business Cards (Supports Chinese CJK, Arabic RTL & Bilingual Lines)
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
    const rtl = isRtlCard();
    const originX = marginPx;
    const originY = marginPx;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (face === 'front') {
      ctx.fillStyle = brand;
      ctx.fillRect(originX - bleedPx, originY - bleedPx, trimW + bleedPx * 2, trimH + bleedPx * 2);
      ctx.fillStyle = accent;
      ctx.fillRect(originX - bleedPx, originY - bleedPx, trimW + bleedPx * 2, Math.round(18 * scale) + bleedPx);

      let centerY = originY + Math.round(trimH * 0.40);
      const activeLogo = logo || validUrl(val('logoUrl'));
      if (activeLogo) {
        try {
          const img = await loadImage(activeLogo);
          const maxW = 500 * scale;
          const maxH = 200 * scale;
          const ratio = Math.min(maxW / img.width, maxH / img.height, 1);
          const drawW = img.width * ratio;
          const drawH = img.height * ratio;
          ctx.drawImage(img, originX + (trimW - drawW) / 2, originY + Math.round(115 * scale), drawW, drawH);
          centerY = originY + Math.round(135 * scale) + drawH + Math.round(52 * scale);
        } catch (_e) {}
      }

      const maxFrontW = Math.round(880 * scale);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = `bold ${Math.round(46 * scale)}px ${CJK_ARABIC_FONT}`;
      ctx.fillText(val('company'), originX + trimW / 2, centerY, maxFrontW);

      if (val('companyAlt')) {
        centerY += Math.round(42 * scale);
        ctx.fillStyle = '#e7b52e';
        ctx.font = `bold ${Math.round(30 * scale)}px ${CJK_ARABIC_FONT}`;
        ctx.fillText(val('companyAlt'), originX + trimW / 2, centerY, maxFrontW);
      }

      ctx.fillStyle = '#dbe7f5';
      ctx.font = `${Math.round(26 * scale)}px ${CJK_ARABIC_FONT}`;
      ctx.fillText(val('website'), originX + trimW / 2, centerY + Math.round(44 * scale), maxFrontW);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(originX - bleedPx, originY - bleedPx, trimW + bleedPx * 2, trimH + bleedPx * 2);
      ctx.fillStyle = accent;
      if (rtl) {
        ctx.fillRect(originX + trimW - Math.round(22 * scale), originY - bleedPx, Math.round(22 * scale) + bleedPx, trimH + bleedPx * 2);
      } else {
        ctx.fillRect(originX - bleedPx, originY - bleedPx, Math.round(22 * scale) + bleedPx, trimH + bleedPx * 2);
      }

      const textX = rtl ? (originX + trimW - Math.round(68 * scale)) : (originX + Math.round(68 * scale));
      const maxBackW = Math.round(610 * scale);
      let curY = originY + Math.round(100 * scale);

      ctx.direction = rtl ? 'rtl' : 'ltr';
      ctx.textAlign = rtl ? 'right' : 'left';
      ctx.fillStyle = '#102032';
      ctx.font = `bold ${Math.round(44 * scale)}px ${CJK_ARABIC_FONT}`;
      const fullPerson = val('person') + (val('personAlt') ? '  ' + val('personAlt') : '');
      ctx.fillText(fullPerson, textX, curY, maxBackW);

      curY += Math.round(40 * scale);
      ctx.fillStyle = '#243f5d';
      ctx.font = `bold ${Math.round(27 * scale)}px ${CJK_ARABIC_FONT}`;
      ctx.fillText(val('job') + (val('company') ? ' · ' + val('company') : ''), textX, curY, maxBackW);

      if (val('jobAlt') || val('companyAlt')) {
        curY += Math.round(34 * scale);
        ctx.fillStyle = '#475569';
        ctx.font = `bold ${Math.round(24 * scale)}px ${CJK_ARABIC_FONT}`;
        ctx.fillText([val('jobAlt'), val('companyAlt')].filter(Boolean).join(' · '), textX, curY, maxBackW);
      }

      curY += Math.round(42 * scale);
      ctx.fillStyle = '#15263c';
      ctx.font = `${Math.round(25 * scale)}px ${CJK_ARABIC_FONT}`;
      [val('phone'), val('email'), val('website'), val('address')].filter(Boolean).forEach(line => {
        ctx.fillText(line.slice(0, 64), textX, curY, maxBackW);
        curY += Math.round(35 * scale);
      });

      const activeSocials = platforms.filter(p => $('check_' + p[0]) && $('check_' + p[0]).checked && profile(p));
      if (activeSocials.length) {
        let socX = rtl ? (textX - Math.round(42 * scale)) : textX;
        const socY = originY + trimH - Math.round(72 * scale);
        ctx.direction = 'ltr';
        ctx.textAlign = 'left';
        ctx.font = `bold ${Math.round(22 * scale)}px ${CJK_ARABIC_FONT}`;
        activeSocials.forEach(p => {
          const badge = p[1];
          const w = Math.max(Math.round(42 * scale), ctx.measureText(badge).width + Math.round(24 * scale));
          ctx.fillStyle = brand;
          const drawX = rtl ? (socX - w + Math.round(42 * scale)) : socX;
          ctx.fillRect(drawX, socY, w, Math.round(38 * scale));
          ctx.fillStyle = '#ffffff';
          ctx.fillText(badge, drawX + Math.round(11 * scale), socY + Math.round(26 * scale));
          socX += rtl ? -(w + Math.round(10 * scale)) : (w + Math.round(10 * scale));
        });
      }

      if (lastQrDataUrl) {
        try {
          const qImg = await loadImage(lastQrDataUrl);
          const qSize = Math.round(248 * scale);
          const qrX = rtl ? (originX + Math.round(55 * scale)) : (originX + trimW - Math.round(55 * scale) - qSize);
          ctx.drawImage(qImg, qrX, originY + (trimH - qSize) / 2, qSize, qSize);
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
   * High-DPI Canvas Renderer for CR80 Vertical Staff ID Badge (54x86 mm — CJK & Arabic Ready)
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
    ctx.fillRect(margin, margin, w, Math.round(215 * scale));
    ctx.fillStyle = br.accent || '#e7b52e';
    ctx.fillRect(margin, margin + Math.round(215 * scale), w, Math.round(18 * scale));

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = `bold ${Math.round(27 * scale)}px ${CJK_ARABIC_FONT}`;
    ctx.fillText((br.company || '').slice(0, 32), margin + w / 2, margin + Math.round(140 * scale));
    if (br.companyAlt) {
      ctx.fillStyle = '#dbe7f5';
      ctx.font = `${Math.round(21 * scale)}px ${CJK_ARABIC_FONT}`;
      ctx.fillText((br.companyAlt || '').slice(0, 36), margin + w / 2, margin + Math.round(180 * scale));
    }

    const cx = margin + w / 2;
    const cy = margin + Math.round(405 * scale);
    const r = Math.round(132 * scale);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    ctx.lineWidth = Math.round(12 * scale);
    ctx.strokeStyle = br.accent || '#e7b52e';
    ctx.stroke();

    const activeBadgePhoto = p.photoUrl ? safeUrl(p.photoUrl) : p.photo;
    if (activeBadgePhoto) {
      try {
        const pImg = await loadImage(activeBadgePhoto);
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r - Math.round(6 * scale), 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(pImg, cx - r, cy - r, r * 2, r * 2);
        ctx.restore();
      } catch (_e) {}
    } else {
      ctx.fillStyle = br.brand || '#172e49';
      ctx.font = `bold ${Math.round(74 * scale)}px ${CJK_ARABIC_FONT}`;
      ctx.fillText(getInitials(p.person), cx, cy + Math.round(26 * scale));
    }

    ctx.fillStyle = '#0f172a';
    ctx.font = `bold ${Math.round(44 * scale)}px ${CJK_ARABIC_FONT}`;
    ctx.fillText(p.person || '', cx, margin + Math.round(615 * scale));

    let nextY = margin + Math.round(660 * scale);
    if (p.personAlt) {
      ctx.fillStyle = '#475569';
      ctx.font = `bold ${Math.round(28 * scale)}px ${CJK_ARABIC_FONT}`;
      ctx.fillText(p.personAlt, cx, nextY);
      nextY += Math.round(40 * scale);
    }

    ctx.fillStyle = '#334155';
    ctx.font = `bold ${Math.round(29 * scale)}px ${CJK_ARABIC_FONT}`;
    ctx.fillText(p.job || '', cx, nextY);
    nextY += Math.round(38 * scale);

    if (p.jobAlt) {
      ctx.fillStyle = '#64748b';
      ctx.font = `${Math.round(24 * scale)}px ${CJK_ARABIC_FONT}`;
      ctx.fillText(p.jobAlt, cx, nextY);
      nextY += Math.round(34 * scale);
    }

    ctx.fillStyle = '#64748b';
    ctx.font = `${Math.round(24 * scale)}px ${CJK_ARABIC_FONT}`;
    ctx.fillText(p.department || '', cx, nextY);

    ctx.fillStyle = '#b91c1c';
    ctx.font = `bold ${Math.round(26 * scale)}px ${CJK_ARABIC_FONT}`;
    ctx.fillText(`ID: ${p.staffNo || 'PER-001'}  ·  🩸 ${p.blood || 'A Rh (+)'}`, cx, margin + Math.round(870 * scale));

    ctx.fillStyle = br.accent || '#e7b52e';
    ctx.fillRect(margin, margin + h - Math.round(92 * scale), w, Math.round(92 * scale));
    ctx.fillStyle = '#0f172a';
    ctx.font = `bold ${Math.round(30 * scale)}px ${CJK_ARABIC_FONT}`;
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
      setStatus(highDpiBleed ? '600 DPI PVC ID Badge PNG exported.' : '300 PPI ID Badge PNG exported.');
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
    host.setAttribute('data-card-dir', getLangDict().dir);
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
    const dict = getLangDict();
    const lines = [
      '🏢 ' + (br.company || '') + (br.companyAlt ? ' (' + br.companyAlt + ')' : ''),
      br.taxOffice || br.taxId ? `${dict.taxOffice} / ${dict.taxId}: ${br.taxOffice || '-'} / ${br.taxId || '-'}` : '',
      br.mersis ? `${dict.mersis}: ${br.mersis}` : '',
      br.kep ? `${dict.kep}: ${br.kep}` : '',
      br.address ? `${dict.address}: ${br.address}` : '',
      ''
    ].filter(Boolean);

    (workspace.banks || []).forEach(b => {
      lines.push(`🏦 ${b.bank || 'Bank'} (${b.currency || 'TRY'}) — ${b.branch || ''}`);
      lines.push(`${dict.accountHolder}: ${b.holder || br.company}`);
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

  // =========================================================================
  // AWO-Guard v1.0 Polar.sh Free / PRO License Verification & Feature Gate
  // =========================================================================
  let licenseState = {
    isPro: false,
    plan: 'free',
    maskedKey: '',
    leaseToken: ''
  };

  if (typeof window.awosignWpConfig === 'object' && window.awosignWpConfig && window.awosignWpConfig.license) {
    licenseState = Object.assign(licenseState, window.awosignWpConfig.license);
  } else {
    try {
      const savedLease = JSON.parse(localStorage.getItem('awo_guard_lease_v1') || 'null');
      if (savedLease && savedLease.leaseToken && String(savedLease.leaseToken).startsWith('awog1.')) {
        licenseState = {
          isPro: true,
          plan: savedLease.plan || 'pro',
          maskedKey: savedLease.maskedKey || 'AWO-PRO-****',
          leaseToken: savedLease.leaseToken
        };
      }
    } catch (_e) {}
  }

  function isProActive() {
    return Boolean(licenseState && licenseState.isPro);
  }

  function refreshLicenseBarUI() {
    const badge = $('asPlanBadge');
    const desc = $('asPlanDesc');
    const keyInput = $('asLicenseKeyInput');
    const actBtn = $('asActivateLicenseBtn');
    const deactBtn = $('asDeactivateLicenseBtn');
    const buySingle = $('asBuySingleBtn');
    const buyBundle = $('asBuyBundleBtn');
    const isEn = val('uiLanguage') === 'en';

    if (!badge) return;

    if (isProActive()) {
      badge.textContent =
        licenseState.plan === 'suite_master'
          ? '💎 AWO SUITE MASTER PRO AKTİF (' + (licenseState.maskedKey || 'DOĞRULANDI') + ')'
          : '💎 AWOSIGN PRO AKTİF (' + (licenseState.maskedKey || 'DOĞRULANDI') + ')';
      badge.style.background = 'rgba(16,185,129,0.22)';
      badge.style.color = '#6ee7b7';
      badge.style.borderColor = '#10b981';
      if (desc) {
        desc.textContent = isEn
          ? 'All PRO features unlocked: Unlimited Staff & CSV, 10 Global Languages, Multi-IBAN, 600 DPI Bleed & WooCommerce BACS.'
          : 'Tüm PRO özellikler açık: Sınırsız Personel & CSV, 10 Küresel Dil, Çoklu IBAN, 600 DPI Matbaa Kalıbı ve WooCommerce BACS.';
      }
      if (keyInput) keyInput.classList.add('hidden');
      if (actBtn) actBtn.classList.add('hidden');
      if (buySingle) buySingle.classList.add('hidden');
      if (buyBundle && licenseState.plan === 'suite_master') buyBundle.classList.add('hidden');
      if (deactBtn) deactBtn.classList.remove('hidden');
    } else {
      badge.textContent = isEn
        ? 'FREE TIER (1 Profile · 1 IBAN · TR/EN · 300 PPI)'
        : 'FREE SÜRÜM (1 Profil · 1 IBAN · TR/EN · 300 PPI)';
      badge.style.background = 'rgba(231,181,46,0.2)';
      badge.style.color = '#e7b52e';
      badge.style.borderColor = '#e7b52e';
      if (keyInput) keyInput.classList.remove('hidden');
      if (actBtn) actBtn.classList.remove('hidden');
      if (buySingle) buySingle.classList.remove('hidden');
      if (buyBundle) buyBundle.classList.remove('hidden');
      if (deactBtn) deactBtn.classList.add('hidden');
    }
  }

  function showProUpgradeModal(titleTr, titleEn, reasonTr, reasonEn) {
    const modal = $('asProModal');
    if (!modal) return;
    const isEn = val('uiLanguage') === 'en';
    if ($('asProModalTitle')) $('asProModalTitle').textContent = isEn ? titleEn || titleTr : titleTr;
    if ($('asProModalReason')) $('asProModalReason').textContent = isEn ? reasonEn || reasonTr : reasonTr;
    modal.classList.remove('hidden');
  }

  if ($('asCloseProModalBtn')) {
    $('asCloseProModalBtn').onclick = () => {
      if ($('asProModal')) $('asProModal').classList.add('hidden');
    };
  }

  async function handleLicenseActivation(rawKey) {
    const key = String(rawKey || '').trim().toUpperCase();
    if (key.length < 12) {
      setStatus('Lütfen geçerli bir Polar PRO lisans anahtarı girin (AWO-SIGN-... veya AWO-SUITE-...).');
      return;
    }
    setStatus('🔑 AWO-Guard v1.0 sunucusunda lisans doğrulanıyor...');
    try {
      if (typeof window.awosignWpConfig === 'object' && window.awosignWpConfig && window.awosignWpConfig.ajaxUrl) {
        const body = new URLSearchParams();
        body.set('action', 'awosign_activate_license');
        body.set('nonce', window.awosignWpConfig.nonce || '');
        body.set('licenseKey', key);
        const res = await fetch(window.awosignWpConfig.ajaxUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
          body: body.toString()
        });
        const json = await res.json();
        if (json && json.success && json.data && json.data.license) {
          licenseState = Object.assign(licenseState, json.data.license);
          refreshLicenseBarUI();
          if ($('asProModal')) $('asProModal').classList.add('hidden');
          setStatus('💎 ' + (json.data.message || 'PRO Lisans başarıyla etkinleştirildi!'));
          render();
          return;
        }
        throw new Error((json && json.data && json.data.message) || 'Lisans doğrulanamadı.');
      } else {
        const res = await fetch('https://awosign.awoscan.com/api/license/activate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            licenseKey: key,
            domain: window.location.hostname || 'localhost',
            channel: 'web',
            pluginSlug: 'awosign',
            companyName: val('company') || '',
            taxId: val('taxId') || ''
          })
        });
        const data = await res.json();
        if (data && data.valid && data.leaseToken) {
          const masked = key.slice(0, 9) + '-****-' + key.slice(-4);
          licenseState = { isPro: true, plan: data.plan || 'pro', maskedKey: masked, leaseToken: data.leaseToken };
          localStorage.setItem('awo_guard_lease_v1', JSON.stringify(licenseState));
          refreshLicenseBarUI();
          if ($('asProModal')) $('asProModal').classList.add('hidden');
          setStatus('💎 ' + (data.message || 'PRO Lisans etkinleştirildi!'));
          render();
          return;
        }
        throw new Error((data && data.message) || 'Lisans doğrulanamadı.');
      }
    } catch (err) {
      setStatus('❌ Lisans Hatası: ' + err.message);
    }
  }

  if ($('asActivateLicenseBtn')) {
    $('asActivateLicenseBtn').onclick = () => handleLicenseActivation($('asLicenseKeyInput') ? $('asLicenseKeyInput').value : '');
  }
  if ($('asModalActivateBtn')) {
    $('asModalActivateBtn').onclick = () => handleLicenseActivation($('asModalLicenseInput') ? $('asModalLicenseInput').value : '');
  }
  if ($('asDeactivateLicenseBtn')) {
    $('asDeactivateLicenseBtn').onclick = async () => {
      try {
        if (typeof window.awosignWpConfig === 'object' && window.awosignWpConfig && window.awosignWpConfig.ajaxUrl) {
          const body = new URLSearchParams();
          body.set('action', 'awosign_deactivate_license');
          body.set('nonce', window.awosignWpConfig.nonce || '');
          const res = await fetch(window.awosignWpConfig.ajaxUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
            body: body.toString()
          });
          const json = await res.json();
          if (json && json.success && json.data && json.data.license) {
            licenseState = Object.assign(licenseState, json.data.license);
          }
        } else {
          localStorage.removeItem('awo_guard_lease_v1');
          licenseState = { isPro: false, plan: 'free', maskedKey: '', leaseToken: '' };
        }
        refreshLicenseBarUI();
        setStatus('🔓 PRO lisans kilidi bu siteden kaldırıldı.');
      } catch (_e) {}
    };
  }

  refreshLicenseBarUI();

  // Bind 1-Click Global Language & Bilingual Preset Buttons
  root.querySelectorAll('.as-lang-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-preset');
      if (!isProActive() && key !== 'tr' && key !== 'en') {
        showProUpgradeModal(
          '🌍 10 Küresel Dil & Çift Dilli Fuar Kartvizitleri (PRO)',
          '🌍 10 Global Languages & Bilingual Fair Cards (PRO)',
          'Ücretsiz sürümde Türkçe ve İngilizce şablonlar dahildir. Çince (中文), Arapça (العربية RTL), Almanca, Rusça, Japonca, Korece ve Çift Dilli fuar şablonları için AwoSign PRO ($19/yıl) anahtarınızı etkinleştirin.',
          'Free tier includes Turkish and English. Activate AwoSign PRO ($19/yr) for Chinese, Arabic RTL, German, Russian, Japanese, Korean, and Bilingual fair presets.'
        );
        return;
      }
      const preset = GLOBAL_CARD_PRESETS[key];
      if (!preset) return;
      if ($('language')) $('language').value = preset.language;
      if ($('company')) $('company').value = preset.company;
      if ($('companyAlt')) $('companyAlt').value = preset.companyAlt || '';
      if ($('address')) $('address').value = preset.address;
      if ($('emergency')) $('emergency').value = preset.emergency;
      if ($('badgeRules')) $('badgeRules').value = preset.badgeRules;
      if ($('taxOffice')) $('taxOffice').value = preset.taxOffice;
      if ($('person')) $('person').value = preset.person;
      if ($('personAlt')) $('personAlt').value = preset.personAlt || '';
      if ($('job')) $('job').value = preset.job;
      if ($('jobAlt')) $('jobAlt').value = preset.jobAlt || '';
      if ($('department')) $('department').value = preset.department;

      // Also ensure roleBadge option exists or set custom value
      if ($('roleBadge')) {
        let foundOpt = Array.from($('roleBadge').options).find(o => o.value === preset.roleBadge);
        if (!foundOpt) {
          const customOpt = document.createElement('option');
          customOpt.value = preset.roleBadge;
          customOpt.textContent = preset.roleBadge;
          $('roleBadge').appendChild(customOpt);
        }
        $('roleBadge').value = preset.roleBadge;
      }

      applyLanguageText();
      syncFormToWorkspace();
      rebuildProfileSelect();
      renderBankAccountsEditor();
      render();
      setStatus('🌍 ' + btn.textContent + ' — Çok dilli kartvizit, yaka kartı, imza ve IBAN şablonu yüklendi!');
    });
  });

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
      setStatus('Profile: ' + val('person'));
    };
  }

  if ($('addProfile')) {
    $('addProfile').onclick = () => {
      if (!isProActive() && workspace.profiles.length >= 1) {
        showProUpgradeModal(
          '👥 Çoklu Personel Profili & Ekip Yönetimi (PRO)',
          '👥 Multi-Staff Profiles & Roster Management (PRO)',
          'Ücretsiz sürümde 1 personel profili oluşturabilirsiniz. Şirketinizdeki tüm personeller için sınırsız kartvizit, yaka kartı ve e-posta imzası yönetmek için AwoSign PRO ($19/yıl) sürümüne geçin.',
          'Free tier supports 1 staff profile. Upgrade to AwoSign PRO ($19/yr) to manage unlimited staff cards, ID badges, and signatures.'
        );
        return;
      }
      syncFormToWorkspace();
      const newId = 'prof_' + Date.now().toString(36);
      const count = workspace.profiles.length + 1;
      workspace.profiles.push({
        id: newId,
        person: val('language') === 'tr' ? 'Yeni Personel #' + count : 'New Staff #' + count,
        personAlt: '',
        job: val('language') === 'tr' ? 'Uzman / Yetkili' : 'Team Member',
        jobAlt: '',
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
      setStatus(val('language') === 'tr' ? 'Yeni personel profili oluşturuldu.' : 'New staff profile added.');
    };
  }

  if ($('deleteProfile')) {
    $('deleteProfile').onclick = () => {
      if (workspace.profiles.length <= 1) return;
      workspace.profiles = workspace.profiles.filter(p => p.id !== workspace.activeProfileId);
      workspace.activeProfileId = workspace.profiles[0].id;
      loadWorkspaceIntoForm();
      render();
      setStatus(val('language') === 'tr' ? 'Personel profili silindi.' : 'Staff profile deleted.');
    };
  }

  if ($('csvStaffImport')) {
    $('csvStaffImport').onclick = e => {
      if (!isProActive()) {
        e.preventDefault();
        showProUpgradeModal(
          '📥 CSV ile Toplu Personel Yükleme (PRO)',
          '📥 CSV Bulk Staff Roster Import (PRO)',
          'Excel/CSV dosyasından tek tıkla 150 personele kadar yaka kartı ve kartvizit içe aktarma özelliği AwoSign PRO sürümünde aktiftir.',
          'Bulk importing up to 150 staff profiles via CSV is available in AwoSign PRO.'
        );
      }
    };
    $('csvStaffImport').onchange = async e => {
      const f = e.target.files[0];
      if (!f) return;
      if (f.size > 1048576) {
        setStatus('CSV max 1 MB.');
        e.target.value = '';
        return;
      }
      try {
        const text = await f.text();
        const lines = text.split(/\r?\n/).filter(l => l.trim()).slice(0, 151);
        let added = 0;
        lines.forEach((line, idx) => {
          const parts = line.split(/[;,]/).map(sanitizeCsvCell);
          if (idx === 0 && /ad|name|personel/i.test(parts[0] || '')) return;
          if (!parts[0]) return;
          workspace.profiles.push({
            id: 'prof_csv_' + Date.now().toString(36) + '_' + idx,
            person: parts[0] || 'Personel',
            personAlt: '',
            job: parts[1] || 'Uzman',
            jobAlt: '',
            department: parts[2] || 'Genel Müdürlük',
            staffNo: parts[3] || 'PER-' + (100 + idx),
            blood: parts[4] || 'A Rh (+)',
            roleBadge: parts[5] || 'PERSONEL',
            phone: parts[6] || '',
            email: parts[7] || '',
            photo: '',
            photoUrl: '',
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
          setStatus(`CSV: ${added} profiles imported.`);
        }
      } catch (_err) {
        setStatus('CSV read error.');
      }
      e.target.value = '';
    };
  }

  if ($('pickWpMediaPhoto')) {
    $('pickWpMediaPhoto').onclick = () => {
      if (typeof window.wp !== 'undefined' && window.wp && window.wp.media) {
        const frame = window.wp.media({
          title: 'Select Staff Portrait Photo',
          multiple: false,
          library: { type: 'image' }
        });
        frame.on('select', () => {
          const attachment = frame.state().get('selection').first().toJSON();
          if (attachment && attachment.url) {
            const cur = getActiveProfile();
            if (cur) cur.photoUrl = attachment.url;
            if ($('photoUrl')) $('photoUrl').value = attachment.url;
            render();
            setStatus('Staff portrait selected from Media Library.');
          }
        });
        frame.open();
      } else {
        setStatus('WP Media Library is available inside WordPress Admin.');
      }
    };
  }

  if ($('staffPhotoFile')) {
    $('staffPhotoFile').onchange = e => {
      const f = e.target.files[0];
      if (!f) return;
      if (!['image/png', 'image/jpeg'].includes(f.type) || f.size > 3e6) {
        setStatus('Max 3 MB PNG/JPG.');
        return;
      }
      const r = new FileReader();
      r.onload = () => {
        const cur = getActiveProfile();
        if (cur) cur.photo = r.result;
        render();
        setStatus('Photo updated.');
      };
      r.readAsDataURL(f);
    };
  }

  if ($('clearStaffPhoto')) {
    $('clearStaffPhoto').onclick = () => {
      const cur = getActiveProfile();
      if (cur) {
        cur.photo = '';
        cur.photoUrl = '';
      }
      if ($('staffPhotoFile')) $('staffPhotoFile').value = '';
      if ($('photoUrl')) $('photoUrl').value = '';
      render();
      setStatus('Photo cleared.');
    };
  }

  if ($('addBankAccount')) {
    $('addBankAccount').onclick = () => {
      if (!Array.isArray(workspace.banks)) workspace.banks = [];
      if (!isProActive() && workspace.banks.length >= 1) {
        showProUpgradeModal(
          '🏦 Çoklu Banka & 10 Döviz IBAN Cüzdanı (PRO)',
          '🏦 Multi-Bank & 10-Currency IBAN Wallet (PRO)',
          'Ücretsiz sürümde 1 banka/IBAN kartı ekleyebilirsiniz. USD, EUR, GBP, CNY, AED, SAR dahil çoklu banka ve döviz IBAN kartları için AwoSign PRO ($19/yıl) lisansınızı etkinleştirin.',
          'Free tier includes 1 bank IBAN card. Activate AwoSign PRO ($19/yr) for unlimited multi-currency bank IBAN cards.'
        );
        return;
      }
      workspace.banks.push({
        id: 'bank_' + Date.now().toString(36),
        holder: val('company') || 'Example Studio A.Ş.',
        bank: 'Yeni Banka Hesabı',
        branch: 'Merkez Şube',
        iban: 'TR330006100519786457841326',
        currency: 'TRY',
        swift: ''
      });
      renderBankAccountsEditor();
      render();
      setStatus('Bank / IBAN added.');
    };
  }

  if ($('copyShortcode')) {
    $('copyShortcode').onclick = async () => {
      const code = $('shortcodeDisplay') ? $('shortcodeDisplay').value : '[awosign]';
      try {
        await navigator.clipboard.writeText(code);
        setStatus(getLangDict().copied + code);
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
          title: 'Select Company Logo',
          multiple: false,
          library: { type: 'image' }
        });
        frame.on('select', () => {
          const attachment = frame.state().get('selection').first().toJSON();
          if (attachment && attachment.url) {
            if ($('logoUrl')) $('logoUrl').value = attachment.url;
            render();
            setStatus('Media library logo selected.');
          }
        });
        frame.open();
      } else {
        setStatus('Paste any image URL in the field.');
      }
    };
  }

  if ($('shareWhatsapp')) {
    $('shareWhatsapp').onclick = () => {
      const text = [
        '📇 *' + val('person') + (val('personAlt') ? ' (' + val('personAlt') + ')' : '') + '*',
        val('job') + (val('jobAlt') ? ' / ' + val('jobAlt') : '') + (val('company') ? ' · ' + val('company') : ''),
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
          setStatus('Saving to WordPress...');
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
            setStatus('Saved to WordPress database (' + workspace.profiles.length + ' profiles).');
          } else {
            throw new Error((json && json.data && json.data.message) || 'Save error');
          }
        } catch (err) {
          setStatus('WordPress save failed: ' + err.message);
        }
      } else {
        setStatus('Saved in browser storage (Preview mode).');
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
        setStatus('WordPress site logo loaded.');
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
      ctx.font = `bold 46px ${CJK_ARABIC_FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(initials, 65, 72);
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold 30px ${CJK_ARABIC_FONT}`;
      ctx.textAlign = 'left';
      ctx.fillText(comp.slice(0, 14), 138, 72);
      logo = c.toDataURL('image/png');
      render();
      setStatus('Generated company emblem logo.');
    };
  }

  $('logoFile').addEventListener('change', e => {
    const f = e.target.files[0];
    if (!f) return;
    if (!['image/png', 'image/jpeg'].includes(f.type) || f.size > 3e6) {
      setStatus('Choose PNG/JPG up to 3 MB.');
      return;
    }
    const r = new FileReader();
    r.onload = () => {
      logo = r.result;
      render();
      setStatus('Logo updated.');
    };
    r.readAsDataURL(f);
  });

  const tabButtons = Array.from(root.querySelectorAll('[data-tab]'));
  function activateStudioTab(b) {
    if (!b) return;
    active = b.dataset.tab;
    tabButtons.forEach(x => {
      const isAct = x === b;
      x.classList.toggle('active', isAct);
      x.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    ['Signature', 'Digital', 'Print', 'Badge', 'Billing'].forEach(t => {
      if ($('view' + t)) $('view' + t).classList.toggle('hidden', t !== active);
    });
  }
  tabButtons.forEach((b, idx) => {
    b.onclick = () => activateStudioTab(b);
    b.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : tabButtons.length - 1)) % tabButtons.length;
        tabButtons[nextIdx].focus();
        activateStudioTab(tabButtons[nextIdx]);
      }
    });
  });

  if ($('uiLanguage')) {
    $('uiLanguage').onchange = () => {
      applyLanguageText();
      syncFormToWorkspace();
    };
  }

  $('language').onchange = () => {
    const selectedLang = val('language');
    if (!isProActive() && selectedLang !== 'tr' && selectedLang !== 'en') {
      $('language').value = 'tr';
      showProUpgradeModal(
        '🌍 10 Küresel Dil & Sağdan Sola (RTL) Kartvizit Motoru (PRO)',
        '🌍 10 Global Languages & Arabic RTL Engine (PRO)',
        'Ücretsiz sürümde Türkçe ve İngilizce çıktı desteği sunulmaktadır. Çince (中文), Arapça (العربية RTL), Almanca, Rusça, İspanyolca, Fransızca, Japonca ve Korece çıktılar için AwoSign PRO ($19/yıl) sürümüne yükseltin.',
        'Free tier supports Turkish and English outputs. Upgrade to AwoSign PRO ($19/yr) for Chinese, Arabic RTL, German, Russian, Spanish, French, Japanese, and Korean.'
      );
      return;
    }
    applyLanguageText();
    rebuildProfileSelect();
    renderBankAccountsEditor();
    render();
  };

  if ($('wooBacsEnabled')) {
    $('wooBacsEnabled').addEventListener('change', e => {
      if (!isProActive() && e.target.checked) {
        e.target.checked = false;
        showProUpgradeModal(
          '🛒 WooCommerce BACS Sipariş Sonu Otomatik QR IBAN (PRO)',
          '🛒 WooCommerce BACS Checkout QR IBAN Cards (PRO)',
          'WooCommerce Banka Havalesi / EFT sipariş teşekkür sayfasında müşterilerinize otomatik QR kodlu IBAN ve fatura künyesi gösterme özelliği AwoSign PRO sürümünde aktiftir.',
          'Automatically displaying QR IBAN and invoice cards on the WooCommerce Bank Transfer (BACS) thank-you page requires AwoSign PRO.'
        );
      }
    });
  }

  $('theme').onchange = () => {
    applyTheme();
    syncFormToWorkspace();
  };
  $('vcf').onclick = vcf;
  $('vcf2').onclick = vcf;
  $('print').onclick = printBusinessCards;

  if ($('printBadgesBtn')) $('printBadgesBtn').onclick = printStaffBadges;
  if ($('downloadBadge600Png')) {
    $('downloadBadge600Png').onclick = () => {
      if (!isProActive()) {
        showProUpgradeModal(
          '📐 600 DPI Kroslu & Taşma Paylı PVC Yaka Kartı Kalıbı (PRO)',
          '📐 600 DPI Print-Shop PVC Badge Master (PRO)',
          'Ücretsiz sürümde 300 PPI standart PNG indirebilirsiniz. Matbaa ve PVC kart yazıcıları için 600 DPI kroslu (kesim çizgili) yüksek çözünürlüklü kalıp çıktısı AwoSign PRO sürümünde aktiftir.',
          'Free tier includes 300 PPI PNG export. Upgrade to AwoSign PRO for 600 DPI print-shop master PNGs with crop marks.'
        );
        return;
      }
      exportBadgeCanvasPng(true);
    };
  }
  if ($('downloadBadge300Png')) $('downloadBadge300Png').onclick = () => exportBadgeCanvasPng(false);

  if ($('printBillingA4Btn')) $('printBillingA4Btn').onclick = printBillingCardsA4;
  if ($('copyAllBillingTextBtn')) {
    $('copyAllBillingTextBtn').onclick = async () => {
      try {
        await navigator.clipboard.writeText(buildAllBillingPlainText());
        setStatus(getLangDict().copied + 'IBAN & Tax Info');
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
      if (!isProActive()) {
        showProUpgradeModal(
          '📐 600 DPI 3mm Taşma Paylı & Kroslu Matbaa Kalıbı (PRO)',
          '📐 600 DPI Print-Shop Master with 3mm Bleed & Crop Marks (PRO)',
          'Ücretsiz sürümde 300 PPI Standart PNG indirebilirsiniz. Profesyonel matbaa baskısı için 91×61 mm (3 mm taşma paylı + giyotin kroslu) 600 DPI kalıp çıktısı AwoSign PRO ($19/yıl) sürümünde aktiftir.',
          'Free tier includes 300 PPI Standard PNG export. Upgrade to AwoSign PRO ($19/yr) for 600 DPI print-shop master PNGs with 3mm bleed and crop marks.'
        );
        return;
      }
      const fBlob = await renderPrintFaceToPngBlob('front', true);
      const bBlob = await renderPrintFaceToPngBlob('back', true);
      if (fBlob) download('awosign-on-yuz-600dpi-kroslu.png', fBlob, 'image/png');
      if (bBlob) download('awosign-arka-yuz-600dpi-kroslu.png', bBlob, 'image/png');
      setStatus('Exported 600 DPI Front & Back PNGs with 3 mm bleed & crop marks.');
    };
  }

  if ($('downloadStandardPng')) {
    $('downloadStandardPng').onclick = async () => {
      const fBlob = await renderPrintFaceToPngBlob('front', false);
      const bBlob = await renderPrintFaceToPngBlob('back', false);
      if (fBlob) download('awosign-on-yuz-300ppi.png', fBlob, 'image/png');
      if (bBlob) download('awosign-arka-yuz-300ppi.png', bBlob, 'image/png');
      setStatus('Exported 300 PPI Front & Back PNG cards.');
    };
  }

  if ($('downloadDigitalPng')) {
    $('downloadDigitalPng').onclick = async () => {
      const bBlob = await renderPrintFaceToPngBlob('back', false);
      if (bBlob) download('awosign-dijital-kart.png', bBlob, 'image/png');
      setStatus('Digital business card PNG downloaded.');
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
    setStatus('Signature HTML downloaded.');
  };

  $('copySig').onclick = async () => {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([signatureHtml()], { type: 'text/html' }),
          'text/plain': new Blob([$('sig').innerText], { type: 'text/plain' })
        })
      ]);
      setStatus('Signature copied to clipboard.');
    } catch {
      setStatus('Clipboard blocked. Use Download HTML.');
    }
  };

  $('saveProject').onclick = () => {
    syncFormToWorkspace();
    download('awosign-workspace.json', JSON.stringify(workspace, null, 2), 'application/json');
    setStatus('Workspace JSON downloaded.');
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
      setStatus('Workspace loaded.');
    } catch {
      setStatus('Invalid AwoSign JSON file.');
    }
    e.target.value = '';
  };

  root.querySelectorAll('input,select,textarea').forEach(el => {
    const label = el.previousElementSibling;
    if (label && label.tagName === 'LABEL' && el.id) label.htmlFor = el.id;
  });

  render();
})();
