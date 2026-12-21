const shades = [
  {
    number: "01", name: "Nude Dream", colour: "#B97978",
    description: "A soft, muted nude pink.",
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782921/file_0000000065ec821183586d38b566626b.png",
  },
  {
    number: "02", name: "Espresso Nude", colour: "#98533D",
    description: "A warm, rich brown nude.",
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782679/file_00000000f1f08211a779f6451af6a975.png",
  },
  {
    number: "03", name: "Rose Velvet", colour: "#994D60",
    description: "A sophisticated rosewood shade.",
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782957/file_00000000a988821194249b8ee3b55d67.png",
  },
  {
    number: "04", name: "Ruby Code", colour: "#941D3B",
    description: "A bold, deep ruby red.",
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782922/file_0000000055748207b35dcf91f01ce563.png",
  },
  {
    number: "05", name: "Plum Obsession", colour: "#572536",
    description: "A deep, dramatic plum.",
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782872/file_0000000042748211a573d664972932b2.png",
  },
];

const designs = ["Signature Curve", "Sculpted Twist"];

export const lipstickProducts = designs.flatMap(design =>
  shades.map(shade => ({
    id: `${design.toLowerCase().replaceAll(" ", "-")}-${shade.number}`,
    name: `${design} Lipstick — ${shade.name}`,
    shade: shade.name,
    colour: shade.colour,
    description: shade.description,
    price: 1299,
    image: shade.image,
    category: "lipstick",
    design,
    gallery: [shade.image],
  }))
);

export const bundleProducts = [
  {
    id: "ovx-four-shade-edit-01",
    name: "OVX Four-Shade Collection — Edit 01",
    shade: "Four Shades",
    description: "Four signature lipstick shades in one collection.",
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782866/file_000000005b5882119ef294303aba87db.png",
    price: 4417, regularPrice: 5196, category: "bundle",
  },
  {
    id: "ovx-four-shade-edit-02",
    name: "OVX Four-Shade Collection — Edit 02",
    shade: "Four Shades",
    description: "A curated four-shade lipstick combination.",
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782848/file_00000000c5e48211a071182cf59ea1f0.png",
    price: 4417, regularPrice: 5196, category: "bundle",
  },
  {
    id: "ovx-four-shade-edit-03",
    name: "OVX Four-Shade Collection — Edit 03",
    shade: "Four Shades",
    description: "Four beautiful lipstick shades together.",
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782848/file_00000000401c8211bde79941ebf5678f.png",
    price: 4417, regularPrice: 5196, category: "bundle",
  },
  {
    id: "ovx-four-shade-edit-04",
    name: "OVX Four-Shade Collection — Edit 04",
    shade: "Four Shades",
    description: "An exclusive combination of four OVX shades.",
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782817/file_00000000e9d0821180488f7771892f38.png",
    price: 4417, regularPrice: 5196, category: "bundle",
  },
];

export const lipLinerProducts = [
  {
    id: "precision-lip-liner",
    name: "Precision Lip Liner",
    shade: "Defined Nude",
    description: "Precision meets elegance for beautifully defined lips.",
    price: 1899,
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782701/file_0000000009588211a17ff89b3a817215.png",
    category: "lipliner",
  },
];

export const blushProducts = [
  {
    id: "blush-velvet-berry",
    name: "OVX Powder Blush — Velvet Berry",
    shade: "Velvet Berry",
    colour: "#98566D",
    description: "A deep, muted berry-mauve.",
    price: 1499,
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782765/file_00000000f824821186ddd3bd65a9acf4.png",
    category: "blush",
  },
  {
    id: "blush-dusty-rose",
    name: "OVX Powder Blush — Dusty Rose",
    shade: "Dusty Rose",
    colour: "#A75E70",
    description: "A sophisticated dusty rose.",
    price: 1499,
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782750/file_000000008b1882119f3b3d1fe08b8ed9.png",
    category: "blush",
  },
  {
    id: "blush-rose-petal",
    name: "OVX Powder Blush — Rose Petal",
    shade: "Rose Petal",
    colour: "#C77F91",
    description: "A soft, romantic rosy pink.",
    price: 1499,
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782743/file_00000000f1bc8211b0c444512f0d7818.png",
    category: "blush",
  },
];

export const mascaraProducts = [
  {
    id: "lash-definition-mascara",
    name: "Lash Definition Mascara",
    description: "Define every lash with an elegant, statement-making finish.",
    price: 1499,
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782723/file_000000008b0c82118d183d55b7c27221.png",
    category: "mascara",
  },
  {
    id: "volume-impact-mascara",
    name: "Volume Impact Mascara",
    description: "A bold beauty essential for an expressive eye look.",
    price: 1499,
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782737/file_000000003d4c821192a76d638ee4bbb4.png",
    category: "mascara",
  },
];

export const foundationProducts = [
  {
    id: "skin-veil-foundation",
    name: "Skin Veil Foundation",
    description: "A seamless, natural-looking finish.",
    price: 1899,
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782826/file_00000000b34c8211ada8e773a91d8610.png",
    category: "foundation",
  },
  {
    id: "second-skin-foundation",
    name: "Second Skin Foundation",
    description: "Weightless coverage. Elevated perfection.",
    price: 1899,
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797783851/file_00000000e45c82118440e22d2f378150.png",
    category: "foundation",
  },
];

export const compactProducts = [
  {
    id: "velvet-matte-compact",
    name: "Velvet Matte Compact",
    description: "A soft-focus, perfected finish.",
    price: 1499,
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782790/file_00000000510c8207b389cd77deb84adf.png",
    category: "compact",
  },
  {
    id: "silk-touch-compact",
    name: "Silk Touch Compact",
    description: "Lightweight. Smooth. Effortless.",
    price: 1499,
    image: "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782775/file_000000004b7c821197b8b2a6ac7709a8.png",
    category: "compact",
  },
];

export const allProducts = [
  ...lipstickProducts,
  ...bundleProducts,
  ...lipLinerProducts,
  ...blushProducts,
  ...mascaraProducts,
  ...foundationProducts,
  ...compactProducts,
];

export function getProductById(id) {
  return allProducts.find(product => product.id === id);
}

