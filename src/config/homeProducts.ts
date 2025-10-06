export interface HomeProduct {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  category: string;
  description?: string;
  isSpecial?: boolean;
  discount?: string;
}

export interface HomeSection {
  id: string;
  title: string;
  products: HomeProduct[];
}

// Mock data for home page sections
export const homeProducts: HomeProduct[] = [
  // Buy Again Section
  {
    id: "ba1",
    name: "Coca-Cola Original 24x375mL",
    price: 29.00,
    originalPrice: 51.00,
    image: "/placeholder.svg",
    badge: "SAVE $22.00",
    category: "Drinks",
    isSpecial: true,
    discount: "SAVE $22.00"
  },
  {
    id: "ba2", 
    name: "Bananas",
    price: 0.63,
    image: "/placeholder.svg",
    category: "Fruit & Veg"
  },
  {
    id: "ba3",
    name: "Bacon Short Cut",
    price: 15.00,
    image: "/placeholder.svg",
    badge: "WOOLWORTHS",
    category: "Meat"
  },
  {
    id: "ba4",
    name: "Potatoes",
    price: 1.44,
    image: "/placeholder.svg",
    category: "Fruit & Veg"
  },
  {
    id: "ba5",
    name: "Lactose Free Milk",
    price: 4.50,
    image: "/placeholder.svg",
    badge: "WOOLWORTHS",
    category: "Dairy"
  },
  {
    id: "ba6",
    name: "Bread Wholemeal",
    price: 3.20,
    image: "/placeholder.svg",
    badge: "TIP TOP",
    category: "Bakery"
  }
];

export const specialsProducts: HomeProduct[] = [
  {
    id: "sp1",
    name: "Oranges",
    price: 5.47,
    image: "/placeholder.svg",
    badge: "½ PRICE",
    category: "Fruit & Veg",
    isSpecial: true
  },
  {
    id: "sp2",
    name: "Milk Full Cream 2L",
    price: 3.40,
    image: "/placeholder.svg",
    badge: "½ PRICE", 
    category: "Dairy",
    isSpecial: true
  },
  {
    id: "sp3",
    name: "Beef Premium 500g",
    price: 7.50,
    originalPrice: 15.00,
    image: "/placeholder.svg",
    badge: "HALF PRICE",
    category: "Meat",
    isSpecial: true
  },
  {
    id: "sp4",
    name: "Pringles Original",
    price: 2.75,
    originalPrice: 5.50,
    image: "/placeholder.svg",
    badge: "½ PRICE",
    category: "Pantry",
    isSpecial: true
  },
  {
    id: "sp5",
    name: "Coca-Cola 1.25L",
    price: 2.70,
    originalPrice: 5.40,
    image: "/placeholder.svg",
    badge: "½ PRICE",
    category: "Drinks",
    isSpecial: true
  },
  {
    id: "sp6",
    name: "Tissues 3 Ply",
    price: 5.50,
    originalPrice: 11.00,
    image: "/placeholder.svg",
    badge: "½ PRICE",
    category: "Health & Beauty",
    isSpecial: true
  }
];

export const valueProducts: HomeProduct[] = [
  {
    id: "vp1",
    name: "Sweet Corn",
    price: 1.50,
    image: "/placeholder.svg",
    category: "Fruit & Veg"
  },
  {
    id: "vp2",
    name: "White Bread",
    price: 1.60,
    image: "/placeholder.svg",
    category: "Bakery"
  },
  {
    id: "vp3",
    name: "Perfume 50ml",
    price: 10.00,
    image: "/placeholder.svg",
    category: "Health & Beauty"
  },
  {
    id: "vp4",
    name: "Pet Food Dry 1.5kg",
    price: 12.00,
    image: "/placeholder.svg",
    category: "Pet"
  },
  {
    id: "vp5",
    name: "Boost Drinks 6pk",
    price: 8.50,
    image: "/placeholder.svg",
    category: "Health & Beauty"
  }
];

export const homeSections: HomeSection[] = [
  {
    id: "buy-again",
    title: "Buy again",
    products: homeProducts
  },
  {
    id: "specials-offers", 
    title: "My specials and offers",
    products: specialsProducts
  },
  {
    id: "great-value",
    title: "Helping you find great value",
    products: valueProducts
  }
];