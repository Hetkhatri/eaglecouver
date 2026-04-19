// Product catalog

window.PRODUCTS = [
  {
    id: "auree-cashmere-coat",
    name: "eagle clavour Cashmere Coat",
    category: "Women",
    price: 2480,

    sizes: ["XS", "S", "M", "L", "XL"],

    front: "assets/product-1-front.jpg",
    back: "assets/product-1-back.jpg",

    description:
      "An effortless silhouette in pure ivory cashmere. Hand-finished in our Florentine Studio, the eagle clavour coat is the quiet statement of a season ï¿½ soft to the touch, structured in line.",

    details: [
      "Elevated cotton-blend fabric",
      "Designed for structure and longevity",
      "Balanced for comfort and performance",
      "Precision-finished construction",
    ],
  },

  {
    id: "noir-silk-gown",
    name: "Noir Silk Gown",
    category: "Women",
    price: 3150,

    sizes: ["XS", "S", "M", "L"],

    front: "assets/product-2-front.jpg",
    back: "assets/product-2-back.jpg",

    description:
      "A bias-cut floor-length gown in liquid black silk. Sculpted at the waist with an architectural drape ï¿½ designed for the rare, considered evening.",

    details: ["100% silk satin", "Bias-cut construction", "Concealed back zip"],
  },

  {
    id: "monogram-leather-tote",
    name: "eagle clavour Leather Tote",
    category: "Women",
    price: 1980,

    sizes: ["One Size"],

    front: "assets/product-3-front.jpg",
    back: "assets/product-3-back.jpg",

    description:
      "Saddle-grade calfskin in deep cacao, crowned with brushed gold hardware. The eagle clavour tote is built to outlast trend ï¿½ a daily companion of considerable weight.",

    details: [
      "Full-grain calfskin",
      "Brushed gold hardware",
      "Suede-lined interior",
    ],
  },

  {
    id: "Studio-wool-blazer",
    name: "Studio Wool Blazer",
    category: "Women",
    price: 1890,

    sizes: ["46", "48", "50", "52", "54"],

    front: "assets/product-4-front.jpg",
    back: "assets/product-4-back.jpg",

    description:
      "A single-breasted silhouette in midnight virgin wool, cut close at the shoulder and softly tapered. The cornerstone of a considered wardrobe.",

    details: [
      "Virgin wool from Biella",
      "Half-canvas construction",
      "Bemberg lining",
    ],
  },

  {
    id: "soie-blouse",
    name: "Soie Sleeveless Blouse",
    category: "Women",
    price: 690,

    sizes: ["XS", "S", "M", "L"],

    front: "assets/product-5-front.jpg",
    back: "assets/product-5-back.jpg",

    description:
      "An ivory silk crï¿½pe blouse with a clean point collar ï¿½ softness rendered with discipline. Designed to layer beneath tailoring or stand alone.",

    details: [
      "100% silk crï¿½pe de chine",
      "Mother-of-pearl buttons",
      "French seams throughout",
      "Made in Portugal",
    ],
  },

  {
    id: "trench-iconique",
    name: "Trench Iconique",
    category: "Women",
    price: 2290,

    sizes: ["XS", "S", "M", "L", "XL"],

    front: "assets/product-6-front.jpg",
    back: "assets/product-6-back.jpg",

    description:
      "Our reinterpretation of the house trench ï¿½ gabardine cotton with a refined waist, storm flap and tortoise-buckle belt. A timeless object, quietly evolved.",

    details: ["Cotton gabardine", "Removable belt", "Horn-effect buttons"],
  },
];

window.getProduct = (id) => window.PRODUCTS.find((p) => p.id === id);
