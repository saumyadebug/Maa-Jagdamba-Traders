/* Maa Jagdamba Traders — shared dummy data for the 5 design previews.
   All names, prices, GST, stock and inquiry records below are DEMO DATA ONLY. */
(function () {
  const business = {
    name: 'Maa Jagdamba Traders',
    nameHi: 'माँ जगदम्बा ट्रेडर्स',
    tagline: 'Building materials for every site',
    phones: ['9798246752', '9905401595'],
    primaryPhone: '9798246752',
    whatsapp: '919798246752',
    whatsappDisplay: '9798246752',
    hours: '6:00 am – 9:00 pm · Open all 7 days',
    addressNote: 'Store address and Google Maps pin will be added by the owner.'
  };

  const categories = [
    { id: 'cement', name: 'Cement', icon: 'cement', blurb: 'OPC, PPC & specialty', short: 'Cement' },
    { id: 'tmt', name: 'TMT Bars', icon: 'tmt', blurb: 'Fe 500D & 550D', short: 'TMT Bars' },
    { id: 'waterproofing', name: 'Waterproofing', icon: 'drop', blurb: 'Terrace, bath & wall', short: 'Waterproofing' },
    { id: 'sand', name: 'Sand & Aggregate', icon: 'sand', blurb: 'M-Sand, 20 mm & more', short: 'Sand & Aggregate' },
    { id: 'bricks', name: 'Bricks & Blocks', icon: 'brick', blurb: 'Clay bricks & AAC', short: 'Bricks & Blocks' },
    { id: 'chemicals', name: 'Chemicals & Putty', icon: 'tub', blurb: 'Putty, grout & admixtures', short: 'Chemicals' }
  ];

  const products = [
    {
      id: 'p1', name: 'UltraTech OPC 53 Grade Cement', shortName: 'UltraTech OPC 53', brand: 'UltraTech',
      category: 'cement', price: 405, unit: 'bag', pack: '50 kg bag', art: 'cement',
      availability: 'Available', bulk: true, updated: 'Today, 9:15 am', tag: 'Best seller',
      description: 'High-strength ordinary Portland cement for concrete, slabs, columns and structural work.',
      specs: [['Grade', 'OPC 53'], ['Pack size', '50 kg'], ['Best for', 'Slab, column, footing'], ['Shelf life', 'Use within 90 days']]
    },
    {
      id: 'p2', name: 'ACC Suraksha PPC Cement', shortName: 'ACC Suraksha PPC', brand: 'ACC',
      category: 'cement', price: 395, unit: 'bag', pack: '50 kg bag', art: 'cement',
      availability: 'Limited Stock', bulk: true, updated: 'Today, 8:40 am', tag: '',
      description: 'Portland Pozzolana cement for plaster, brickwork and general residential construction.',
      specs: [['Grade', 'PPC'], ['Pack size', '50 kg'], ['Best for', 'Plaster & brickwork'], ['Shelf life', 'Use within 90 days']]
    },
    {
      id: 'p3', name: 'Ambuja Plus Cool Walls Cement', shortName: 'Ambuja Plus Cool Walls', brand: 'Ambuja',
      category: 'cement', price: 420, unit: 'bag', pack: '50 kg bag', art: 'cement',
      availability: 'Available', bulk: false, updated: 'Today, 9:15 am', tag: 'Popular',
      description: 'Specialty cement for cool, crack-resistant exterior and interior wall plaster.',
      specs: [['Type', 'Cool Walls'], ['Pack size', '50 kg'], ['Best for', 'Wall plaster'], ['Shelf life', 'Use within 90 days']]
    },
    {
      id: 'p4', name: 'JK Lakshmi Pro+ PPC Cement', shortName: 'JK Lakshmi Pro+', brand: 'JK Lakshmi',
      category: 'cement', price: 385, unit: 'bag', pack: '50 kg bag', art: 'cement',
      availability: 'Available', bulk: true, updated: 'Yesterday, 6:30 pm', tag: '',
      description: 'Value-for-money PPC cement for general construction, masonry and plastering.',
      specs: [['Grade', 'PPC'], ['Pack size', '50 kg'], ['Best for', 'General construction'], ['Shelf life', 'Use within 90 days']]
    },
    {
      id: 'p5', name: 'Tata Tiscon TMT Bar Fe 550D · 12 mm', shortName: 'Tata Tiscon 12 mm', brand: 'Tata Tiscon',
      category: 'tmt', price: 64, unit: 'kg', pack: '12 mm · per kg', art: 'tmt',
      availability: 'Available', bulk: true, updated: 'Today, 9:15 am', tag: 'Best seller',
      description: 'High-ductility earthquake-resistant TMT reinforcement bars for RCC work.',
      specs: [['Grade', 'Fe 550D'], ['Diameter', '12 mm'], ['Length', '12 m standard'], ['Best for', 'RCC frame & slab']]
    },
    {
      id: 'p6', name: 'JSW NeoSteel TMT Bar Fe 550D · 10 mm', shortName: 'JSW NeoSteel 10 mm', brand: 'JSW',
      category: 'tmt', price: 62, unit: 'kg', pack: '10 mm · per kg', art: 'tmt',
      availability: 'Available', bulk: true, updated: 'Today, 9:15 am', tag: '',
      description: 'Strong, bendable TMT bars for slabs, beams, columns and residential projects.',
      specs: [['Grade', 'Fe 550D'], ['Diameter', '10 mm'], ['Length', '12 m standard'], ['Best for', 'Slab & beam']]
    },
    {
      id: 'p7', name: 'SAIL TMT Bar Fe 500D · 16 mm', shortName: 'SAIL 16 mm', brand: 'SAIL',
      category: 'tmt', price: 60, unit: 'kg', pack: '16 mm · per kg', art: 'tmt',
      availability: 'Out of Stock', bulk: true, updated: 'Yesterday, 5:10 pm', tag: '',
      description: 'Heavy-duty reinforcement bars for columns, footings and high-load structures.',
      specs: [['Grade', 'Fe 500D'], ['Diameter', '16 mm'], ['Length', '12 m standard'], ['Best for', 'Column & footing']]
    },
    {
      id: 'p8', name: 'Dr. Fixit LW+ Waterproofing Liquid', shortName: 'Dr. Fixit LW+', brand: 'Dr. Fixit',
      category: 'waterproofing', price: 640, unit: 'can', pack: '5 L can', art: 'bucket',
      availability: 'Available', bulk: false, updated: 'Today, 8:40 am', tag: '',
      description: 'Liquid waterproofing additive for terrace, bathroom and water-tank plaster.',
      specs: [['Pack size', '5 L'], ['Coverage', 'Approx. 50–60 sq ft'], ['Best for', 'Terrace & bath'], ['Mixing', 'As per pack']]
    },
    {
      id: 'p9', name: 'Asian Paints SmartCare Damp Proof', shortName: 'SmartCare Damp Proof', brand: 'Asian Paints',
      category: 'waterproofing', price: 2850, unit: 'pail', pack: '20 L pail', art: 'bucket',
      availability: 'Available', bulk: false, updated: 'Yesterday, 4:20 pm', tag: 'Project pick',
      description: 'Elastomeric terrace and roof waterproofing coating for lasting damp protection.',
      specs: [['Pack size', '20 L'], ['Coverage', 'Approx. 120–150 sq ft'], ['Best for', 'Terrace roof'], ['Finish', 'Cool roof friendly']]
    },
    {
      id: 'p10', name: 'Manufactured Sand (M-Sand)', shortName: 'M-Sand', brand: 'Local quarry',
      category: 'sand', price: 1650, unit: 'tonne', pack: 'per tonne', art: 'sand',
      availability: 'Available', bulk: true, updated: 'Today, 7:50 am', tag: 'Bulk ready',
      description: 'Washed, graded M-Sand for concrete, plaster and blockwork. Delivery quoted by location.',
      specs: [['Grade', 'Washed M-Sand'], ['Unit', 'Per tonne'], ['Best for', 'Concrete & plaster'], ['Delivery', 'Confirmed on quote']]
    },
    {
      id: 'p11', name: '20 mm Crushed Aggregate', shortName: '20 mm Aggregate', brand: 'Local quarry',
      category: 'sand', price: 1450, unit: 'tonne', pack: 'per tonne', art: 'sand',
      availability: 'Limited Stock', bulk: true, updated: 'Today, 7:50 am', tag: '',
      description: 'Clean crushed stone aggregate for RCC, columns, beams and base layers.',
      specs: [['Size', '20 mm'], ['Unit', 'Per tonne'], ['Best for', 'RCC & base layer'], ['Delivery', 'Confirmed on quote']]
    },
    {
      id: 'p12', name: 'Red Clay Bricks (First Class)', shortName: 'Red Clay Bricks', brand: 'Local kiln',
      category: 'bricks', price: 9, unit: 'piece', pack: 'per piece', art: 'bricks',
      availability: 'Available', bulk: true, updated: 'Today, 9:15 am', tag: 'Bulk ready',
      description: 'Well-burnt, uniform first-class red clay bricks for load-bearing and partition walls.',
      specs: [['Type', 'First class'], ['Unit', 'Per piece'], ['Best for', 'Walls & partitions'], ['Bulk supply', 'Available on request']]
    },
    {
      id: 'p13', name: 'AAC Block · 600 × 200 × 100 mm', shortName: 'AAC Block 100 mm', brand: 'AAC India',
      category: 'bricks', price: 52, unit: 'piece', pack: '600 × 200 × 100 mm', art: 'aac',
      availability: 'Limited Stock', bulk: true, updated: 'Yesterday, 6:30 pm', tag: '',
      description: 'Lightweight autoclaved aerated concrete blocks for fast, insulated wall construction.',
      specs: [['Size', '600 × 200 × 100 mm'], ['Unit', 'Per piece'], ['Best for', 'Lightweight walls'], ['Bulk supply', 'Available on request']]
    },
    {
      id: 'p14', name: 'Birla White Wall Putty', shortName: 'Birla White Putty', brand: 'Birla White',
      category: 'chemicals', price: 940, unit: 'bag', pack: '30 kg bag', art: 'putty',
      availability: 'Available', bulk: false, updated: 'Today, 8:40 am', tag: '',
      description: 'Premium white cement-based wall putty for smooth, durable interior and exterior walls.',
      specs: [['Pack size', '30 kg'], ['Type', 'White cement based'], ['Best for', 'Wall finishing'], ['Coverage', 'Approx. 350–400 sq ft']]
    },
    {
      id: 'p15', name: 'Roff Tile Grout · 1 kg', shortName: 'Roff Tile Grout', brand: 'Roff',
      category: 'chemicals', price: 190, unit: 'pack', pack: '1 kg pack', art: 'grout',
      availability: 'Coming Soon', bulk: false, updated: '23 Dec 2026', tag: '',
      description: 'Cement-based tile joint grout for neat, stain-resistant bathroom and kitchen tiles.',
      specs: [['Pack size', '1 kg'], ['Type', 'Cement based'], ['Best for', 'Tile joints'], ['Stock', 'Coming soon']]
    }
  ];

  const initialInquiries = [
    {
      id: 'QTN-2026-0042',
      kind: 'quotation',
      status: 'Quotation Issued',
      date: '24 Dec 2026',
      updated: '24 Dec 2026, 5:40 pm',
      validUntil: '31 Dec 2026',
      delivery: 'Ward 4, near New Market',
      items: [
        { productId: 'p1', qty: 80 },
        { productId: 'p5', qty: 250 },
        { productId: 'p10', qty: 2 }
      ],
      gstRate: 18,
      message: 'Quote ready. Please confirm delivery date and site access.',
      timeline: [
        { label: 'Request submitted', note: '24 Dec, 11:20 am', done: true },
        { label: 'Staff review', note: '24 Dec, 12:05 pm', done: true },
        { label: 'Quotation issued', note: '24 Dec, 5:40 pm', done: true }
      ]
    },
    {
      id: 'INQ-2026-0127',
      kind: 'inquiry',
      status: 'Submitted',
      date: '26 Dec 2026',
      updated: '26 Dec 2026, 10:05 am',
      validUntil: null,
      delivery: 'Plot 12, Station Road',
      items: [
        { productId: 'p3', qty: 40 },
        { productId: 'p12', qty: 1000 }
      ],
      gstRate: null,
      message: 'Awaiting staff review. We will prepare a quotation for your list.',
      timeline: [
        { label: 'Request submitted', note: '26 Dec, 10:05 am', done: true },
        { label: 'Staff review', note: 'Pending', done: false },
        { label: 'Quotation issued', note: 'Pending', done: false }
      ]
    },
    {
      id: 'QTN-2026-0036',
      kind: 'quotation',
      status: 'Quotation Issued',
      date: '12 Dec 2026',
      updated: '12 Dec 2026, 6:15 pm',
      validUntil: '19 Dec 2026',
      delivery: 'Site office, Ring Road',
      items: [
        { productId: 'p8', qty: 6 },
        { productId: 'p9', qty: 2 }
      ],
      gstRate: 18,
      message: 'Quotation issued. Validity has ended; request a fresh quote if still required.',
      timeline: [
        { label: 'Request submitted', note: '12 Dec, 10:30 am', done: true },
        { label: 'Staff review', note: '12 Dec, 1:15 pm', done: true },
        { label: 'Quotation issued', note: '12 Dec, 6:15 pm', done: true }
      ]
    }
  ];

  window.DEMO = { business, categories, products, initialInquiries };
})();
