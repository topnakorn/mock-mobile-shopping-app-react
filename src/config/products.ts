export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  category: string;
  description?: string;
  recommendedQuantity?: number;
}

export const specialsProducts: Product[] = [
  {
    id: "1",
    name: "Fresh Bananas",
    price: 1.00,
    image: "/images/specials/banana.jpg",
    badge: "SPECIALS",
    category: "Fruit & Veg",
    description: "Shop this must-have specials"
  },
  {
    id: "2",
    name: "Fresh Milk 2L",
    price: 3.50,
    image: "/images/specials/milk.jpg",
    badge: "SPECIAL",
    category: "Dairy & Fridge",
    description: "Fill the fridge for less"
  },
  {
    id: "3",
    name: "Chicken Breast",
    price: 8.99,
    originalPrice: 12.99,
    image: "/images/specials/chicken.jpg",
    badge: "50% OFF",
    category: "Meat",
    description: "Level up your home"
  },
  {
    id: "4",
    name: "Beauty Products",
    price: 15.99,
    image: "/images/specials/beauty.jpg",
    badge: "SPECIALS",
    category: "Beauty",
    description: "Beauty"
  },
  {
    id: "5",
    name: "Frozen Pizza",
    price: 5.99,
    image: "/images/specials/pizza.jpg",
    badge: "SPECIALS",
    category: "Freezer",
    description: "Freezer"
  },
  {
    id: "6",
    name: "Party Supplies",
    price: 12.99,
    image: "/images/specials/party.jpg",
    badge: "BOOST BIG ON YOUR FAVES",
    category: "Party",
    description: "Boost $ and participating products. T&Cs apply"
  },
  // Spring picks products
  {
    id: "7",
    name: "Shark Cordless Detect Pro Stick Vacuum Cleaner",
    price: 845.00,
    image: "/images/specials/vacuum.jpg",
    badge: "½ PRICE",
    category: "Spring Picks"
  },
  {
    id: "8",
    name: "Essteele Per Salute Nonstick Entree Triple Pack 20/24/28cm IJ09210",
    price: 165.00,
    image: "/images/specials/cookware.jpg",
    badge: "½ PRICE",
    category: "Spring Picks"
  },
  {
    id: "9",
    name: "Devanti 48kg Ice Maker Commercial Machine",
    price: 367.00,
    image: "/images/specials/icemaker.jpg",
    badge: "SAVE $280",
    category: "Spring Picks"
  },
  {
    id: "10",
    name: "Revlon One-Step Volumiser Original 1st Blowout Brush Pink",
    price: 49.00,
    image: "/images/specials/hairbrush.jpg",
    badge: "SAVE $50",
    category: "Spring Picks"
  },
  {
    id: "11",
    name: "Devanti 4kg Mini Portable Washing Machine",
    price: 221.00,
    image: "/images/specials/washer.jpg",
    badge: "SAVE $120",
    category: "Spring Picks"
  },
  {
    id: "12",
    name: "De'Longhi La Specialista Maestro",
    price: 349.00,
    image: "/images/specials/coffee.jpg",
    badge: "SAVE $150",
    category: "Spring Picks"
  },
  // Top specials of the week
  {
    id: "13",
    name: "Coca-Cola Soft Drink Cans",
    price: 28.00,
    image: "/images/specials/coke.jpg",
    badge: "SAVE $16.80",
    category: "Top Specials"
  },
  {
    id: "14",
    name: "Pringles Original Crisps",
    price: 2.75,
    image: "/images/specials/pringles.jpg",
    badge: "½ PRICE",
    category: "Top Specials"
  },
  {
    id: "15",
    name: "Twirl Chocolate",
    price: 3.50,
    image: "/images/specials/twirl.jpg",
    badge: "½ PRICE",
    category: "Top Specials"
  },
  {
    id: "16",
    name: "Drumstick Ice Cream",
    price: 4.75,
    image: "/images/specials/drumstick.jpg",
    badge: "½ PRICE",
    category: "Top Specials"
  },
  {
    id: "17",
    name: "Coca-Cola Soft Drink Cans 24pk",
    price: 28.00,
    image: "/images/specials/coke2.jpg",
    badge: "SAVE $16.80",
    category: "Top Specials"
  },
  {
    id: "18",
    name: "Doritos Corn Chips",
    price: 2.75,
    image: "/images/specials/doritos.jpg",
    badge: "½ PRICE",
    category: "Top Specials"
  }
];

export interface CategoryBadge {
  id: string;
  label: string;
  icon: string;
  color?: string;
}

export const categoryBadges: CategoryBadge[] = [
  { id: "specials", label: "Specials", icon: "🏷️" },
  { id: "half-price", label: "½ Price", icon: "½" },
  { id: "spring", label: "Spring Shop", icon: "🌸" },
  { id: "lower-price", label: "Lower-than-Price", icon: "💰" },
  { id: "everyday", label: "Everyday Market", icon: "🛒" },
  { id: "click-collect", label: "Click & Collect", icon: "📦" },
  { id: "bundles", label: "Bundles", icon: "🎁" },
  { id: "recipes", label: "Recipes and ideas", icon: "👨‍🍳" },
  { id: "earn-more", label: "Earn more", icon: "💚" },
  { id: "christmas", label: "Christmas", icon: "🎄" },
  { id: "pick-up", label: "Pick it up", icon: "🛍️" }
];
