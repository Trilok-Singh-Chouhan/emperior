// ==========================================================================
// EMPIRIOR WATCHES — CATALOG DATABASE (12+ Luxury Homage Timepieces)
// ==========================================================================

const FALLBACK_WATCH_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23151312'/%3E%3Ccircle cx='200' cy='250' r='96' fill='none' stroke='%23C8B08F' stroke-width='2' opacity='0.5'/%3E%3Ccircle cx='200' cy='250' r='78' fill='none' stroke='%23EAE4DC' stroke-width='1' opacity='0.25'/%3E%3Cline x1='200' y1='250' x2='200' y2='185' stroke='%23C8B08F' stroke-width='2.5'/%3E%3Cline x1='200' y1='250' x2='248' y2='250' stroke='%23EAE4DC' stroke-width='2'/%3E%3Ccircle cx='200' cy='250' r='5' fill='%23C8B08F'/%3E%3Ctext x='200' y='410' text-anchor='middle' fill='%23A39A8F' font-family='serif' font-size='16' letter-spacing='4'%3EEMPIRIOR%3C/text%3E%3C/svg%3E";

const WATCH_CATALOG = [
  {
    id: "emp-001",
    sku: "EMP-SUB-904",
    name: "Submariner Sovereign Ceramic",
    homage: "Rolex Submariner Style",
    category: "Diver",
    movement: "Automatic",
    price: 8999,
    mrp: 16500,
    rating: 4.9,
    reviewsCount: 342,
    stock: "In Stock",
    stockCount: 18,
    deliveryEta: "Express • Tomorrow",
    featured: true,
    bestseller: true,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
    description: "Engineered with a unidirectional matte-ceramic bezel, 316L brushed oyster steel bracelet, and cyclops sapphire crystal. A commanding daily diver with sweeping automatic precision.",
    specs: {
      "Case Diameter": "41 mm",
      "Case Thickness": "12.5 mm",
      "Crystal": "Scratch-proof Sapphire (AR)",
      "Case Material": "316L Surgical Steel",
      "Movement": "Miyota 8215 Automatic",
      "Water Resistance": "100m / 10 ATM",
      "Power Reserve": "42 Hours",
      "Warranty": "2-Year Empirior Care"
    },
    reviews: [
      { author: "Rohan Mehta", city: "Mumbai", rating: 5, date: "12 days ago", comment: "The weight on the wrist is unreal. Ceramic bezel clicks with crisp Swiss-like tension." },
      { author: "Vikramaditya S.", city: "Jaipur", rating: 5, date: "3 weeks ago", comment: "Delivered in 48 hours. Even under bright sunlight the anti-reflective sapphire looks razor sharp." }
    ]
  },
  {
    id: "emp-002",
    sku: "EMP-RO-1550",
    name: "Royal Octagon Brushed Steel",
    homage: "AP Royal Oak Style",
    category: "Integrated",
    movement: "Automatic",
    price: 11499,
    mrp: 21000,
    rating: 4.9,
    reviewsCount: 218,
    stock: "Limited",
    stockCount: 4,
    deliveryEta: "Express • 2 Days",
    featured: true,
    bestseller: true,
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80",
    description: "Featuring the iconic octagonal bezel secured with eight exposed hexagonal screws and a tapisserie textured obsidian dial that catches ambient light effortlessly.",
    specs: {
      "Case Diameter": "41 mm",
      "Case Thickness": "10.8 mm",
      "Crystal": "Sapphire Exhibition Back",
      "Case Material": "Brushed 316L Steel",
      "Movement": "Seiko NH35 Automatic",
      "Water Resistance": "50m / 5 ATM",
      "Power Reserve": "41 Hours",
      "Warranty": "2-Year Empirior Care"
    },
    reviews: [
      { author: "Aarav Kapoor", city: "Delhi NCR", rating: 5, date: "5 days ago", comment: "The integrated bracelet transitions smoothly. Easily my most complimented timepiece at dinners." }
    ]
  },
  {
    id: "emp-003",
    sku: "EMP-DAY-116",
    name: "Chronograph Daytona Panda",
    homage: "Rolex Daytona Style",
    category: "Chronograph",
    movement: "Meca-Quartz",
    price: 7499,
    mrp: 13999,
    rating: 4.8,
    reviewsCount: 409,
    stock: "In Stock",
    stockCount: 26,
    deliveryEta: "Express • Tomorrow",
    featured: true,
    bestseller: true,
    image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=800&q=80",
    description: "High-contrast ivory dial framed by three recessed obsidian sub-dials and a laser-engraved tachymeter bezel. Powered by a crisp sweeping chronograph movement.",
    specs: {
      "Case Diameter": "40 mm",
      "Case Thickness": "11.9 mm",
      "Crystal": "Sapphire Crystal",
      "Case Material": "Polished 316L Steel",
      "Movement": "Seiko VK63 Meca-Quartz",
      "Water Resistance": "100m / 10 ATM",
      "Power Reserve": "3-Year Cell",
      "Warranty": "2-Year Empirior Care"
    },
    reviews: [
      { author: "Siddharth Nair", city: "Bengaluru", rating: 5, date: "1 week ago", comment: "Screw-down pushers feel solid and the chronograph reset snap is deeply satisfying." }
    ]
  },
  {
    id: "emp-004",
    sku: "EMP-NAU-571",
    name: "Nautilus Horizon Slate",
    homage: "PP Nautilus Style",
    category: "Integrated",
    movement: "Automatic",
    price: 12999,
    mrp: 24500,
    rating: 4.9,
    reviewsCount: 164,
    stock: "Limited",
    stockCount: 3,
    deliveryEta: "Standard • 3 Days",
    featured: true,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=800&q=80",
    description: "Ultra-slim porthole architecture with horizontal embossed slate-blue dial and a butterfly deployant clasp engineered for effortless boardroom elegance.",
    specs: {
      "Case Diameter": "40 mm",
      "Case Thickness": "9.6 mm",
      "Crystal": "Flat Sapphire (AR)",
      "Case Material": "316L Stainless Steel",
      "Movement": "Miyota 9015 Hi-Beat",
      "Water Resistance": "50m / 5 ATM",
      "Power Reserve": "42 Hours",
      "Warranty": "2-Year Empirior Care"
    },
    reviews: [
      { author: "Kabir Malhotra", city: "Chandigarh", rating: 5, date: "2 weeks ago", comment: "Slips under a dress cuff effortlessly. Truly quiet luxury." }
    ]
  },
  {
    id: "emp-005",
    sku: "EMP-GMT-126",
    name: "GMT-Master Rootbeer Edition",
    homage: "Rolex GMT-Master II Style",
    category: "Diver",
    movement: "Automatic",
    price: 9499,
    mrp: 17999,
    rating: 4.8,
    reviewsCount: 193,
    stock: "In Stock",
    stockCount: 11,
    deliveryEta: "Express • Tomorrow",
    featured: false,
    bestseller: true,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    description: "Bi-color bronze-champagne and espresso ceramic 24-hour bezel paired with an independent GMT hand for tracking two time zones simultaneously.",
    specs: {
      "Case Diameter": "40 mm",
      "Case Thickness": "12.4 mm",
      "Crystal": "Sapphire with Cyclops",
      "Case Material": "316L Steel & PVD Rose",
      "Movement": "NH34 GMT Automatic",
      "Water Resistance": "100m / 10 ATM",
      "Power Reserve": "41 Hours",
      "Warranty": "2-Year Empirior Care"
    },
    reviews: [
      { author: "Arjun Verma", city: "Pune", rating: 5, date: "10 days ago", comment: "The brown-and-gold bezel matches the matte aesthetic perfectly." }
    ]
  },
  {
    id: "emp-006",
    sku: "EMP-SAN-398",
    name: "Santos Rectangular Noir",
    homage: "Cartier Santos Style",
    category: "Dress",
    movement: "Automatic",
    price: 8499,
    mrp: 15000,
    rating: 4.7,
    reviewsCount: 128,
    stock: "In Stock",
    stockCount: 9,
    deliveryEta: "Express • 2 Days",
    featured: false,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80",
    description: "Architectural square case with Roman numerals, faceted crown cabochon, and quick-switch link bracelet built for refined evening wear.",
    specs: {
      "Case Diameter": "39.8 mm",
      "Case Thickness": "9.1 mm",
      "Crystal": "Domed Sapphire",
      "Case Material": "316L Brushed Steel",
      "Movement": "Miyota 8215 Automatic",
      "Water Resistance": "50m / 5 ATM",
      "Power Reserve": "42 Hours",
      "Warranty": "2-Year Empirior Care"
    },
    reviews: [
      { author: "Devansh Joshi", city: "Ahmedabad", rating: 5, date: "3 weeks ago", comment: "Timeless dress silhouette. The brushed bezel looks very classy." }
    ]
  },
  {
    id: "emp-007",
    sku: "EMP-SPD-386",
    name: "Speedmaster Lunar Tachymeter",
    homage: "Omega Speedmaster Style",
    category: "Chronograph",
    movement: "Meca-Quartz",
    price: 6999,
    mrp: 12500,
    rating: 4.8,
    reviewsCount: 276,
    stock: "In Stock",
    stockCount: 21,
    deliveryEta: "Express • Tomorrow",
    featured: false,
    bestseller: true,
    image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=800&q=80",
    description: "Matte black stepped dial with luminous baton indices and an aluminum tachymeter bezel inspired by mid-century aerospace instrumentation.",
    specs: {
      "Case Diameter": "42 mm",
      "Case Thickness": "13.0 mm",
      "Crystal": "Domed Sapphire",
      "Case Material": "316L Steel",
      "Movement": "VK63 Meca-Quartz",
      "Water Resistance": "50m / 5 ATM",
      "Power Reserve": "3-Year Cell",
      "Warranty": "2-Year Empirior Care"
    },
    reviews: [
      { author: "Nikhil Rao", city: "Hyderabad", rating: 5, date: "4 days ago", comment: "Phenomenal lume in the dark and very comfortable on the wrist." }
    ]
  },
  {
    id: "emp-008",
    sku: "EMP-DJ-126",
    name: "Datejust Fluted Champagne",
    homage: "Rolex Datejust Style",
    category: "Dress",
    movement: "Automatic",
    price: 8799,
    mrp: 15999,
    rating: 4.9,
    reviewsCount: 311,
    stock: "In Stock",
    stockCount: 15,
    deliveryEta: "Express • Tomorrow",
    featured: false,
    bestseller: true,
    image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80",
    description: "Sunburst champagne dial ringed by a diamond-cut fluted bezel and a five-link jubilee bracelet that drapes effortlessly around the wrist.",
    specs: {
      "Case Diameter": "41 mm",
      "Case Thickness": "11.5 mm",
      "Crystal": "Sapphire Crystal",
      "Case Material": "316L Steel & Gold PVD",
      "Movement": "NH35 Automatic",
      "Water Resistance": "100m / 10 ATM",
      "Power Reserve": "41 Hours",
      "Warranty": "2-Year Empirior Care"
    },
    reviews: [
      { author: "Pranav Deshmukh", city: "Mumbai", rating: 5, date: "1 month ago", comment: "The champagne dial is subtle, warm, and unmistakably high-end." }
    ]
  },
  {
    id: "emp-009",
    sku: "EMP-SEA-300",
    name: "Seamaster Wave Obsidian",
    homage: "Omega Seamaster Style",
    category: "Diver",
    movement: "Automatic",
    price: 9199,
    mrp: 17000,
    rating: 4.7,
    reviewsCount: 147,
    stock: "In Stock",
    stockCount: 8,
    deliveryEta: "Standard • 3 Days",
    featured: false,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1548169874-53e85f753f1e?auto=format&fit=crop&w=800&q=80",
    description: "Laser-engraved wave dial, skeletonized sword hands, and a conical helium escape valve silhouette engineered for urban and coastal utility.",
    specs: {
      "Case Diameter": "42 mm",
      "Case Thickness": "13.2 mm",
      "Crystal": "Sapphire (AR)",
      "Case Material": "316L Brushed Steel",
      "Movement": "Miyota 8215 Automatic",
      "Water Resistance": "100m / 10 ATM",
      "Power Reserve": "42 Hours",
      "Warranty": "2-Year Empirior Care"
    },
    reviews: []
  },
  {
    id: "emp-010",
    sku: "EMP-PRX-40",
    name: "Tonneau Integrated Espresso",
    homage: "Heritage 1978 Style",
    category: "Integrated",
    movement: "Quartz",
    price: 4999,
    mrp: 8999,
    rating: 4.8,
    reviewsCount: 488,
    stock: "In Stock",
    stockCount: 34,
    deliveryEta: "Express • Tomorrow",
    featured: false,
    bestseller: true,
    image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?auto=format&fit=crop&w=800&q=80",
    description: "A razor-thin 1970s silhouette with a vertical-brushed espresso dial and satin-finished integrated steel bracelet. Everyday versatility at its finest.",
    specs: {
      "Case Diameter": "40 mm",
      "Case Thickness": "10.2 mm",
      "Crystal": "Sapphire Crystal",
      "Case Material": "316L Stainless Steel",
      "Movement": "Swiss Ronda Quartz",
      "Water Resistance": "100m / 10 ATM",
      "Power Reserve": "4-Year Cell",
      "Warranty": "2-Year Empirior Care"
    },
    reviews: [
      { author: "Karan Bhatia", city: "Jaipur", rating: 5, date: "6 days ago", comment: "Best value under ₹5,000 in India right now. Thin, sharp, and accurate." }
    ]
  },
  {
    id: "emp-011",
    sku: "EMP-TANK-33",
    name: "Classique Tank Leather",
    homage: "Cartier Tank Style",
    category: "Dress",
    movement: "Quartz",
    price: 5499,
    mrp: 9999,
    rating: 4.6,
    reviewsCount: 95,
    stock: "Limited",
    stockCount: 5,
    deliveryEta: "Standard • 3 Days",
    featured: false,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=800&q=80",
    description: "Rectangular brushed gold-tone case paired with a full-grain espresso calfskin strap and minimalist railroad minute track.",
    specs: {
      "Case Diameter": "33.7 × 25.5 mm",
      "Case Thickness": "6.6 mm",
      "Crystal": "Sapphire Crystal",
      "Case Material": "PVD Champagne Steel",
      "Movement": "Japanese High-Torque Quartz",
      "Water Resistance": "30m / 3 ATM",
      "Power Reserve": "3-Year Cell",
      "Warranty": "2-Year Empirior Care"
    },
    reviews: []
  },
  {
    id: "emp-012",
    sku: "EMP-OVS-41",
    name: "Overseas Dual-Time Bronze",
    homage: "VC Overseas Style",
    category: "Integrated",
    movement: "Automatic",
    price: 11999,
    mrp: 22000,
    rating: 4.9,
    reviewsCount: 74,
    stock: "Out of Stock",
    stockCount: 0,
    deliveryEta: "Restocking Soon",
    featured: false,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=800&q=80",
    description: "Sculpted Maltese-cross inspired bezel with deep lacquer bronze dial and sapphire exhibition case back showcasing the decorated rotor.",
    specs: {
      "Case Diameter": "41 mm",
      "Case Thickness": "11.0 mm",
      "Crystal": "Anti-Reflective Sapphire",
      "Case Material": "316L Stainless Steel",
      "Movement": "Miyota 9015 Automatic",
      "Water Resistance": "100m / 10 ATM",
      "Power Reserve": "42 Hours",
      "Warranty": "2-Year Empirior Care"
    },
    reviews: []
  }
];

function formatINR(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

function getDiscountPercent(price, mrp) {
  return Math.round(((mrp - price) / mrp) * 100);
}
