# Product Images for Specials Page

Place your product images in this folder. The product configuration in `src/config/products.ts` references images from this location.

## Image Guidelines

- **Format**: JPG, PNG, or WebP
- **Size**: Recommended 400x400px minimum
- **Naming**: Use descriptive names (e.g., banana.jpg, milk.jpg)

## Current Product Image Mapping

Edit `src/config/products.ts` to update product details and image paths:

1. `banana.jpg` - Fresh Bananas
2. `milk.jpg` - Fresh Milk 2L
3. `chicken.jpg` - Chicken Breast
4. `beauty.jpg` - Beauty Products
5. `pizza.jpg` - Frozen Pizza
6. `party.jpg` - Party Supplies
7. `vacuum.jpg` - Shark Cordless Vacuum
8. `cookware.jpg` - Essteele Pan Set
9. `icemaker.jpg` - Ice Maker Machine
10. `hairbrush.jpg` - Revlon Hair Brush
11. `washer.jpg` - Mini Washing Machine
12. `coffee.jpg` - Coffee Machine
13. `coke.jpg` - Coca-Cola Cans
14. `pringles.jpg` - Pringles Chips
15. `twirl.jpg` - Twirl Chocolate
16. `drumstick.jpg` - Drumstick Ice Cream
17. `coke2.jpg` - Coca-Cola 24pk
18. `doritos.jpg` - Doritos Chips

## How to Add New Products

1. Add your product image to this folder
2. Open `src/config/products.ts`
3. Add a new product object to the `specialsProducts` array
4. Reference your image path: `/images/specials/your-image.jpg`
