import { Product } from "./products";

export interface Recipe {
  id: string;
  name: string;
  cuisine: string;
  description: string;
  cookingTime: string;
  difficulty: string;
  image: string;
  ingredients: Product[];
}

export interface CustomerProfile {
  repeatBuys: Product[];
  refillReady: Product[];
  recipes: Recipe[];
}

// Mock customer data
export const customerProfile: CustomerProfile = {
  repeatBuys: [
    {
      id: "rp1",
      name: "Organic Milk",
      price: 4.99,
      image: "/placeholder.svg",
      category: "Dairy"
    },
    {
      id: "rp2", 
      name: "Whole Grain Bread",
      price: 3.49,
      image: "/placeholder.svg",
      category: "Bakery"
    },
    {
      id: "rp3",
      name: "Free Range Eggs",
      price: 5.99,
      image: "/placeholder.svg",
      category: "Dairy"
    },
    {
      id: "rp4",
      name: "Greek Yogurt",
      price: 6.49,
      image: "/placeholder.svg",
      category: "Dairy"
    },
    {
      id: "rp5",
      name: "Bananas",
      price: 2.99,
      image: "/placeholder.svg",
      category: "Fruit"
    },
    {
      id: "rp6",
      name: "Chicken Breast",
      price: 12.99,
      image: "/placeholder.svg",
      category: "Meat"
    },
    {
      id: "rp7",
      name: "Brown Rice",
      price: 4.49,
      image: "/placeholder.svg",
      category: "Pantry"
    },
    {
      id: "rp8",
      name: "Avocados",
      price: 3.99,
      image: "/placeholder.svg",
      category: "Fruit"
    },
    {
      id: "rp9",
      name: "Pasta",
      price: 2.49,
      image: "/placeholder.svg",
      category: "Pantry"
    },
    {
      id: "rp10",
      name: "Cheese Block",
      price: 7.99,
      image: "/placeholder.svg",
      category: "Dairy"
    },
    {
      id: "rp11",
      name: "Tomatoes",
      price: 4.99,
      image: "/placeholder.svg",
      category: "Vegetables"
    },
    {
      id: "rp12",
      name: "Olive Oil",
      price: 8.99,
      image: "/placeholder.svg",
      category: "Pantry"
    }
  ],
  
  refillReady: [
    {
      id: "rf1",
      name: "Olive Oil",
      price: 8.99,
      image: "/placeholder.svg",
      category: "Pantry"
    },
    {
      id: "rf2",
      name: "Basmati Rice",
      price: 4.99,
      image: "/placeholder.svg",
      category: "Pantry"
    },
    {
      id: "rf3",
      name: "Black Pepper",
      price: 3.99,
      image: "/placeholder.svg",
      category: "Spices"
    },
    {
      id: "rf4",
      name: "Sea Salt",
      price: 2.99,
      image: "/placeholder.svg",
      category: "Spices"
    },
    {
      id: "rf5",
      name: "Flour",
      price: 3.49,
      image: "/placeholder.svg",
      category: "Pantry"
    },
    {
      id: "rf6",
      name: "Sugar",
      price: 2.99,
      image: "/placeholder.svg",
      category: "Pantry"
    },
    {
      id: "rf7",
      name: "Vanilla Extract",
      price: 5.99,
      image: "/placeholder.svg",
      category: "Baking"
    },
    {
      id: "rf8",
      name: "Honey",
      price: 6.99,
      image: "/placeholder.svg",
      category: "Pantry"
    },
    {
      id: "rf9",
      name: "Soy Sauce",
      price: 4.49,
      image: "/placeholder.svg",
      category: "Asian"
    },
    {
      id: "rf10",
      name: "Baking Powder",
      price: 2.99,
      image: "/placeholder.svg",
      category: "Baking"
    }
  ],

  recipes: [
    {
      id: "recipe1",
      name: "Thai Green Curry",
      cuisine: "Thai",
      description: "Authentic Thai green curry with coconut milk and fresh vegetables",
      cookingTime: "30 min",
      difficulty: "Medium",
      image: "/placeholder.svg",
      ingredients: [
        {
          id: "ing1",
          name: "Green Curry Paste (50g)",
          price: 4.99,
          image: "/placeholder.svg",
          category: "Asian",
          recommendedQuantity: 1
        },
        {
          id: "ing2",
          name: "Coconut Milk (400ml can)",
          price: 2.99,
          image: "/placeholder.svg",
          category: "Asian",
          recommendedQuantity: 2
        },
        {
          id: "ing3",
          name: "Chicken Thigh Fillets (500g)",
          price: 8.99,
          image: "/placeholder.svg",
          category: "Meat",
          recommendedQuantity: 1
        },
        {
          id: "ing4",
          name: "Thai Eggplant (250g)",
          price: 3.99,
          image: "/placeholder.svg",
          category: "Vegetables",
          recommendedQuantity: 2
        },
        {
          id: "ing5",
          name: "Thai Basil (30g pack)",
          price: 2.99,
          image: "/placeholder.svg",
          category: "Herbs",
          recommendedQuantity: 1
        },
        {
          id: "ing5b",
          name: "Fish Sauce (200ml)",
          price: 3.49,
          image: "/placeholder.svg",
          category: "Asian",
          recommendedQuantity: 1
        },
        {
          id: "ing5c",
          name: "Jasmine Rice (1kg)",
          price: 4.99,
          image: "/placeholder.svg",
          category: "Pantry",
          recommendedQuantity: 1
        }
      ]
    },
    {
      id: "recipe2",
      name: "Pad Thai",
      cuisine: "Thai",
      description: "Classic Thai stir-fried noodles with tamarind and peanuts",
      cookingTime: "25 min",
      difficulty: "Medium",
      image: "/placeholder.svg",
      ingredients: [
        {
          id: "ing6",
          name: "Pad Thai Rice Noodles (375g)",
          price: 3.99,
          image: "/placeholder.svg",
          category: "Asian",
          recommendedQuantity: 1
        },
        {
          id: "ing7",
          name: "Tamarind Paste (100g)",
          price: 4.49,
          image: "/placeholder.svg",
          category: "Asian",
          recommendedQuantity: 1
        },
        {
          id: "ing8",
          name: "Raw Tiger Prawns (400g)",
          price: 14.99,
          image: "/placeholder.svg",
          category: "Seafood",
          recommendedQuantity: 1
        },
        {
          id: "ing9",
          name: "Bean Sprouts (250g)",
          price: 2.49,
          image: "/placeholder.svg",
          category: "Vegetables",
          recommendedQuantity: 1
        },
        {
          id: "ing9b",
          name: "Crushed Peanuts (150g)",
          price: 3.99,
          image: "/placeholder.svg",
          category: "Nuts",
          recommendedQuantity: 1
        },
        {
          id: "ing9c",
          name: "Lime (6 pack)",
          price: 2.99,
          image: "/placeholder.svg",
          category: "Produce",
          recommendedQuantity: 1
        },
        {
          id: "ing9d",
          name: "Eggs (dozen)",
          price: 5.99,
          image: "/placeholder.svg",
          category: "Dairy",
          recommendedQuantity: 1
        }
      ]
    },
    {
      id: "recipe3",
      name: "Beef Stroganoff",
      cuisine: "European",
      description: "Classic Russian beef stroganoff with creamy mushroom sauce",
      cookingTime: "45 min",
      difficulty: "Medium",
      image: "/placeholder.svg",
      ingredients: [
        {
          id: "ing11",
          name: "Beef Strips (500g)",
          price: 18.99,
          image: "/placeholder.svg",
          category: "Meat",
          recommendedQuantity: 1
        },
        {
          id: "ing12",
          name: "Swiss Brown Mushrooms (200g)",
          price: 4.99,
          image: "/placeholder.svg",
          category: "Vegetables",
          recommendedQuantity: 2
        },
        {
          id: "ing13",
          name: "Sour Cream (300ml)",
          price: 4.49,
          image: "/placeholder.svg",
          category: "Dairy",
          recommendedQuantity: 1
        },
        {
          id: "ing14",
          name: "Egg Fettuccine (500g)",
          price: 3.99,
          image: "/placeholder.svg",
          category: "Pasta",
          recommendedQuantity: 1
        },
        {
          id: "ing15",
          name: "Brown Onion (1kg bag)",
          price: 2.99,
          image: "/placeholder.svg",
          category: "Vegetables",
          recommendedQuantity: 1
        },
        {
          id: "ing15b",
          name: "Beef Stock (1L)",
          price: 3.99,
          image: "/placeholder.svg",
          category: "Pantry",
          recommendedQuantity: 1
        }
      ]
    },
    {
      id: "recipe4",
      name: "Butter Chicken",
      cuisine: "Indian",
      description: "Rich and creamy Indian butter chicken with aromatic spices",
      cookingTime: "40 min",
      difficulty: "Medium",
      image: "/placeholder.svg",
      ingredients: [
        {
          id: "ing16",
          name: "Chicken Thighs",
          price: 9.99,
          image: "/placeholder.svg",
          category: "Meat"
        },
        {
          id: "ing17",
          name: "Tomato Puree",
          price: 2.99,
          image: "/placeholder.svg",
          category: "Pantry"
        },
        {
          id: "ing18",
          name: "Heavy Cream",
          price: 4.49,
          image: "/placeholder.svg",
          category: "Dairy"
        },
        {
          id: "ing19",
          name: "Garam Masala",
          price: 4.99,
          image: "/placeholder.svg",
          category: "Spices"
        },
        {
          id: "ing20",
          name: "Basmati Rice",
          price: 4.99,
          image: "/placeholder.svg",
          category: "Pantry"
        }
      ]
    },
    {
      id: "recipe5",
      name: "Jollof Rice",
      cuisine: "African",
      description: "West African one-pot rice dish with tomatoes and spices",
      cookingTime: "35 min",
      difficulty: "Easy",
      image: "/placeholder.svg",
      ingredients: [
        {
          id: "ing21",
          name: "Long Grain Rice",
          price: 3.99,
          image: "/placeholder.svg",
          category: "Pantry"
        },
        {
          id: "ing22",
          name: "Tomato Paste",
          price: 1.99,
          image: "/placeholder.svg",
          category: "Pantry"
        },
        {
          id: "ing23",
          name: "Bell Peppers",
          price: 3.49,
          image: "/placeholder.svg",
          category: "Vegetables"
        },
        {
          id: "ing24",
          name: "Scotch Bonnet Pepper",
          price: 2.49,
          image: "/placeholder.svg",
          category: "Vegetables"
        },
        {
          id: "ing25",
          name: "Chicken Stock",
          price: 3.49,
          image: "/placeholder.svg",
          category: "Pantry"
        }
      ]
    },
    {
      id: "recipe6",
      name: "Meat Pie",
      cuisine: "Australian",
      description: "Classic Australian meat pie with flaky pastry and seasoned beef",
      cookingTime: "60 min",
      difficulty: "Hard",
      image: "/placeholder.svg",
      ingredients: [
        {
          id: "ing26",
          name: "Ground Beef",
          price: 8.99,
          image: "/placeholder.svg",
          category: "Meat"
        },
        {
          id: "ing27",
          name: "Puff Pastry",
          price: 4.99,
          image: "/placeholder.svg",
          category: "Frozen"
        },
        {
          id: "ing28",
          name: "Onions",
          price: 2.49,
          image: "/placeholder.svg",
          category: "Vegetables"
        },
        {
          id: "ing29",
          name: "Worcestershire Sauce",
          price: 3.99,
          image: "/placeholder.svg",
          category: "Pantry"
        },
        {
          id: "ing30",
          name: "Beef Gravy Mix",
          price: 2.99,
          image: "/placeholder.svg",
          category: "Pantry"
        }
      ]
    },
    {
      id: "recipe7",
      name: "Gluten-Free Chicken Wraps",
      cuisine: "Thai",
      description: "Easy gluten-free wraps with grilled chicken perfect for kids to make",
      cookingTime: "15 min",
      difficulty: "Easy",
      image: "/placeholder.svg",
      ingredients: [
        {
          id: "ing31",
          name: "Gluten-Free Tortillas (8 pack)",
          price: 5.99,
          image: "/placeholder.svg",
          category: "Gluten-Free",
          recommendedQuantity: 1
        },
        {
          id: "ing32",
          name: "Pre-cooked Chicken Strips (300g)",
          price: 7.99,
          image: "/placeholder.svg",
          category: "Meat",
          recommendedQuantity: 1
        },
        {
          id: "ing33",
          name: "Butter Lettuce (1 head)",
          price: 2.99,
          image: "/placeholder.svg",
          category: "Vegetables",
          recommendedQuantity: 1
        },
        {
          id: "ing34",
          name: "Cherry Tomatoes (250g punnet)",
          price: 3.49,
          image: "/placeholder.svg",
          category: "Vegetables",
          recommendedQuantity: 1
        },
        {
          id: "ing35",
          name: "Lebanese Cucumber (each)",
          price: 1.99,
          image: "/placeholder.svg",
          category: "Vegetables",
          recommendedQuantity: 2
        },
        {
          id: "ing36",
          name: "Ranch Dressing (250ml)",
          price: 3.99,
          image: "/placeholder.svg",
          category: "Condiments",
          recommendedQuantity: 1
        }
      ]
    },
    {
      id: "recipe8",
      name: "Rice Paper Rolls",
      cuisine: "Thai", 
      description: "Fresh and healthy rice paper rolls - no cooking required, perfect for kids",
      cookingTime: "20 min",
      difficulty: "Easy",
      image: "/placeholder.svg",
      ingredients: [
        {
          id: "ing37",
          name: "Rice Paper Sheets (20 pack)",
          price: 4.49,
          image: "/placeholder.svg",
          category: "Asian",
          recommendedQuantity: 1
        },
        {
          id: "ing38",
          name: "Cooked Prawns (300g)",
          price: 12.99,
          image: "/placeholder.svg",
          category: "Seafood",
          recommendedQuantity: 1
        },
        {
          id: "ing39",
          name: "Rice Vermicelli (200g)",
          price: 3.99,
          image: "/placeholder.svg",
          category: "Asian",
          recommendedQuantity: 1
        },
        {
          id: "ing40",
          name: "Fresh Mint (20g pack)",
          price: 2.99,
          image: "/placeholder.svg",
          category: "Herbs",
          recommendedQuantity: 1
        },
        {
          id: "ing41",
          name: "Carrots (1kg bag)",
          price: 1.99,
          image: "/placeholder.svg",
          category: "Vegetables",
          recommendedQuantity: 1
        },
        {
          id: "ing42",
          name: "Sweet Chili Sauce (250ml)",
          price: 3.49,
          image: "/placeholder.svg",
          category: "Asian",
          recommendedQuantity: 1
        }
      ]
    }
  ]
};

// Additional products for recommendations
export const recommendedProducts: Product[] = [
  {
    id: "rec1",
    name: "Avocados",
    price: 2.99,
    image: "/placeholder.svg",
    category: "Produce"
  },
  {
    id: "rec2",
    name: "Salmon Fillet",
    price: 18.99,
    image: "/placeholder.svg",
    category: "Seafood"
  },
  {
    id: "rec3",
    name: "Greek Feta",
    price: 7.99,
    image: "/placeholder.svg",
    category: "Dairy"
  },
  {
    id: "rec4",
    name: "Quinoa",
    price: 6.99,
    image: "/placeholder.svg",
    category: "Health"
  },
  {
    id: "rec5",
    name: "Organic Spinach",
    price: 3.99,
    image: "/placeholder.svg",
    category: "Produce"
  }
];