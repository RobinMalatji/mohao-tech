export const laptopProductIds = ["LAP-001", "LAP-002"] as const;

export const laptopProducts = [
  {
    id: "LAP-001",
    slug: "everyday-14-laptop",
    name: "Everyday 14-inch laptop",
    category: "laptops",
    categorySlug: "laptops",
    categoryLabel: "Laptops",
    productType: "Laptop computer",
    audience:
      "People who need a portable computer for browsing, documents, video calls and everyday office work.",
    version: "Sample listing",
    licence: "hardware",
    summary:
      "A 14-inch sample laptop listing for everyday work: documents, browsing and video calls.",
    description:
      "This sample catalogue item is a 14-inch laptop intended for everyday use. The listing is a shop product with a rand price so the cart and checkout can be tried. It is not a claim about current stock, a brand partnership or a company specification sheet.",
    benefits: [
      "14-inch display for portable everyday work",
      "Suited to documents, browsing and video calls",
      "Listed in rand with checkout from the cart",
    ],
    compatibility: [
      "Windows laptop form factor",
      "Wi-Fi connectivity",
      "USB-C charging",
    ],
    tags: ["laptop", "14-inch", "everyday", "portable"],
    prices: {
      ZAR: 849900,
      USD: 46900,
      GBP: 36900,
      EUR: 42900,
    },
    disclaimer:
      "Sample catalogue item for the Mohao Tech shop. Price is listed in rand. This is a product listing, not a company claim about stock, warranty length or a named manufacturer.",
  },
  {
    id: "LAP-002",
    slug: "performance-15-laptop",
    name: "Performance 15-inch laptop",
    category: "laptops",
    categorySlug: "laptops",
    categoryLabel: "Laptops",
    productType: "Laptop computer",
    audience:
      "People who need a larger laptop for heavier everyday work, more screen space and longer sessions at a desk.",
    version: "Sample listing",
    licence: "hardware",
    summary:
      "A 15-inch sample laptop listing with more screen space for heavier everyday work.",
    description:
      "This sample catalogue item is a 15-inch laptop intended for work that benefits from a larger display. The listing is a shop product with a rand price so the cart and checkout can be tried. It is not a claim about current stock, a brand partnership or a company specification sheet.",
    benefits: [
      "15-inch display for more working space",
      "Suited to longer desk sessions and heavier everyday tasks",
      "Listed in rand with checkout from the cart",
    ],
    compatibility: [
      "Windows laptop form factor",
      "Wi-Fi connectivity",
      "USB-C and USB-A ports",
    ],
    tags: ["laptop", "15-inch", "performance", "desk"],
    prices: {
      ZAR: 1299900,
      USD: 71900,
      GBP: 56900,
      EUR: 65900,
    },
    disclaimer:
      "Sample catalogue item for the Mohao Tech shop. Price is listed in rand. This is a product listing, not a company claim about stock, warranty length or a named manufacturer.",
  },
];
