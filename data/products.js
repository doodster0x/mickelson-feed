/* Sample catalog for the preview site.
   Brands, bag sizes, prices, and pictures are samples. They are not a
   promise of what the mill has on the floor, and the prices are not the
   mill's prices. See SOURCES.md for the page each price and picture came from.
   Do not invent a product, a price, or a picture.
   image must be a local file (no web addresses).
   animals: zero or more of dairy, beef, calves, horse, chicken, goat,
   sheep, pig, llama, wild-bird, dog, cat, deer.
   type: feed, supplements, starters, pet-food, seed, salts, farm-supplies.
   group: livestock, poultry, pet, supplies.
   There is no organic field. Do not add one until the mill confirms it.
   Prices below were read on 4 December 2026. */
window.MICKELSON_PRODUCTS = [
  {
    id: "purina-layena-plus-free-range-40",
    name: "Layena+ Free Range Layer Feed",
    brand: "Purina",
    feedType: "Complete / custom feed",
    type: "feed",
    animals: ["chicken"],
    group: "poultry",
    image: "assets/products/purina-layena-plus-free-range-40.jpg",
    imageAlt: "Bag of Purina Layena+ high protein layer pellets, net weight 40 lb",
    bagSize: "40 lb",
    price: "$23.99",
    sample: true
  },
  {
    id: "nutrena-naturewise-chick-starter-40",
    name: "NatureWise Chick Starter Grower 18% Crumble, non-medicated",
    brand: "Nutrena",
    feedType: "Starters",
    type: "starters",
    animals: ["chicken"],
    group: "poultry",
    image: "assets/products/nutrena-naturewise-chick-starter-40.jpg",
    imageAlt: "Bag of Nutrena NatureWise Chick Starter Grower 18% protein crumble, non-medicated, 40 lb",
    bagSize: "40 lb",
    price: "$17.99",
    sample: true
  },
  {
    id: "purina-goat-chow-plus-up-50",
    name: "Goat Chow Plus Up",
    brand: "Purina",
    feedType: "Complete / custom feed",
    type: "feed",
    animals: ["goat"],
    group: "livestock",
    image: "assets/products/purina-goat-chow-plus-up-50.jpg",
    imageAlt: "Bag of Purina goat feed for all lifestages, net weight 50 lb",
    bagSize: "50 lb",
    price: "$31.99",
    sample: true
  },
  {
    id: "tribute-kalm-ultra-50",
    name: "Kalm Ultra Horse Feed",
    brand: "Tribute",
    feedType: "Complete / custom feed",
    type: "feed",
    animals: ["horse"],
    group: "livestock",
    image: "assets/products/tribute-kalm-ultra-50.jpg",
    imageAlt: "Bag of Tribute Kalm Ultra pelleted horse feed, net weight 50 lb",
    bagSize: "50 lb",
    price: "$25.95",
    sample: true
  },
  {
    id: "purina-accuration-starter-50",
    name: "Accuration Starter Complete WC Textured",
    brand: "Purina",
    feedType: "Starters",
    type: "starters",
    animals: ["calves", "beef"],
    group: "livestock",
    image: "assets/products/purina-accuration-starter-50.png",
    imageAlt: "Bag of Purina Accuration cattle starter, net weight 50 lb",
    bagSize: "50 lb",
    price: "$20.99",
    sample: true
  },
  {
    id: "manna-pro-calf-manna-25",
    name: "Calf-Manna Performance Supplement",
    brand: "Manna Pro",
    feedType: "Supplements and minerals",
    type: "supplements",
    animals: ["horse", "beef", "dairy", "goat", "chicken", "pig", "deer"],
    group: "livestock",
    image: "assets/products/manna-pro-calf-manna-25.jpg",
    imageAlt: "Bag of Manna Pro Calf-Manna performance supplement, net weight 25 lb",
    bagSize: "25 lb",
    price: "$36.99",
    sample: true
  },
  {
    id: "purina-dog-chow-complete-chicken-44",
    name: "Dog Chow Complete Adult, chicken flavor",
    brand: "Purina",
    feedType: "Pet food",
    type: "pet-food",
    animals: ["dog"],
    group: "pet",
    image: "assets/products/purina-dog-chow-complete-chicken-44.jpg",
    imageAlt: "Bag of Purina Dog Chow Complete Adult chicken flavor dry dog food, net weight 44 lb",
    bagSize: "44 lb",
    price: "$28.99",
    sample: true
  }
];
