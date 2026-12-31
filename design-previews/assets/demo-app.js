/* Maa Jagdamba Traders — interactive design-preview app (all data is dummy demo data). */
(function () {
  'use strict';

  const THEMES = ['heritage', 'blueprint', 'bazaar', 'contractor', 'ivory'];
  const theme = THEMES.includes(window.DEMO_THEME) ? window.DEMO_THEME : 'heritage';
  const { business, categories, products } = window.DEMO;

  const screenEl = document.getElementById('screen');
  const navEl = document.getElementById('nav');
  const overlay = document.getElementById('overlay');
  const toastEl = document.getElementById('toast');
  if (!screenEl || !navEl || !overlay) return;

  const state = {
    tab: 'home',
    category: 'All',
    search: '',
    sort: 'popular',
    enquiry: [],
    inquiries: JSON.parse(JSON.stringify(window.DEMO.initialInquiries)),
    nextInqNo: 128,
    sheet: null,
    sheetData: null,
    sheetQty: 1,
    delivery: '',
    notes: '',
    loginMode: 'login'
  };
  let toastTimer = null;

  /* ---------- helpers ---------- */
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }
  function inr(value) {
    return '₹' + Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }
  function findProduct(id) { return products.find((p) => p.id === id); }
  function canAdd(p) { return p.availability === 'Available' || p.availability === 'Limited Stock'; }
  function cartCount() { return state.enquiry.reduce((n, l) => n + l.qty, 0); }
  function cartSubtotal() {
    return state.enquiry.reduce((sum, l) => {
      const p = findProduct(l.productId);
      return sum + (p ? p.price * l.qty : 0);
    }, 0);
  }
  function waLink(text) {
    return 'https://wa.me/' + business.whatsapp + '?text=' + encodeURIComponent(text);
  }
  function statusClass(availability) {
    return { 'Available': 'ok', 'Limited Stock': 'warn', 'Out of Stock': 'off', 'Coming Soon': 'soon' }[availability] || 'off';
  }
  function inquiryStatusClass(status) {
    return status === 'Quotation Issued' ? 'issued' : 'submitted';
  }
  function quoteTotals(inq) {
    const sub = inq.items.reduce((sum, l) => {
      const p = findProduct(l.productId);
      return sum + (p ? p.price * l.qty : 0);
    }, 0);
    if (inq.kind !== 'quotation' || inq.gstRate == null) return { sub, gst: 0, total: sub };
    const gst = Math.round((sub * inq.gstRate) / 100);
    return { sub, gst, total: sub + gst };
  }

  /* ---------- icon set (inline SVG, no external icon fonts) ---------- */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9.5 21v-6h5v6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevronRight: '<path d="m9 5 7 7-7 7"/>',
    chevronDown: '<path d="m5 9 7 7 7-7"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 7.8 8 9 4.6-1.2 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    truck: '<path d="M3 6h11v11H3zM14 9h4l3 3v5h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M5 20h14"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.5"/>',
    building: '<path d="M4 21V8l8-5 8 5v13M9 21v-5h6v5M8 11h1M15 11h1M8 14h1M15 14h1"/>',
    drop: '<path d="M12 3c3.8 5 6.5 8.2 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 11.2 8.2 8 12 3z"/>',
    cement: '<path d="M5 8.5 8 4h8l3 4.5V20H5z"/><path d="M5 8.5h14M9 4l-1 4.5M15 4l1 4.5"/>',
    tmt: '<path d="M4 17 17 4M7 20 20 7M2 13 13 2"/>',
    sand: '<path d="M2 19 9 8l4 6 3-4 6 9z"/><circle cx="7" cy="17" r=".7"/><circle cx="13" cy="16" r=".7"/>',
    brick: '<rect x="3" y="5" width="18" height="6" rx="1"/><rect x="3" y="13" width="18" height="6" rx="1"/><path d="M9 5v6M15 13v6"/>',
    tub: '<path d="M5 9h14l-2 10H7z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
    bag: '<path d="M6 8h12l1.5 11a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    whatsapp: '<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.41Z"/>'
  };
  function icon(name, cls) {
    const body = ICONS[name] || ICONS.info;
    if (name === 'whatsapp') {
      return '<svg class="ico ico-wa ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" stroke="none">' + body + '</svg>';
    }
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  }
  function categoryIcon(catId) {
    const c = categories.find((x) => x.id === catId);
    return icon(c ? c.icon : 'bag');
  }

  /* ---------- stylised product illustrations (inline SVG, no external images) ---------- */
  function artSVG(kind) {
    const wrap = (inner) => '<svg class="art-svg" viewBox="0 0 160 130" aria-hidden="true" focusable="false">' + inner + '</svg>';
    switch (kind) {
      case 'cement':
        return wrap(
          '<ellipse cx="82" cy="115" rx="54" ry="7" fill="#1c160f" opacity=".14"/>' +
          '<path d="M39 36 L121 30 Q130 30 132 40 L141 97 Q142 108 131 110 L43 115 Q31 115 30 104 L25 46 Q24 36 39 36Z" fill="#D8C5A4"/>' +
          '<path d="M39 36 L121 30 Q130 30 132 40 L133 49 L27 56 L25 46 Q24 36 39 36Z" fill="#EBDDC5"/>' +
          '<path d="M29 53 L133 46 L135 60 L31 66Z" fill="#2C5685"/>' +
          '<path d="M31 66 L135 60 L136 68 L32 74Z" fill="#D99B3D" opacity=".95"/>' +
          '<g transform="rotate(-3.2 80 84)"><rect x="46" y="66" width="68" height="34" rx="5" fill="#FBF5E9"/>' +
          '<text x="80" y="81" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#28486A">CEMENT</text>' +
          '<text x="80" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.5" font-weight="700" fill="#8B6A3E">50 KG · OPC 53</text></g>' +
          '<path d="M33 103 L139 97" stroke="#B59D76" stroke-width="2" stroke-linecap="round"/>' +
          '<path d="M41 39 L126 33" stroke="#F7EEDC" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>' +
          '<path d="M133 43 L139 96" stroke="#B09A77" stroke-width="1.5" opacity=".55"/>'
        );
      case 'tmt': {
        const rods = [48, 60, 72, 84, 96].map((y) =>
          '<line x1="22" y1="' + y + '" x2="138" y2="' + y + '" stroke="#68707B" stroke-width="9" stroke-linecap="round"/>' +
          '<line x1="22" y1="' + y + '" x2="138" y2="' + y + '" stroke="#9AA3AE" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="2 8" opacity=".9"/>'
        ).join('');
        return wrap(
          '<ellipse cx="80" cy="111" rx="56" ry="8" fill="#1c160f" opacity=".14"/>' +
          '<g transform="rotate(-17 80 70)">' + rods +
          '<path d="M50 38 L54 106 M109 38 L113 106" stroke="#BF632B" stroke-width="4.5" stroke-linecap="round"/>' +
          '<path d="M50 38 L54 106" stroke="#E7A26B" stroke-width="1.2" stroke-linecap="round" opacity=".6"/></g>'
        );
      }
      case 'bucket':
        return wrap(
          '<ellipse cx="80" cy="115" rx="38" ry="6" fill="#1c160f" opacity=".14"/>' +
          '<path d="M55 44 Q80 10 105 44" fill="none" stroke="#CBD3DA" stroke-width="4" stroke-linecap="round"/>' +
          '<path d="M49 40 L111 40 L102 109 Q101 115 94 115 L66 115 Q59 115 58 109 Z" fill="#256B9D"/>' +
          '<path d="M49 40 L67 40 L73 115 L66 115 Q59 115 58 109 Z" fill="#2F7FB7" opacity=".75"/>' +
          '<ellipse cx="80" cy="40" rx="31" ry="9" fill="#DCE8F2"/>' +
          '<ellipse cx="80" cy="40" rx="25" ry="6.3" fill="#A9C8DD"/>' +
          '<rect x="59" y="58" width="42" height="36" rx="5" fill="#F9F5EB"/>' +
          '<path d="M80 63c-6 8-8 11-8 15a8 8 0 0 0 16 0c0-4-2-7-8-15z" fill="#256B9D"/>' +
          '<text x="80" y="90" text-anchor="middle" font-family="Arial, sans-serif" font-size="6.5" font-weight="800" fill="#256B9D">WATERPROOF</text>' +
          '<path d="M55 102 L107 102" stroke="#174E76" stroke-width="4" opacity=".65"/>' +
          '<path d="M59 48 L64 108" stroke="#3D8CC3" stroke-width="2" opacity=".35"/>'
        );
      case 'sand':
        return wrap(
          '<ellipse cx="80" cy="114" rx="58" ry="7" fill="#1c160f" opacity=".13"/>' +
          '<path d="M16 109 Q37 70 64 86 Q82 45 106 82 Q128 70 145 109 Z" fill="#C7A269"/>' +
          '<path d="M54 109 Q83 50 122 109 Z" fill="#DFBD82"/>' +
          '<path d="M16 109 Q37 70 64 86 Q82 45 106 82 Q128 70 145 109" fill="none" stroke="#A9824B" stroke-width="1.6" opacity=".45"/>' +
          '<g fill="#8F6C3B" opacity=".55"><circle cx="42" cy="99" r="2.2"/><circle cx="58" cy="94" r="1.7"/><circle cx="78" cy="88" r="2.4"/><circle cx="95" cy="92" r="1.8"/><circle cx="112" cy="99" r="2.2"/><circle cx="68" cy="102" r="1.5"/><circle cx="127" cy="103" r="1.6"/><circle cx="31" cy="104" r="1.6"/></g>' +
          '<g fill="#F2DFC0" opacity=".7"><circle cx="50" cy="91" r="1.4"/><circle cx="86" cy="78" r="1.6"/><circle cx="104" cy="95" r="1.4"/><circle cx="72" cy="99" r="1.3"/></g>'
        );
      case 'bricks': {
        const brick = (x, y, fill) =>
          '<rect x="' + x + '" y="' + y + '" width="37" height="21" rx="2.5" fill="' + fill + '"/>' +
          '<rect x="' + (x + 3) + '" y="' + (y + 2.5) + '" width="31" height="3" rx="1.5" fill="#EDA083" opacity=".4"/>';
        return wrap(
          '<ellipse cx="80" cy="112" rx="56" ry="7" fill="#1c160f" opacity=".14"/>' +
          brick(20, 85, '#B54E33') + brick(61, 85, '#C15A3D') + brick(102, 85, '#A9432B') +
          brick(40, 62, '#C15A3D') + brick(81, 62, '#B54E33') +
          brick(61, 39, '#C25B3C')
        );
      }
      case 'aac':
        return wrap(
          '<ellipse cx="80" cy="113" rx="56" ry="7" fill="#1c160f" opacity=".14"/>' +
          '<rect x="24" y="84" width="112" height="24" rx="3" fill="#D5DBD7"/>' +
          '<rect x="36" y="60" width="92" height="24" rx="3" fill="#E3E8E5"/>' +
          '<rect x="48" y="36" width="72" height="24" rx="3" fill="#F1F4F2"/>' +
          '<path d="M24 88 H136 M36 64 H128 M48 40 H120" stroke="#FFFFFF" stroke-width="2.2" opacity=".85"/>' +
          '<path d="M30 104 H132 M42 80 H124 M54 56 H116" stroke="#B9C4BE" stroke-width="1.1" opacity=".7"/>' +
          '<path d="M112 89 V103 M118 89 V103 M47 65 V79 M53 65 V79" stroke="#AEBAB3" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
          '<text x="42" y="102" font-family="Arial, sans-serif" font-size="7" font-weight="800" fill="#6F7D75">AAC</text>'
        );
      case 'putty':
        return wrap(
          '<ellipse cx="82" cy="115" rx="50" ry="7" fill="#1c160f" opacity=".14"/>' +
          '<path d="M43 34 L117 30 Q126 30 128 40 L134 98 Q135 108 125 110 L47 114 Q36 114 35 104 L32 46 Q31 36 43 34Z" fill="#EFEDE6"/>' +
          '<path d="M43 34 L117 30 Q126 30 128 40 L129 48 L34 54 L32 46 Q31 36 43 34Z" fill="#FAF9F5"/>' +
          '<path d="M35 52 L129 46 L131 60 L36 66Z" fill="#2E7D5B"/>' +
          '<g transform="rotate(-3.4 82 84)"><rect x="52" y="69" width="60" height="32" rx="4" fill="#FFFFFF" stroke="#DDD8CD" stroke-width="1"/>' +
          '<text x="82" y="82" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#2E7D5B">WALL PUTTY</text>' +
          '<text x="82" y="93" text-anchor="middle" font-family="Arial, sans-serif" font-size="7" font-weight="700" fill="#8A8577">30 KG · WHITE</text></g>' +
          '<path d="M120 41 L128 95" stroke="#D5D0C5" stroke-width="1.4" opacity=".8"/>'
        );
      case 'grout':
        return wrap(
          '<ellipse cx="80" cy="115" rx="38" ry="6" fill="#1c160f" opacity=".14"/>' +
          '<rect x="49" y="34" width="62" height="79" rx="7" fill="#DCE7EF"/>' +
          '<path d="M49 46 L111 46 L107 34 L53 34Z" fill="#C3D5E4"/>' +
          '<path d="M49 46 H111" stroke="#F6FAFD" stroke-width="2" opacity=".85"/>' +
          '<rect x="55" y="54" width="50" height="45" rx="5" fill="#F8F4EA"/>' +
          '<path d="M61 64 H99" stroke="#3F75A3" stroke-width="4.5" stroke-linecap="round"/>' +
          '<text x="80" y="78" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="800" fill="#2F5F88">TILE</text>' +
          '<text x="80" y="89" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="800" fill="#2F5F88">GROUT</text>' +
          '<path d="M58 105 H102" stroke="#3F75A3" stroke-width="3" opacity=".55"/>'
        );
      default:
        return wrap('<rect x="45" y="35" width="70" height="65" rx="10" fill="#D8C5A4"/>');
    }
  }

  function statusPill(p) {
    return '<span class="status-pill ' + statusClass(p.availability) + '">' + esc(p.availability) + '</span>';
  }

  /* ---------- product cards (one visual treatment per concept) ---------- */
  function addButton(p) {
    if (!canAdd(p)) {
      return '<span class="card-add card-add-off" aria-hidden="true">' + icon('minus') + '</span>';
    }
    return '<button class="card-add" type="button" data-action="quick-add" data-id="' + p.id + '" aria-label="Add ' + esc(p.name) + ' to enquiry">' + icon('plus') + '</button>';
  }
  function productCard(p) {
    const tag = p.tag ? '<span class="p-flag">' + esc(p.tag) + '</span>' : '';
    const bulk = p.bulk ? '<span class="bulk-tag">Bulk</span>' : '';
    const open = '<article class="p-card ' + theme + '-card" data-action="product" data-id="' + p.id + '" tabindex="0" role="button" aria-label="View ' + esc(p.name) + '">';
    if (theme === 'heritage') {
      return open +
        '<div class="p-art-box art-tint-' + p.category + '">' + artSVG(p.art) + tag + '</div>' +
        '<div class="p-body"><div class="p-brand">' + esc(p.brand) + '</div><h4 class="p-name">' + esc(p.shortName) + '</h4>' +
        '<div class="p-pack">' + esc(p.pack) + '</div><div class="p-meta">' + statusPill(p) + bulk + '</div>' +
        '<div class="p-foot"><div class="p-price">' + inr(p.price) + '<span>/' + esc(p.unit) + '</span><small>+ GST</small></div>' + addButton(p) + '</div></div></article>';
    }
    if (theme === 'blueprint') {
      return open +
        '<div class="bp-card-top"><span class="bp-code">MJT-' + p.id.toUpperCase() + '</span>' + statusPill(p) + '</div>' +
        '<div class="bp-card-main"><div class="bp-card-art">' + artSVG(p.art) + '</div>' +
        '<div class="bp-card-info"><div class="p-brand">' + esc(p.brand) + '</div><h4 class="p-name">' + esc(p.shortName) + '</h4>' +
        '<div class="p-pack">' + esc(p.pack) + '</div><div class="p-meta">' + bulk + '</div></div></div>' +
        '<div class="p-foot"><div class="p-price">' + inr(p.price) + '<span>/' + esc(p.unit) + '</span><small>EXCL. GST</small></div>' + addButton(p) + '</div></article>';
    }
    if (theme === 'bazaar') {
      return open +
        '<div class="bz-card-art art-tint-' + p.category + '">' + artSVG(p.art) + tag + addButton(p) + '</div>' +
        '<div class="bz-card-body"><div class="p-brand">' + esc(p.brand) + '</div><h4 class="p-name">' + esc(p.shortName) + '</h4>' +
        '<div class="p-pack">' + esc(p.pack) + '</div><div class="p-meta">' + statusPill(p) + bulk + '</div>' +
        '<div class="p-price">' + inr(p.price) + '<span>/' + esc(p.unit) + '</span><small>+ GST</small></div></div></article>';
    }
    if (theme === 'contractor') {
      return open +
        '<div class="ct-card-art art-tint-' + p.category + '">' + artSVG(p.art) + '</div>' +
        '<div class="ct-card-body"><div class="p-brand">' + esc(p.brand) + ' · ' + esc(p.pack) + '</div><h4 class="p-name">' + esc(p.shortName) + '</h4>' +
        '<div class="p-meta">' + statusPill(p) + bulk + '</div>' +
        '<div class="p-foot"><div class="p-price">' + inr(p.price) + '<span>/' + esc(p.unit) + '</span><small>+ GST</small></div>' + addButton(p) + '</div></div></article>';
    }
    return open +
      '<div class="iv-card-art art-tint-' + p.category + '">' + artSVG(p.art) + tag + '</div>' +
      '<div class="iv-card-body"><div class="p-brand">' + esc(p.brand) + '</div><h4 class="p-name">' + esc(p.shortName) + '</h4>' +
      '<div class="p-pack">' + esc(p.pack) + '</div><div class="p-meta">' + statusPill(p) + bulk + '</div>' +
      '<div class="p-foot"><div class="p-price">' + inr(p.price) + '<span>/' + esc(p.unit) + '</span><small>+ GST</small></div>' + addButton(p) + '</div></div></article>';
  }

  const featured = ['p1', 'p5', 'p8', 'p10', 'p3', 'p12'].map(findProduct);

  /* ---------- home screen: five distinct compositions ---------- */
  function renderHome() {
    if (theme === 'heritage') return homeHeritage();
    if (theme === 'blueprint') return homeBlueprint();
    if (theme === 'bazaar') return homeBazaar();
    if (theme === 'contractor') return homeContractor();
    return homeIvory();
  }

  function homeSearchForm(cls, placeholder) {
    return '<form class="' + cls + '" data-form="home-search">' + icon('search') +
      '<input class="home-search-input" type="search" placeholder="' + esc(placeholder) + '" value="' + esc(state.search) + '" aria-label="Search materials">' +
      '<button type="submit" aria-label="Search">' + icon('arrowRight') + '</button></form>';
  }

  function homeHeritage() {
    const cats = categories.map((c) =>
      '<button class="h-cat" type="button" data-action="go-category" data-cat="' + c.id + '"><span class="h-cat-ic">' + icon(c.icon) + '</span><span>' + esc(c.short) + '</span></button>'
    ).join('');
    return '<div class="home-heritage">' +
      '<header class="h-top"><div class="h-brandmark"><span>माँ</span></div><div class="h-brandtext"><div class="h-name-hi">माँ जगदम्बा ट्रेडर्स</div><div class="h-name-en">MAA JAGDAMBA TRADERS</div></div>' +
      '<button class="h-account" type="button" data-action="show-login" aria-label="Preview login screen">' + icon('user') + '</button></header>' +
      homeSearchForm('h-search', 'Search cement, TMT bars, putty…') +
      '<section class="h-hero"><div class="h-hero-lines">' + icon('building') + '</div>' +
      '<div class="h-hero-copy"><span class="h-kicker">Your building partner</span><h1>Everything for your build, <em>under one roof.</em></h1><p>Genuine brands, transparent rates and bulk supply for every site.</p>' +
      '<div class="h-hero-actions"><button class="btn h-btn-gold" type="button" data-action="go-tab" data-tab="catalog">Explore products</button><button class="btn h-btn-ghost" type="button" data-action="open-enquiry">Request quote</button></div></div>' +
      '<div class="h-hero-art">' + artSVG('cement') + artSVG('tmt') + '</div></section>' +
      '<div class="h-quick">' +
      '<button type="button" data-action="go-tab" data-tab="catalog"><span>' + icon('grid') + '</span>Explore<br>Products</button>' +
      '<button type="button" data-action="open-enquiry"><span>' + icon('file') + '</span>Request<br>Quote</button>' +
      '<a href="' + waLink('Namaste, I need help with building materials.') + '" target="_blank" rel="noopener"><span>' + icon('whatsapp') + '</span>Chat on<br>WhatsApp</a></div>' +
      '<section class="h-section"><div class="sec-head"><div><span class="eyebrow">Shop by category</span><h2>What are you building?</h2></div><button class="text-link" type="button" data-action="go-tab" data-tab="catalog">View all</button></div>' +
      '<div class="h-cats">' + cats + '</div></section>' +
      '<section class="h-section"><div class="sec-head"><div><span class="eyebrow">Featured rates</span><h2>Trusted picks this week</h2></div></div><div class="h-featured">' + featured.map(productCard).join('') + '</div>' +
      '<p class="h-scroll-hint">Swipe to see more →</p></section>' +
      '<section class="h-trust"><span class="eyebrow light">The MJT promise</span><h2>Built on trust.<br>Backed by stock.</h2><div class="h-trust-grid">' +
      '<div>' + icon('shield') + '<span>Genuine<br>brands</span></div><div>' + icon('file') + '<span>GST<br>billed</span></div><div>' + icon('truck') + '<span>Bulk<br>supply</span></div></div></section>' +
      '<section class="h-contact"><div><span class="eyebrow light">Need help choosing?</span><h3>Talk to our counter.</h3><p>' + esc(business.hours) + '</p></div>' +
      '<div class="h-contact-actions"><a class="btn h-btn-gold" href="tel:' + business.primaryPhone + '">' + icon('phone') + ' Call now</a><a class="btn h-btn-ghost" href="' + waLink('Namaste, I need help choosing materials.') + '" target="_blank" rel="noopener">' + icon('whatsapp') + ' WhatsApp</a></div></section>' +
      '<div class="demo-footnote">Design preview · Dummy catalogue, prices & GST only.</div></div>';
  }

  function homeBlueprint() {
    const board = ['p1', 'p5', 'p10', 'p12'].map((id, i) => {
      const p = findProduct(id);
      return '<div class="bp-row" data-action="product" data-id="' + p.id + '" tabindex="0" role="button" aria-label="View ' + esc(p.name) + '">' +
        '<span class="bp-row-code">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<div class="bp-row-info"><strong>' + esc(p.shortName) + '</strong><small>' + esc(p.pack) + ' · ' + statusPill(p) + '</small></div>' +
        '<div class="bp-row-rate">' + inr(p.price) + '<small>/' + esc(p.unit) + '</small></div>' + addButton(p) + '</div>';
    }).join('');
    const cats = categories.map((c, i) =>
      '<button class="bp-cat" type="button" data-action="go-category" data-cat="' + c.id + '"><span class="bp-cat-no">' + String(i + 1).padStart(2, '0') + '</span><span class="bp-cat-ic">' + icon(c.icon) + '</span><strong>' + esc(c.short) + '</strong>' + icon('chevronRight') + '</button>'
    ).join('');
    return '<div class="home-blueprint">' +
      '<header class="bp-top"><div class="bp-logo"><span>MJT</span><small>SITE DESK</small></div><div class="bp-top-right"><span class="bp-date">26 DEC 2026</span><button class="bp-account" type="button" data-action="show-login" aria-label="Preview login screen">' + icon('user') + '</button></div></header>' +
      homeSearchForm('bp-search', 'SEARCH MATERIAL OR BRAND') +
      '<section class="bp-hero"><div class="bp-hero-meta"><span>RATE SHEET / REV. 01</span><span>DEMO DATA</span></div>' +
      '<span class="bp-kicker">BUILDING MATERIALS · LOCAL SUPPLY</span><h1>MATERIALS.<br>RATES.<br><span>ONE DESK.</span></h1>' +
      '<p>Clear unit rates and daily availability for your site — built for enquiries, not checkout.</p>' +
      '<div class="bp-hero-actions"><button class="bp-btn" type="button" data-action="go-tab" data-tab="catalog">OPEN RATE BOARD ' + icon('arrowRight') + '</button><button class="bp-btn bp-btn-ghost" type="button" data-action="open-enquiry">START ENQUIRY</button></div>' +
      '<div class="bp-hero-drawing">' + artSVG('tmt') + '<span class="bp-dim">12 MM / FE 550D</span></div></section>' +
      '<section class="bp-section"><div class="bp-sec-title"><span>01</span><h2>TODAY\'S RATE BOARD</h2><i></i></div>' +
      '<div class="bp-board"><div class="bp-board-head"><span>#</span><span>MATERIAL</span><span>RATE</span><span></span></div>' + board + '</div>' +
      '<button class="bp-more" type="button" data-action="go-tab" data-tab="catalog">VIEW FULL CATALOGUE ' + icon('arrowRight') + '</button></section>' +
      '<section class="bp-section"><div class="bp-sec-title"><span>02</span><h2>INDEX / CATEGORIES</h2><i></i></div><div class="bp-cats">' + cats + '</div></section>' +
      '<section class="bp-bulk"><span class="bp-bulk-tag">BULK / SITE SUPPLY</span><h3>FULL TRUCKLOAD?<br>GET A WRITTEN QUOTE.</h3><button class="bp-btn" type="button" data-action="open-enquiry">BUILD LIST ' + icon('arrowRight') + '</button></section>' +
      '<div class="demo-footnote bp-note">FIG. 01 — DESIGN PREVIEW / DUMMY RATES / GST EXTRA AS APPLICABLE.</div></div>';
  }

  function homeBazaar() {
    const cats = categories.map((c, i) =>
      '<button class="bz-cat" type="button" data-action="go-category" data-cat="' + c.id + '"><span class="bz-cat-ic bz-tone-' + i + '">' + icon(c.icon) + '</span><span class="bz-cat-name">' + esc(c.short) + '</span></button>'
    ).join('');
    const trust = [
      ['shield', 'Genuine brands', 'Trusted names only'],
      ['file', 'GST billed', 'Transparent pricing'],
      ['truck', 'Bulk supply', 'For every site']
    ].map((t) => '<div class="bz-trust-item"><span>' + icon(t[0]) + '</span><strong>' + t[1] + '</strong><small>' + t[2] + '</small></div>').join('');
    return '<div class="home-bazaar">' +
      '<header class="bz-top"><div><div class="bz-hi">Namaste, Ramesh <span>👋</span></div><div class="bz-sub">What do you need for your site?</div></div>' +
      '<button class="bz-avatar" type="button" data-action="show-login" aria-label="Preview login screen">RK</button></header>' +
      homeSearchForm('bz-search', 'Search cement, TMT, putty…') +
      '<section class="bz-hero"><div class="bz-hero-copy"><span class="bz-hero-pill">✦ Everything for your build</span><h1>Strong materials.<br>Right rates.</h1><p>Genuine brands for your home or site — request a quote in a few taps.</p>' +
      '<button class="bz-cta" type="button" data-action="go-tab" data-tab="catalog">Shop materials ' + icon('arrowRight') + '</button></div>' +
      '<div class="bz-hero-art"><div class="bz-hero-art-a">' + artSVG('cement') + '</div><div class="bz-hero-art-b">' + artSVG('bucket') + '</div></div><div class="bz-hero-blob"></div></section>' +
      '<section class="bz-section"><div class="bz-sec-head"><h2>Browse categories</h2><button type="button" data-action="go-tab" data-tab="catalog">See all</button></div><div class="bz-cats">' + cats + '</div></section>' +
      '<section class="bz-section"><div class="bz-sec-head"><h2>Popular picks</h2><button type="button" data-action="go-tab" data-tab="catalog">View all</button></div><div class="bz-grid">' + featured.slice(0, 4).map(productCard).join('') + '</div></section>' +
      '<section class="bz-bulk"><div><span class="bz-bulk-badge">BULK ORDER?</span><h3>Building a whole floor?</h3><p>Share your material list and we\'ll prepare a quote.</p></div>' +
      '<button type="button" data-action="open-enquiry">' + icon('file') + ' Start list</button></section>' +
      '<section class="bz-trust">' + trust + '</section>' +
      '<div class="demo-footnote">Design preview · Dummy catalogue, prices & GST only.</div></div>';
  }

  function homeContractor() {
    const tickerItems = ['OPC 53 · ₹405/BAG', 'TMT 12 MM · ₹64/KG', 'RED BRICKS · ₹9/PCS', 'M-SAND · ₹1,650/TONNE', 'AAC BLOCK · ₹52/PCS'];
    const ticker = tickerItems.map((t) => '<span>' + t + '</span><i>✦</i>').join('');
    const cats = categories.map((c) =>
      '<button class="ct-cat" type="button" data-action="go-category" data-cat="' + c.id + '">' + icon(c.icon) + '<span>' + esc(c.short).toUpperCase() + '</span></button>'
    ).join('');
    return '<div class="home-contractor">' +
      '<header class="ct-top"><div class="ct-logo">MJT<span>TRADERS</span></div><div class="ct-top-right"><span class="ct-live"><i></i>RATES LIVE</span><button class="ct-icon-btn" type="button" data-action="show-login" aria-label="Preview login screen">' + icon('user') + '</button></div></header>' +
      '<div class="ct-greeting"><span>GOOD MORNING, RAMESH</span><h1>WHAT\'S ON<br>YOUR <em>SITE?</em></h1></div>' +
      homeSearchForm('ct-search', 'SEARCH MATERIALS') +
      '<div class="ct-ticker"><div class="ct-ticker-track">' + ticker + ticker + '</div></div>' +
      '<section class="ct-actions"><button class="ct-action ct-action-primary" type="button" data-action="go-tab" data-tab="catalog"><span class="ct-action-kicker">BROWSE</span><strong>RATE<br>BOARD</strong><span class="ct-action-arrow">' + icon('arrowRight') + '</span></button>' +
      '<div class="ct-action-stack"><button class="ct-action ct-action-dark" type="button" data-action="open-enquiry"><span class="ct-action-kicker">READY TO BUILD</span><strong>NEW ENQUIRY</strong></button>' +
      '<a class="ct-action ct-action-wa" href="' + waLink('Namaste, I want to discuss materials for my site.') + '" target="_blank" rel="noopener">' + icon('whatsapp') + ' WHATSAPP US</a></div></section>' +
      '<section class="ct-section"><div class="ct-sec-head"><h2>SHOP BY TRADE</h2><span>06 CATEGORIES</span></div><div class="ct-cats">' + cats + '</div></section>' +
      '<section class="ct-section"><div class="ct-sec-head"><h2>FAST MOVERS</h2><span>UPDATED TODAY</span></div><div class="ct-list">' + featured.slice(0, 4).map(productCard).join('') + '</div></section>' +
      '<section class="ct-bulk"><div class="ct-stripes"></div><div class="ct-bulk-inner"><span>BULK SUPPLY</span><h3>FULL SITE?<br>LET\'S TALK.</h3><button class="ct-btn" type="button" data-action="open-enquiry">BUILD ENQUIRY ' + icon('arrowRight') + '</button></div></section>' +
      '<div class="demo-footnote ct-note">DEMO PREVIEW // DUMMY CATALOGUE, RATES & GST.</div></div>';
  }

  function homeIvory() {
    const cats = categories.map((c, i) =>
      '<button class="iv-cat" type="button" data-action="go-category" data-cat="' + c.id + '"><span class="iv-cat-no">' + String(i + 1).padStart(2, '0') + '</span><span class="iv-cat-main"><strong>' + esc(c.name) + '</strong><small>' + esc(c.blurb) + '</small></span>' + icon('arrowRight') + '</button>'
    ).join('');
    return '<div class="home-ivory">' +
      '<header class="iv-top"><button class="iv-account" type="button" data-action="show-login" aria-label="Preview login screen">' + icon('user') + '</button>' +
      '<div class="iv-wordmark"><span class="iv-hi">माँ जगदम्बा</span><span class="iv-en">MAA JAGDAMBA TRADERS</span></div>' +
      '<button class="iv-search-link" type="button" data-action="go-tab" data-tab="catalog" aria-label="Search catalogue">' + icon('search') + '</button></header>' +
      '<section class="iv-hero"><span class="iv-eyebrow">BUILDING MATERIALS · FOR EVERY SITE</span><h1>Materials for a home <em>that lasts.</em></h1>' +
      '<p>Handpicked cement, steel, bricks and finishes — with clear rates and considered advice for your project.</p>' +
      '<div class="iv-hero-actions"><button class="iv-btn" type="button" data-action="go-tab" data-tab="catalog">Explore the collection ' + icon('arrowRight') + '</button><button class="iv-link" type="button" data-action="open-enquiry">Request a quote</button></div>' +
      '<div class="iv-hero-art">' + artSVG('cement') + artSVG('bricks') + '</div></section>' +
      '<div class="iv-rule"></div>' +
      '<section class="iv-cats"><div class="iv-sec-head"><span>01</span><h2>Browse by material</h2></div>' + cats + '</section>' +
      '<div class="iv-rule"></div>' +
      '<section class="iv-feature"><div class="iv-sec-head"><span>02</span><h2>This week\'s selection</h2></div><div class="iv-feature-grid">' + [findProduct('p1'), findProduct('p8'), findProduct('p5')].map(productCard).join('') + '</div>' +
      '<button class="iv-text-link" type="button" data-action="go-tab" data-tab="catalog">View all materials ' + icon('arrowRight') + '</button></section>' +
      '<section class="iv-quote"><span class="iv-eyebrow light">CONSIDERED QUOTATIONS</span><h3>Planning a project?<br>Share your list.</h3><p>Tell us what you need and where it\'s going. We\'ll prepare a clear, GST-separated quotation for your review.</p>' +
      '<button class="iv-btn iv-btn-light" type="button" data-action="open-enquiry">Start a material list ' + icon('arrowRight') + '</button></section>' +
      '<section class="iv-contact"><div><span class="iv-eyebrow">VISIT OR CALL</span><h3>We\'re here, six to eight.</h3><p>' + esc(business.hours) + '</p></div>' +
      '<div class="iv-contact-links"><a href="tel:' + business.phones[0] + '">' + icon('phone') + ' 9798246752</a><a href="tel:' + business.phones[1] + '">' + icon('phone') + ' 9905401595</a><a href="' + waLink('Namaste, I would like to ask about materials.') + '" target="_blank" rel="noopener">' + icon('whatsapp') + ' WhatsApp us</a></div></section>' +
      '<div class="demo-footnote iv-note">Design preview · Dummy catalogue, rates & GST only.</div></div>';
  }

  /* ---------- catalogue ---------- */
  function filteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = products.filter((p) => {
      if (state.category !== 'All' && p.category !== state.category) return false;
      if (!q) return true;
      return [p.name, p.shortName, p.brand, p.pack, p.description].join(' ').toLowerCase().includes(q);
    });
    if (state.sort === 'price-asc') list = list.slice().sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') list = list.slice().sort((a, b) => b.price - a.price);
    if (state.sort === 'name') list = list.slice().sort((a, b) => a.shortName.localeCompare(b.shortName));
    return list;
  }

  function catalogResultsHTML() {
    const list = filteredProducts();
    const sorts = [['popular', 'Popular'], ['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low'], ['name', 'Name A–Z']];
    const options = sorts.map((s) => '<option value="' + s[0] + '"' + (state.sort === s[0] ? ' selected' : '') + '>' + s[1] + '</option>').join('');
    const toolbar = '<div class="cat-toolbar"><span><strong>' + list.length + '</strong> material' + (list.length === 1 ? '' : 's') + ' found</span>' +
      '<label class="cat-sort">Sort <select id="cat-sort" aria-label="Sort catalogue">' + options + '</select></label></div>';
    const grid = list.length
      ? '<div class="cat-grid grid-' + theme + '">' + list.map(productCard).join('') + '</div>'
      : '<div class="empty-state"><div class="empty-icon">' + icon('search') + '</div><h3>No materials found</h3><p>Try a different search or browse all categories.</p><button class="primary-btn" type="button" data-action="reset-filters">Clear search & filters</button></div>';
    return toolbar + grid +
      '<div class="demo-footnote">Demo catalogue' + (state.search ? ' · Search: “' + esc(state.search) + '”' : '') + ' · Prices exclude GST · Stock is dummy data.</div>';
  }

  function renderCatalog() {
    const chips = [{ id: 'All', label: 'All' }].concat(categories.map((c) => ({ id: c.id, label: c.short }))).map((c) =>
      '<button class="cat-chip' + (state.category === c.id ? ' active' : '') + '" type="button" data-action="filter-category" data-cat="' + c.id + '">' + esc(c.label) + '</button>'
    ).join('');
    return '<div class="page catalog-page catalog-' + theme + '">' +
      '<header class="page-head"><div><span class="eyebrow">Catalogue</span><h1>All materials</h1><p class="page-sub">Unit rates with GST extra · dummy data</p></div>' +
      '<button class="head-enq" type="button" data-action="open-enquiry" aria-label="Open enquiry list">' + icon('list') + (cartCount() ? '<span class="head-badge">' + cartCount() + '</span>' : '') + '</button></header>' +
      '<div class="cat-search">' + icon('search') + '<input id="catalog-search" type="search" placeholder="Search materials or brands" value="' + esc(state.search) + '" aria-label="Search catalogue" autocomplete="off">' +
      '<button type="button" class="cat-search-clear' + (state.search ? '' : ' hide') + '" data-action="clear-search" aria-label="Clear search">' + icon('x') + '</button></div>' +
      '<div class="cat-chips" role="group" aria-label="Filter by category">' + chips + '</div>' +
      '<div id="catalog-results">' + catalogResultsHTML() + '</div></div>';
  }

  function updateCatalogResults() {
    const box = document.getElementById('catalog-results');
    if (box) box.innerHTML = catalogResultsHTML();
  }

  /* ---------- my inquiries ---------- */
  function inquiryCard(inq) {
    const t = quoteTotals(inq);
    const summary = inq.items.map((l) => {
      const p = findProduct(l.productId);
      return p ? p.shortName + ' × ' + l.qty : '';
    }).filter(Boolean).join(' · ');
    const total = inq.kind === 'quotation'
      ? '<div class="inq-total"><span>Quotation total</span><strong>' + inr(t.total) + ' <small>incl. GST</small></strong></div>'
      : '<div class="inq-total pending"><span>Quotation</span><strong>In preparation</strong></div>';
    const issued = inq.status === 'Quotation Issued';
    return '<button class="inq-card' + (issued ? ' is-issued' : ' is-submitted') + '" type="button" data-action="open-inquiry" data-id="' + esc(inq.id) + '">' +
      '<div class="inq-top"><span class="inq-id">' + esc(inq.id) + '</span><span class="status-pill ' + (issued ? 'ok' : 'warn') + '">' + esc(inq.status) + '</span></div>' +
      '<div class="inq-items">' + esc(summary) + '</div>' +
      '<div class="inq-meta">' + icon('pin') + ' ' + esc(inq.delivery) + ' <span>·</span> ' + esc(inq.date) + '</div>' +
      total + '<span class="inq-open">View details ' + icon('chevronRight') + '</span></button>';
  }

  function renderInquiries() {
    return '<div class="page inquiries-page inquiries-' + theme + '">' +
      '<header class="page-head"><div><span class="eyebrow">My Inquiries</span><h1>Requests &<br>quotations</h1><p class="page-sub">' + state.inquiries.length + ' demo records · tap to track status</p></div>' +
      '<button class="head-enq" type="button" data-action="open-enquiry" aria-label="Start a new enquiry">' + icon('plus') + '</button></header>' +
      '<div class="inq-list">' + state.inquiries.map(inquiryCard).join('') + '</div>' +
      '<div class="demo-footnote">Demo records · QTN-YYYY-NNNN numbering, revisions -R1/-R2 and 7-day validity are provisional.</div></div>';
  }

  /* ---------- profile & content menu ---------- */
  function menuRow(iconName, title, sub, attrs, extraClass) {
    return '<button class="menu-row' + (extraClass ? ' ' + extraClass : '') + '" type="button" ' + attrs + '>' +
      '<span class="menu-ic">' + icon(iconName) + '</span><span class="menu-text"><strong>' + title + '</strong><small>' + sub + '</small></span>' + icon('chevronRight') + '</button>';
  }

  function renderProfile() {
    const contentMenu = [
      ['about', 'building', 'About Us', 'Who we are & what we supply'],
      ['gallery', 'grid', 'Gallery', 'Shop & stock photos (dummy)'],
      ['delivery', 'truck', 'Delivery Information', 'How delivery is confirmed'],
      ['faq', 'info', 'FAQ', 'Answers before you enquire'],
      ['contact', 'phone', 'Contact', 'Call, WhatsApp & hours']
    ].map((m) => menuRow(m[1], m[2], m[3], 'data-action="content" data-key="' + m[0] + '"')).join('');
    return '<div class="page profile-page profile-' + theme + '">' +
      '<header class="profile-head"><div class="profile-avatar">RK</div><div><span class="eyebrow">My account</span><h1>Ramesh Kumar</h1><p>+91 98765 43210 · ramesh@example.com</p></div></header>' +
      '<div class="demo-banner">' + icon('info') + '<span>Demo profile · logged in with dummy customer data.</span></div>' +
      '<section class="profile-group"><h3>Account</h3>' +
      menuRow('lock', 'Preview login screen', 'See the login & register design', 'data-action="show-login"') +
      menuRow('file', 'My Inquiries & quotations', state.inquiries.length + ' request' + (state.inquiries.length === 1 ? '' : 's') + ' in this demo', 'data-action="open-inquiries"') +
      '</section>' +
      '<section class="profile-group"><h3>Information</h3>' + contentMenu + '</section>' +
      '<section class="profile-group"><h3>Legal & privacy</h3>' +
      menuRow('shield', 'Privacy Policy', 'Draft placeholder for owner approval', 'data-action="content" data-key="privacy"') +
      menuRow('file', 'Terms of Use', 'Draft placeholder for owner approval', 'data-action="content" data-key="terms"') +
      '</section>' +
      '<section class="profile-group"><h3>Account actions</h3>' +
      menuRow('trash', 'Delete my account', 'Request anonymisation of your profile', 'data-action="delete-account"', 'danger') +
      '</section>' +
      '<div class="demo-footnote">Design preview v0.1 · Dummy data only · No live account or payment.</div></div>';
  }

  /* ---------- overlay sheets ---------- */
  function backdrop() {
    return '<div class="sheet-backdrop" data-action="close-sheet"></div>';
  }
  function closeBtn() {
    return '<button class="icon-btn sheet-x" type="button" data-action="close-sheet" aria-label="Close">' + icon('x') + '</button>';
  }

  function productOverlay(p) {
    const existing = state.enquiry.find((l) => l.productId === p.id);
    const qty = state.sheetQty;
    const addable = canAdd(p);
    const wa = waLink('Namaste, I want to ask about ' + p.name + ' (' + p.pack + ').');
    const specs = p.specs.map((s) => '<div class="spec-item"><span>' + esc(s[0]) + '</span><strong>' + esc(s[1]) + '</strong></div>').join('');
    return backdrop() +
      '<section class="sheet product-sheet" role="dialog" aria-modal="true" aria-label="' + esc(p.name) + '">' +
      '<div class="product-sheet-art art-tint-' + p.category + '">' + (p.tag ? '<span class="p-flag">' + esc(p.tag) + '</span>' : '') +
      '<button class="icon-btn sheet-x art-x" type="button" data-action="close-sheet" aria-label="Close">' + icon('x') + '</button>' + artSVG(p.art) + '</div>' +
      '<div class="sheet-body product-sheet-body">' +
      '<div class="p-brand">' + esc(p.brand) + ' · ' + esc(p.pack) + '</div><h2 class="sheet-title">' + esc(p.name) + '</h2>' +
      '<div class="p-price-line"><span class="sheet-price">' + inr(p.price) + '</span><span class="sheet-unit">/ ' + esc(p.unit) + ' <small>+ GST extra</small></span></div>' +
      '<div class="sheet-status">' + statusPill(p) + (p.bulk ? '<span class="bulk-tag">Bulk supply available</span>' : '') + '<span class="updated">Updated ' + esc(p.updated) + '</span></div>' +
      '<p class="sheet-desc">' + esc(p.description) + '</p>' +
      '<div class="spec-grid">' + specs + '</div>' +
      (existing ? '<div class="in-enquiry-note">' + icon('check') + ' Already in your enquiry list (' + existing.qty + ' ' + esc(p.unit) + (existing.qty === 1 ? '' : 's') + ')</div>' : '') +
      (addable
        ? '<div class="qty-row"><span class="qty-label">Quantity</span><div class="stepper"><button type="button" data-action="sheet-minus"' + (qty <= 1 ? ' disabled' : '') + ' aria-label="Decrease quantity">' + icon('minus') + '</button>' +
          '<span id="sheet-qty">' + qty + '</span><button type="button" data-action="sheet-plus" aria-label="Increase quantity">' + icon('plus') + '</button></div></div>' +
          '<div class="sheet-actions"><button class="primary-btn" type="button" data-action="sheet-add">' + icon('list') + ' ' + (existing ? 'Update enquiry' : 'Add to enquiry') + ' · ' + inr(p.price * qty) + '</button>' +
          '<a class="secondary-btn" href="' + wa + '" target="_blank" rel="noopener">' + icon('whatsapp') + ' Ask on WhatsApp</a></div>'
        : '<div class="unavailable-note">' + icon('info') + ' This item is currently ' + esc(p.availability.toLowerCase()) + '. Message us on WhatsApp for the next stock update.</div>' +
          '<div class="sheet-actions"><a class="primary-btn" href="' + wa + '" target="_blank" rel="noopener">' + icon('whatsapp') + ' Ask on WhatsApp</a></div>') +
      '<p class="sheet-note">Demo product · Price excludes GST; actual GST rate is confirmed on the quotation. Stock is dummy data.</p>' +
      '</div></section>';
  }

  function enquiryItemsHTML() {
    const rows = state.enquiry.map((line) => {
      const p = findProduct(line.productId);
      if (!p) return '';
      return '<div class="enq-item"><div class="enq-thumb art-tint-' + p.category + '">' + artSVG(p.art) + '</div>' +
        '<div class="enq-info"><strong>' + esc(p.shortName) + '</strong><small>' + esc(p.pack) + ' · ' + inr(p.price) + '/' + esc(p.unit) + '</small>' +
        '<div class="enq-controls"><div class="stepper small"><button type="button" data-action="enq-minus" data-id="' + p.id + '"' + (line.qty <= 1 ? ' disabled' : '') + ' aria-label="Decrease ' + esc(p.shortName) + ' quantity">' + icon('minus') + '</button>' +
        '<span>' + line.qty + '</span><button type="button" data-action="enq-plus" data-id="' + p.id + '" aria-label="Increase ' + esc(p.shortName) + ' quantity">' + icon('plus') + '</button></div>' +
        '<span class="enq-line-total">' + inr(p.price * line.qty) + '</span>' +
        '<button class="remove-btn" type="button" data-action="enq-remove" data-id="' + p.id + '" aria-label="Remove ' + esc(p.shortName) + '">' + icon('trash') + '</button></div></div></div>';
    }).join('');
    return '<div class="enq-items">' + rows + '</div>' +
      '<div class="enq-total-row"><span>Estimated subtotal <small>excl. GST</small></span><strong>' + inr(cartSubtotal()) + '</strong></div>';
  }

  function enquirySummaryLine() {
    return cartCount() + ' unit' + (cartCount() === 1 ? '' : 's') + ' across ' + state.enquiry.length + ' material' + (state.enquiry.length === 1 ? '' : 's') + ' · prices exclude GST';
  }

  function enquiryOverlay() {
    const empty = state.enquiry.length === 0;
    let body;
    if (empty) {
      body = '<div class="empty-state"><div class="empty-icon">' + icon('list') + '</div><h3>Your list is empty</h3>' +
        '<p>Browse the catalogue and add the materials you need. We\'ll prepare a quotation — no payment is taken here.</p>' +
        '<button class="primary-btn" type="button" data-action="go-tab" data-tab="catalog">Browse materials</button></div>';
    } else {
      body = '<div id="enq-items-wrap">' + enquiryItemsHTML() + '</div>' +
        '<div class="field-block"><label for="enq-delivery">Delivery location <span>*</span></label><textarea id="enq-delivery" rows="2" placeholder="Area, landmark or site address">' + esc(state.delivery) + '</textarea><p class="field-error" id="enq-error"></p></div>' +
        '<div class="field-block"><label for="enq-notes">Notes for staff <small>(optional)</small></label><textarea id="enq-notes" rows="2" placeholder="Delivery timing, site access, brand preference…">' + esc(state.notes) + '</textarea></div>' +
        '<button class="primary-btn full" type="button" data-action="submit-enquiry">Send quotation request ' + icon('arrowRight') + '</button>' +
        '<p class="sheet-note">No payment is collected in the app. Staff will confirm availability, delivery charges and GST, then share your quotation.</p>';
    }
    return backdrop() +
      '<section class="sheet enquiry-sheet" role="dialog" aria-modal="true" aria-label="Enquiry list">' +
      '<div class="sheet-grab"></div>' +
      '<div class="sheet-head"><div><span class="sheet-eyebrow">Request a quotation</span><h2>Your enquiry list</h2>' +
      '<p id="enq-summary">' + (empty ? 'Add materials to request a quote.' : enquirySummaryLine()) + '</p></div>' + closeBtn() + '</div>' +
      '<div class="sheet-body">' + body + '</div></section>';
  }

  function inquiryOverlay(inq) {
    const t = quoteTotals(inq);
    const hasQuote = inq.kind === 'quotation' && inq.gstRate != null;
    const timeline = inq.timeline.map((step) =>
      '<div class="tl-step' + (step.done ? ' done' : '') + '"><span class="tl-dot">' + (step.done ? icon('check') : '') + '</span><div><strong>' + esc(step.label) + '</strong><small>' + esc(step.note) + '</small></div></div>'
    ).join('');
    const lines = inq.items.map((l) => {
      const p = findProduct(l.productId);
      if (!p) return '';
      return '<div class="q-line"><div><strong>' + esc(p.shortName) + '</strong><small>' + l.qty + ' ' + esc(p.unit) + (l.qty === 1 ? '' : 's') + ' × ' + inr(p.price) + '</small></div><span>' + inr(p.price * l.qty) + '</span></div>';
    }).join('');
    const quoteBlock = hasQuote
      ? '<div class="quote-doc"><div class="quote-doc-head"><div><span>Quotation</span><strong>' + esc(inq.id) + '</strong></div><span class="quote-stamp">DEMO</span></div>' +
        '<div class="q-lines">' + lines + '</div>' +
        '<div class="q-totals"><div><span>Subtotal</span><span>' + inr(t.sub) + '</span></div><div><span>GST @ ' + inq.gstRate + '% (demo)</span><span>' + inr(t.gst) + '</span></div><div class="q-grand"><span>Total incl. GST</span><span>' + inr(t.total) + '</span></div></div>' +
        '<div class="q-validity">' + icon('clock') + ' Valid until ' + esc(inq.validUntil) + ' · 7-day demo validity</div></div>'
      : '<div class="quote-pending">' + icon('clock') + '<div><strong>Quotation in preparation</strong><p>Staff are reviewing availability, delivery and GST for your list. The quotation will appear here once issued in the live app.</p></div></div>';
    const actions = '<div class="sheet-actions">' +
      (hasQuote ? '<button class="primary-btn" type="button" data-action="toast" data-message="Demo quotation PDF — live download will be available with issued quotations.">' + icon('download') + ' Download quotation (demo)</button>' : '') +
      '<a class="secondary-btn" href="' + waLink('Namaste, I want to follow up on ' + inq.id + '.') + '" target="_blank" rel="noopener">' + icon('whatsapp') + ' Ask on WhatsApp</a></div>';
    return backdrop() +
      '<section class="sheet inquiry-sheet" role="dialog" aria-modal="true" aria-label="' + esc(inq.id) + '">' +
      '<div class="sheet-grab"></div>' +
      '<div class="sheet-head"><div><span class="sheet-eyebrow">' + (hasQuote ? 'Your quotation' : 'Your inquiry') + '</span><h2>' + esc(inq.id) + '</h2><p>' + esc(inq.status) + ' · ' + esc(inq.date) + '</p></div>' + closeBtn() + '</div>' +
      '<div class="sheet-body"><div class="timeline">' + timeline + '</div>' +
      '<div class="sheet-card"><h4>Requested materials</h4>' + lines +
      (hasQuote ? '' : '<div class="inq-delivery-note">' + icon('pin') + ' Delivery: ' + esc(inq.delivery) + '</div>') + '</div>' +
      quoteBlock + actions +
      '<p class="sheet-note">' + esc(inq.message) + ' · Demo record only; numbering, GST and validity are provisional.</p>' +
      '</div></section>';
  }

  /* ---------- content pages (placeholder copy for owner approval) ---------- */
  const CONTENT = {
    about: {
      eyebrow: 'About us',
      title: 'A local name in building materials',
      html: '<p class="lead">Maa Jagdamba Traders supplies cement, steel, bricks, sand and finishing materials to homeowners, contractors and builders.</p>' +
        '<p>This is placeholder content for the design preview. The owner\'s approved business story, shop photos and service details will replace it before launch.</p>' +
        '<div class="content-facts"><div><span>Open all week</span><strong>6:00 am – 9:00 pm</strong><small>Monday to Sunday</small></div><div><span>Call or WhatsApp</span><strong>9798246752</strong><small>Also 9905401595</small></div></div>' +
        '<p class="draft-note">Placeholder content — owner approval needed before launch.</p>'
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Materials & brands',
      html: '<p class="lead">A glimpse of the materials we keep for homes and sites.</p>' +
        '<div class="gallery-grid">' +
        [['cement', 'cement', 'Cement & OPC bags'], ['tmt', 'tmt', 'TMT reinforcement bars'], ['bricks', 'bricks', 'Clay bricks & AAC blocks'], ['bucket', 'waterproofing', 'Waterproofing & coatings'], ['sand', 'sand', 'Sand & aggregates'], ['aac', 'bricks', 'Blocks for every wall']].map((g) =>
          '<figure class="gallery-tile art-tint-' + g[1] + '">' + artSVG(g[0]) + '<figcaption>' + g[2] + '</figcaption></figure>'
        ).join('') + '</div>' +
        '<p class="draft-note">Dummy illustrations for preview — real shop and stock photos will be added before launch.</p>'
    },
    delivery: {
      eyebrow: 'Delivery information',
      title: 'From our counter to your site',
      html: '<p class="lead">Delivery is arranged around your site and confirmed by staff with your quotation.</p>' +
        '<ul class="content-list"><li><strong>Share your location.</strong> Add the delivery area, landmark and site access notes in each enquiry.</li>' +
        '<li><strong>Bulk loads are quoted clearly.</strong> Sand, aggregate, bricks and cement loads are priced per trip or tonne on the quotation.</li>' +
        '<li><strong>Charges are confirmed before supply.</strong> Delivery charges may be shown as a line item or marked “to be confirmed” by staff.</li></ul>' +
        '<p class="draft-note">Placeholder copy — actual delivery areas, charges and timelines need owner confirmation.</p>'
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Good to know before you enquire',
      html: '<details open><summary>How do I get a price?</summary><p>Add products to your enquiry list, enter your delivery location and submit. Staff review the list and share a quotation with you.</p></details>' +
        '<details><summary>Are prices inclusive of GST?</summary><p>No. Prices are shown per unit and GST is added separately on the quotation. Actual GST rates are confirmed before real quotations are issued.</p></details>' +
        '<details><summary>Can I pay through the app?</summary><p>No payment is collected in this demo. The current MVP scope has no online checkout or payment gateway.</p></details>' +
        '<details><summary>How current is stock?</summary><p>Staff update availability as stock moves — available, limited stock, out of stock or coming soon. Each product shows when it was last updated; quantities are not promised live.</p></details>' +
        '<details><summary>How long is a quotation valid?</summary><p>The provisional demo validity is 7 calendar days, unless staff mention otherwise on your quotation.</p></details>' +
        '<p class="draft-note">Demo answers — final wording to be approved by the owner.</p>'
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Talk to Maa Jagdamba Traders',
      html: '<div class="contact-tiles">' +
        '<a class="contact-tile" href="tel:' + business.phones[0] + '"><span>' + icon('phone') + '</span><div><small>Call</small><strong>9798246752</strong></div></a>' +
        '<a class="contact-tile" href="tel:' + business.phones[1] + '"><span>' + icon('phone') + '</span><div><small>Also call</small><strong>9905401595</strong></div></a>' +
        '<a class="contact-tile wa" href="' + waLink('Namaste, I would like to ask about materials.') + '" target="_blank" rel="noopener"><span>' + icon('whatsapp') + '</span><div><small>WhatsApp</small><strong>9798246752</strong></div></a>' +
        '<div class="contact-tile"><span>' + icon('clock') + '</span><div><small>Hours</small><strong>6 am – 8 pm</strong></div></div></div>' +
        '<div class="content-facts"><div><span>Store address & map pin</span><strong>To be added</strong><small>The owner will supply the shop address and Google Maps location.</small></div></div>' +
        '<p class="draft-note">Placeholder contact page — address, email and map pin will be added before launch.</p>'
    },
    privacy: {
      eyebrow: 'Draft for owner approval',
      title: 'Privacy Policy',
      html: '<p class="lead">This is a short placeholder draft for the design preview — not final legal text.</p>' +
        '<h4>What we collect</h4><p>Name, phone number, optional email, your enquiry details and quotation records when you register and use the app.</p>' +
        '<h4>How it is used</h4><p>To manage your account, prepare and share quotations, respond to inquiries and keep business records. No advertising trackers are planned for the MVP.</p>' +
        '<h4>Retention & deletion</h4><p>Records are proposed to be retained for 24 months. You can delete your account inside the app; the profile is anonymised while required business records are kept.</p>' +
        '<h4>Contact</h4><p>Privacy and grievance requests go to the business owner via the business phone numbers. A business email will be added before launch.</p>' +
        '<p class="draft-note">Draft placeholder — legal review and owner approval required before launch.</p>'
    },
    terms: {
      eyebrow: 'Draft for owner approval',
      title: 'Terms of Use',
      html: '<p class="lead">Placeholder terms for the design preview — not final legal terms.</p>' +
        '<ul class="content-list"><li>Product prices are indicative demo rates shown per unit; GST is added separately and confirmed on the quotation.</li>' +
        '<li>Quotations are provisional in this demo, use <strong>QTN-YYYY-NNNN</strong> numbering with <strong>-R1/-R2</strong> revisions, and are valid for 7 calendar days unless stated otherwise.</li>' +
        '<li>Submitting an enquiry is a request for a quotation — it is not an order or payment.</li>' +
        '<li>Stock availability and content may change; staff confirm details before supply.</li></ul>' +
        '<p class="draft-note">Draft placeholder — actual terms, GST rates and validity require owner/CA approval before launch.</p>'
    }
  };

  function contentOverlay(key) {
    const c = CONTENT[key] || CONTENT.about;
    return backdrop() +
      '<section class="sheet content-sheet" role="dialog" aria-modal="true" aria-label="' + esc(c.title) + '">' +
      '<div class="sheet-grab"></div>' +
      '<div class="sheet-head"><div><span class="sheet-eyebrow">' + esc(c.eyebrow) + '</span><h2>' + esc(c.title) + '</h2></div>' + closeBtn() + '</div>' +
      '<div class="sheet-body content-body">' + c.html + '</div></section>';
  }

  function deleteOverlay() {
    return backdrop() +
      '<section class="sheet delete-sheet" role="dialog" aria-modal="true" aria-label="Delete my account">' +
      '<div class="sheet-grab"></div>' +
      '<div class="sheet-head"><div><span class="sheet-eyebrow">Account</span><h2>Delete my account?</h2></div>' + closeBtn() + '</div>' +
      '<div class="sheet-body">' +
      '<div class="delete-warning">' + icon('trash') + '<div><strong>This is a demo confirmation screen.</strong><p>In the live app, deleting your account signs you out and anonymises your profile. Inquiry and quotation records are retained for 24 months as business records, as described in the Privacy Policy.</p></div></div>' +
      '<div class="sheet-actions"><button class="primary-btn danger" type="button" data-action="confirm-delete">Delete my account (demo)</button>' +
      '<button class="secondary-btn" type="button" data-action="close-sheet">Keep my account</button></div>' +
      '<p class="sheet-note">No account data is changed in this design preview.</p>' +
      '</div></section>';
  }

  function loginOverlay() {
    const mode = state.loginMode === 'register' ? 'register' : 'login';
    const isLogin = mode === 'login';
    return backdrop() +
      '<section class="sheet login-sheet' + (isLogin ? '' : ' is-register') + '" role="dialog" aria-modal="true" aria-label="Customer login preview">' +
      '<div class="login-top"><div class="login-logo">माँ</div><button class="icon-btn" type="button" data-action="close-sheet" aria-label="Close login preview">' + icon('x') + '</button></div>' +
      '<span class="sheet-eyebrow">Maa Jagdamba Traders</span>' +
      '<h2>' + (isLogin ? 'Welcome back.' : 'Create your account.') + '</h2>' +
      '<p class="login-sub">' + (isLogin ? 'Log in to browse products, prices, availability and your quotations.' : 'Register to request quotations and track them in one place.') + '</p>' +
      '<div class="login-tabs" role="tablist"><button type="button" class="' + (isLogin ? 'active' : '') + '" data-action="login-mode" data-mode="login">Log in</button><button type="button" class="' + (!isLogin ? 'active' : '') + '" data-action="login-mode" data-mode="register">Register</button></div>' +
      '<form class="login-form" data-form="' + mode + '" novalidate>' +
      (!isLogin ? '<label>Full name<input type="text" value="Ramesh Kumar" autocomplete="name"></label>' : '') +
      '<label>' + (isLogin ? 'Phone or email' : 'Phone number') + '<input type="text" value="98765 43210" autocomplete="username"></label>' +
      (!isLogin ? '<label>Email <small>(optional)</small><input type="email" value="ramesh@example.com" autocomplete="email"></label>' : '') +
      '<label>Password<input type="password" value="demo1234" autocomplete="' + (isLogin ? 'current-password' : 'new-password') + '"></label>' +
      (isLogin
        ? '<div class="login-row"><label class="check"><input type="checkbox" checked> Remember me</label><button type="button" class="forgot" data-action="forgot-password">Forgot password?</button></div>'
        : '<label class="check terms-check"><input type="checkbox" checked> I agree to the Terms of Use and Privacy Policy</label>') +
      '<button class="primary-btn full" type="submit">' + (isLogin ? 'Log in to demo' : 'Create demo account') + ' ' + icon('arrowRight') + '</button></form>' +
      '<button class="secondary-btn full login-demo-btn" type="button" data-action="demo-login">Continue with demo account</button>' +
      '<p class="sheet-note">Demo login only — no real account, password or OTP is stored. Customer login is required before viewing catalogue prices in the live app.</p>' +
      '</section>';
  }

  function drawOverlay(keepScroll) {
    if (!state.sheet) { overlay.classList.remove('open'); overlay.innerHTML = ''; return; }
    let prevTop = 0;
    const prevSheet = overlay.querySelector('.sheet');
    if (prevSheet && keepScroll) prevTop = prevSheet.scrollTop;
    let html = '';
    if (state.sheet === 'product') {
      const p = findProduct(state.sheetData && state.sheetData.productId);
      if (!p) { closeSheet(); return; }
      html = productOverlay(p);
    } else if (state.sheet === 'enquiry') html = enquiryOverlay();
    else if (state.sheet === 'inquiry') {
      const inq = state.inquiries.find((x) => x.id === (state.sheetData && state.sheetData.id));
      if (!inq) { closeSheet(); return; }
      html = inquiryOverlay(inq);
    }
    else if (state.sheet === 'content') html = contentOverlay(state.sheetData && state.sheetData.key);
    else if (state.sheet === 'delete') html = deleteOverlay();
    else if (state.sheet === 'login') html = loginOverlay();
    overlay.innerHTML = html;
    overlay.classList.add('open');
    const sheet = overlay.querySelector('.sheet');
    if (sheet && keepScroll) sheet.scrollTop = prevTop;
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  function openSheet(type, data) {
    if (type === 'product') {
      const p = findProduct(data);
      if (!p) return;
      state.sheet = 'product';
      state.sheetData = { productId: data };
      const line = state.enquiry.find((l) => l.productId === data);
      state.sheetQty = line ? line.qty : 1;
    } else if (type === 'inquiry') {
      state.sheet = 'inquiry';
      state.sheetData = { id: data };
    } else if (type === 'content') {
      state.sheet = 'content';
      state.sheetData = { key: data };
    } else if (type === 'login') {
      state.sheet = 'login';
      state.sheetData = null;
      state.loginMode = 'login';
    } else {
      state.sheet = type;
      state.sheetData = null;
    }
    drawOverlay(false);
    renderNav();
  }

  function closeSheet() {
    if (!state.sheet) return;
    state.sheet = null;
    state.sheetData = null;
    drawOverlay(false);
    renderNav();
  }

  function switchTab(tab) {
    if (state.sheet) {
      state.sheet = null;
      state.sheetData = null;
      overlay.classList.remove('open');
      overlay.innerHTML = '';
    }
    state.tab = tab;
    renderScreen(true);
  }

  function goCategory(catId) {
    const valid = categories.some((c) => c.id === catId);
    if (!valid) return;
    if (state.sheet) {
      state.sheet = null;
      state.sheetData = null;
      overlay.classList.remove('open');
      overlay.innerHTML = '';
    }
    state.category = catId;
    state.search = '';
    state.sort = 'popular';
    state.tab = 'catalog';
    renderScreen(true);
  }

  function quickAdd(id) {
    const p = findProduct(id);
    if (!p || !canAdd(p)) return;
    const line = state.enquiry.find((l) => l.productId === id);
    if (line) line.qty += 1;
    else state.enquiry.push({ productId: id, qty: 1 });
    renderScreen(false);
    showToast(p.shortName + ' added to enquiry');
  }

  function refreshProductSheetQty(p) {
    const qtyEl = document.getElementById('sheet-qty');
    if (qtyEl) qtyEl.textContent = String(state.sheetQty);
    const minusBtn = overlay.querySelector('[data-action="sheet-minus"]');
    if (minusBtn) minusBtn.disabled = state.sheetQty <= 1;
    const addBtn = overlay.querySelector('[data-action="sheet-add"]');
    if (addBtn) {
      const existing = state.enquiry.find((l) => l.productId === p.id);
      addBtn.innerHTML = icon('list') + ' ' + (existing ? 'Update enquiry' : 'Add to enquiry') + ' · ' + inr(p.price * state.sheetQty);
    }
  }

  function changeSheetQty(delta) {
    const p = findProduct(state.sheetData && state.sheetData.productId);
    if (!p || !canAdd(p)) return;
    state.sheetQty = Math.max(1, Math.min(999, state.sheetQty + delta));
    refreshProductSheetQty(p);
  }

  function addSheetToEnquiry() {
    const p = findProduct(state.sheetData && state.sheetData.productId);
    if (!p || !canAdd(p)) return;
    const line = state.enquiry.find((l) => l.productId === p.id);
    const wasExisting = Boolean(line);
    if (line) line.qty = state.sheetQty;
    else state.enquiry.push({ productId: p.id, qty: state.sheetQty });
    closeSheet();
    renderScreen(false);
    showToast((wasExisting ? 'Updated ' : 'Added ') + p.shortName + ' in enquiry');
  }

  function changeEnquiryQty(id, delta) {
    const line = state.enquiry.find((l) => l.productId === id);
    if (!line) return;
    line.qty = Math.max(1, Math.min(9999, line.qty + delta));
    refreshEnquirySheet();
  }

  function removeEnquiryItem(id) {
    state.enquiry = state.enquiry.filter((l) => l.productId !== id);
    refreshEnquirySheet();
  }

  function refreshEnquirySheet() {
    if (state.enquiry.length === 0) {
      drawOverlay(true);
    } else {
      const wrap = document.getElementById('enq-items-wrap');
      if (wrap) wrap.innerHTML = enquiryItemsHTML();
      const summary = document.getElementById('enq-summary');
      if (summary) summary.textContent = cartCount() + ' unit' + (cartCount() === 1 ? '' : 's') + ' across ' + state.enquiry.length + ' material' + (state.enquiry.length === 1 ? '' : 's') + ' · prices exclude GST';
    }
    renderScreen(false);
  }

  function submitEnquiry() {
    if (state.enquiry.length === 0) return;
    if (!state.delivery.trim()) {
      const err = document.getElementById('enq-error');
      const field = document.getElementById('enq-delivery');
      if (err) err.textContent = 'Please add a delivery area or landmark.';
      if (field) field.focus();
      return;
    }
    const id = 'INQ-2026-' + String(state.nextInqNo++).padStart(4, '0');
    const inq = {
      id,
      kind: 'inquiry',
      status: 'Submitted',
      date: '26 Dec 2026',
      updated: 'Just now',
      validUntil: null,
      delivery: state.delivery.trim(),
      items: state.enquiry.map((l) => ({ productId: l.productId, qty: l.qty })),
      gstRate: null,
      message: 'Awaiting staff review. We will prepare a quotation for your list.',
      timeline: [
        { label: 'Request submitted', note: 'Just now', done: true },
        { label: 'Staff review', note: 'Pending', done: false },
        { label: 'Quotation issued', note: 'Pending', done: false }
      ]
    };
    state.inquiries.unshift(inq);
    state.enquiry = [];
    state.delivery = '';
    state.notes = '';
    state.sheet = null;
    state.sheetData = null;
    overlay.classList.remove('open');
    overlay.innerHTML = '';
    state.tab = 'inquiries';
    renderScreen(true);
    showToast('Request sent · staff will review your list.');
  }

  function clearSearch() {
    state.search = '';
    const input = document.getElementById('catalog-search');
    if (input) { input.value = ''; input.focus(); }
    const clear = document.querySelector('.cat-search-clear');
    if (clear) clear.classList.add('hide');
    updateCatalogResults();
  }

  function resetFilters() {
    state.search = '';
    state.category = 'All';
    state.sort = 'popular';
    renderScreen(true);
  }

  /* ---------- rendering ---------- */
  function renderPage() {
    if (state.tab === 'catalog') return renderCatalog();
    if (state.tab === 'inquiries') return renderInquiries();
    if (state.tab === 'profile') return renderProfile();
    return renderHome();
  }

  function renderNav() {
    const tabs = [
      { id: 'home', label: 'Home', icon: 'home' },
      { id: 'catalog', label: 'Catalogue', icon: 'grid' },
      { id: 'enquiry', label: 'Enquiry', icon: 'list' },
      { id: 'inquiries', label: 'Inquiries', icon: 'file' },
      { id: 'profile', label: 'Profile', icon: 'user' }
    ];
    const count = cartCount();
    navEl.innerHTML = tabs.map((t) => {
      const isEnquiry = t.id === 'enquiry';
      const active = isEnquiry ? state.sheet === 'enquiry' : state.tab === t.id;
      const badge = isEnquiry && count > 0 ? '<span class="nav-badge">' + (count > 99 ? '99+' : count) + '</span>' : '';
      const attrs = isEnquiry
        ? 'data-action="open-enquiry"'
        : 'data-action="go-tab" data-tab="' + t.id + '"' + (active ? ' aria-current="page"' : '');
      return '<button class="nav-item' + (active ? ' active' : '') + '" type="button" ' + attrs + ' aria-label="' + t.label + '">' +
        '<span class="nav-ic">' + icon(t.icon) + badge + '</span><span class="nav-label">' + t.label + '</span></button>';
    }).join('');
  }

  function renderScreen(resetScroll) {
    const previousTop = screenEl.scrollTop;
    screenEl.innerHTML = renderPage();
    screenEl.scrollTop = resetScroll ? 0 : previousTop;
    renderNav();
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || el.disabled) return;
    const action = el.dataset.action;
    if (action === 'go-tab') { e.preventDefault(); switchTab(el.dataset.tab); return; }
    if (action === 'go-category') { e.preventDefault(); goCategory(el.dataset.cat); return; }
    if (action === 'open-enquiry') { e.preventDefault(); openSheet('enquiry'); return; }
    if (action === 'open-inquiries') {
      e.preventDefault();
      state.sheet = null; state.sheetData = null; overlay.classList.remove('open'); overlay.innerHTML = '';
      state.tab = 'inquiries'; renderScreen(true); return;
    }
    if (action === 'product') { e.preventDefault(); openSheet('product', el.dataset.id); return; }
    if (action === 'quick-add') { e.preventDefault(); quickAdd(el.dataset.id); return; }
    if (action === 'close-sheet') { e.preventDefault(); closeSheet(); return; }
    if (action === 'show-login') { e.preventDefault(); openSheet('login'); return; }
    if (action === 'open-inquiry') { e.preventDefault(); openSheet('inquiry', el.dataset.id); return; }
    if (action === 'content') { e.preventDefault(); openSheet('content', el.dataset.key); return; }
    if (action === 'delete-account') { e.preventDefault(); openSheet('delete'); return; }
    if (action === 'filter-category') { e.preventDefault(); state.category = el.dataset.cat; renderScreen(false); return; }
    if (action === 'clear-search') { e.preventDefault(); clearSearch(); return; }
    if (action === 'reset-filters') { e.preventDefault(); resetFilters(); return; }
    if (action === 'sheet-minus') { changeSheetQty(-1); return; }
    if (action === 'sheet-plus') { changeSheetQty(1); return; }
    if (action === 'sheet-add') { addSheetToEnquiry(); return; }
    if (action === 'enq-minus') { changeEnquiryQty(el.dataset.id, -1); return; }
    if (action === 'enq-plus') { changeEnquiryQty(el.dataset.id, 1); return; }
    if (action === 'enq-remove') { removeEnquiryItem(el.dataset.id); return; }
    if (action === 'submit-enquiry') { submitEnquiry(); return; }
    if (action === 'login-mode') { state.loginMode = el.dataset.mode === 'register' ? 'register' : 'login'; drawOverlay(false); return; }
    if (action === 'demo-login') { closeSheet(); showToast('Logged in as Ramesh Kumar (demo)'); return; }
    if (action === 'forgot-password') { showToast('Demo: reset link is emailed when registered, or owner-assisted.'); return; }
    if (action === 'confirm-delete') { closeSheet(); showToast('Demo only: account would be anonymised in the live app.'); return; }
    if (action === 'toast') { showToast(el.dataset.message || 'Demo only'); return; }
  });

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('form[data-form]');
    if (!form) return;
    e.preventDefault();
    const kind = form.dataset.form;
    if (kind === 'home-search') {
      const input = form.querySelector('.home-search-input');
      state.search = input ? input.value.trim() : '';
      state.category = 'All';
      state.sort = 'popular';
      state.tab = 'catalog';
      renderScreen(true);
    } else if (kind === 'login') {
      closeSheet();
      showToast('Logged in as Ramesh Kumar (demo)');
    } else if (kind === 'register') {
      closeSheet();
      showToast('Demo account created — welcome, Ramesh!');
    }
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'catalog-search') {
      state.search = t.value;
      const clear = document.querySelector('.cat-search-clear');
      if (clear) clear.classList.toggle('hide', !t.value);
      updateCatalogResults();
    } else if (t.id === 'enq-delivery') {
      state.delivery = t.value;
      const err = document.getElementById('enq-error');
      if (err) err.textContent = '';
    } else if (t.id === 'enq-notes') {
      state.notes = t.value;
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'cat-sort') {
      state.sort = e.target.value;
      updateCatalogResults();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.sheet) { closeSheet(); return; }
    const target = e.target.closest ? e.target.closest('[role="button"][data-action="product"]') : null;
    if (target && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      openSheet('product', target.dataset.id);
    }
  });

  renderScreen(true);
  renderNav();
})();
