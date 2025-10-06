# Code Structure Documentation

This document provides a detailed explanation of what each section of the codebase does, how components interact, and the overall architecture of the shopping app.

## 📁 Directory Overview

### `/src/components/` - UI Components

#### Core Navigation Components
- **`BottomNav.tsx`** - Main navigation bar with 5 tabs (Home, Lists, Products, My Aisle, More)
  - Features Azure AI-themed My Aisle button with gradient background
  - Implements active state management with React Router
  - Includes hover animations and star pulse effects
  - Uses Lucide icons for consistent iconography

- **`TopBar.tsx`** - Header component with search and cart access
  - Displays cart item count with real-time updates
  - Integrates search dialog functionality
  - Provides consistent header across all pages
  - Responsive design for mobile optimization

- **`Header.tsx`** - Flexible header component for individual pages
  - Accepts title prop for page-specific headings
  - Includes back navigation where appropriate
  - Maintains consistent styling across routes

#### Product Display Components
- **`ProductCard.tsx`** - Reusable product display component
  - Shows product image, name, price, and savings
  - Implements add to cart functionality
  - Features consistent height containers to prevent layout shifts
  - Includes hover effects and interactive states

- **`SpecialProductCard.tsx`** - Enhanced product card for promotions
  - Extends ProductCard with special offer styling
  - Includes promotional badges and discount indicators
  - Features eye-catching design for marketing content

- **`BundleCard.tsx`** - Recipe/bundle product display
  - Shows ingredient lists with quantities
  - Calculates bundle pricing and savings
  - Implements add entire bundle to cart functionality
  - Features expandable ingredient details

#### Interactive Components
- **`CartSheet.tsx`** - Slide-out cart interface
  - Displays cart items with quantity controls
  - Shows running total and savings calculations
  - Provides checkout navigation
  - Implements remove item functionality

- **`SearchDialog.tsx`** - Full-screen search interface
  - Features search input with autocomplete
  - Displays search results in grid layout
  - Includes filter options and categories
  - Mobile-optimized touch interface

- **`AIAssistantModal.tsx`** - AI help interface
  - Azure AI-themed design with gradient backgrounds
  - Context-sensitive help based on current page
  - Features typing indicators and chat-like interface
  - Implements long-press activation gesture

#### Utility Components
- **`TimeLocation.tsx`** - Delivery time and location display
  - Shows current delivery window
  - Includes location picker functionality
  - Features time slot selection
  - Integrates with pickup/delivery preferences

- **`SectionHeader.tsx`** - Consistent section headings
  - Provides standardized section titles
  - Includes optional action buttons
  - Maintains typography consistency
  - Features responsive spacing

### `/src/components/ui/` - Base UI Components (shadcn/ui)

This directory contains foundational UI components built on Radix UI primitives:

- **Form Controls**: `button.tsx`, `input.tsx`, `select.tsx`, `checkbox.tsx`
- **Layout**: `card.tsx`, `sheet.tsx`, `dialog.tsx`, `accordion.tsx`
- **Navigation**: `tabs.tsx`, `breadcrumb.tsx`, `pagination.tsx`
- **Feedback**: `toast.tsx`, `alert.tsx`, `skeleton.tsx`, `progress.tsx`
- **Data Display**: `table.tsx`, `badge.tsx`, `avatar.tsx`, `calendar.tsx`

Each component follows the shadcn/ui pattern:
- Unstyled Radix UI primitive as foundation
- Tailwind CSS for styling
- TypeScript for type safety
- Accessible by default
- Customizable through CSS variables

### `/src/pages/` - Route Components

#### Main Shopping Pages
- **`Home.tsx`** - Homepage with promotions and category access
  - Features Shop My Aisle banner with Azure AI gradient
  - Displays product carousels for different categories
  - Includes animated elements (star blink, shimmer borders)
  - Implements horizontal scrolling for product lists
  - Features 5 AI category icons (RotateCcw, Package, UtensilsCrossed, Calendar, Sparkles)

- **`MyAisle.tsx`** - AI-powered product recommendations
  - Azure AI-themed header with animated dots
  - Category switching between Repeat Buys, Quick Meals, etc.
  - Recipe cards with ingredient bundling
  - Quantity controls and smart recommendations
  - Long-press AI assistant integration

- **`Products.tsx`** - Category-based product browsing
  - Grid layout for product display
  - Category filtering and search
  - Pagination for large product lists
  - Sort options (price, popularity, etc.)

- **`Specials.tsx`** - Promotional offers and deals
  - Special pricing displays
  - Limited-time offer countdowns
  - Featured product highlights
  - Bulk discount information

#### List Management Pages
- **`Lists.tsx`** - Shopping list overview
  - Displays all user shopping lists
  - Quick access to recent lists
  - Create new list functionality
  - List sharing and collaboration features

- **`ListDetail.tsx`** - Individual list management
  - Shows items in specific list
  - Add/remove items from list
  - Check off completed items
  - List organization and categorization

#### Specialized Pages
- **`Checkout.tsx`** - Purchase completion flow
  - Order summary with itemized pricing
  - Payment method selection
  - Delivery/pickup options
  - Order confirmation interface

- **`More.tsx`** - Additional app features and settings
  - Account management
  - App preferences
  - Help and support links
  - Legal information

#### Category-Specific Pages
- **`RefillReady.tsx`** - Household essentials
- **`HolidayLunches.tsx`** - Seasonal meal planning
- **`DinnerSpecials.tsx`** - Evening meal recommendations

### `/src/config/` - Configuration and Data

- **`products.ts`** - Product catalog and category definitions
  - Complete product database with pricing
  - Category hierarchies and relationships
  - Product attributes (organic, gluten-free, etc.)
  - Stock levels and availability

### `/src/lib/` - Utilities and State Management

- **`cartStore.ts`** - Shopping cart state management
  ```typescript
  // Cart operations
  - addToCart(product, quantity)
  - removeFromCart(productId)
  - updateQuantity(productId, quantity)
  - clearCart()
  - calculateTotal()
  ```
  - Implements Zustand-style reactive state
  - Persists cart across sessions
  - Handles quantity validation
  - Calculates totals and discounts

- **`utils.ts`** - Helper functions and utilities
  - String formatting functions
  - Date/time utilities
  - Validation helpers
  - Common calculations

### `/src/hooks/` - Custom React Hooks

- **`use-mobile.tsx`** - Mobile device detection
  - Detects screen size and touch capabilities
  - Provides responsive behavior flags
  - Optimizes interactions for mobile

- **`use-toast.ts`** - Toast notification system
  - Manages app-wide notifications
  - Success, error, and info message types
  - Auto-dismiss and manual controls

## 🎨 Theming and Design System

### Color System (`tailwind.config.ts`)
```typescript
colors: {
  brand: {
    primary: '#1e6b3a',    // Deep green for main actions
    secondary: '#2d8a45',  // Mid green for secondary actions
    accent: '#f5d547',     // Citrus yellow for highlights
  },
  neutral: {
    50: '#f7f7f5',         // Background color for all pages
  }
}
```

### Azure AI Gradient
- **Gradient Definition**: `from-blue-600 via-brand-secondary to-cyan-500`
- **Usage**: My Aisle features, AI assistant, smart recommendations
- **Purpose**: Conveys advanced AI capabilities and modern technology

### Animation System
- **Shimmer Effect**: Border light animation for premium feel
- **Pulse Animations**: Star icons and interactive elements
- **Hover Transitions**: Smooth state changes
- **Micro-interactions**: Button press feedback

## 🔄 Data Flow Architecture

### State Management Flow
1. **User Interaction** → Component event handler
2. **Component** → Calls cart store action
3. **Store** → Updates global state
4. **React** → Re-renders affected components
5. **UI** → Reflects new state

### Cart Management Example
```typescript
// User adds product to cart
const handleAddToCart = (product) => {
  cartStore.addToCart(product, quantity)
  toast.success(`Added ${product.name} to cart`)
}

// Cart store updates
const addToCart = (product, quantity) => {
  set(state => ({
    items: [...state.items, { product, quantity }],
    total: calculateTotal(newItems)
  }))
}

// Components re-render with new cart count
const CartButton = () => {
  const itemCount = cartStore.items.length
  return <Button>{itemCount} items</Button>
}
```

## 📱 Mobile-First Design Patterns

### Touch Optimization
- **Minimum Touch Target**: 44px × 44px for all interactive elements
- **Gesture Support**: Long press for AI assistant activation
- **Scroll Behavior**: Horizontal carousels with momentum scrolling
- **Navigation**: Bottom-mounted tabs for thumb accessibility

### Responsive Breakpoints
- **Mobile**: < 768px (primary target)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px (enhanced experience)

### Performance Optimizations
- **Lazy Loading**: Images load as they enter viewport
- **Virtual Scrolling**: Large lists render only visible items
- **Component Splitting**: Route-based code splitting
- **Asset Optimization**: WebP images with fallbacks

## 🧩 Component Interaction Patterns

### Parent-Child Communication
```typescript
// Parent passes data down
<ProductCard 
  product={product} 
  onAddToCart={handleAddToCart}
  variant="featured"
/>

// Child communicates up through callbacks
const ProductCard = ({ product, onAddToCart, variant }) => {
  return (
    <Button onClick={() => onAddToCart(product)}>
      Add to Cart
    </Button>
  )
}
```

### Global State Access
```typescript
// Components access global cart state
const cartItems = cartStore.items
const cartTotal = cartStore.total

// Components trigger global actions
cartStore.addToCart(product, quantity)
cartStore.updateQuantity(id, newQuantity)
```

### Event Propagation
- **Click Events**: Handled at appropriate component level
- **Keyboard Events**: Focus management for accessibility
- **Touch Events**: Long press detection for AI features
- **Scroll Events**: Infinite loading and parallax effects

## 🔧 Development Patterns

### TypeScript Usage
- **Strict Mode**: Enabled for type safety
- **Interface Definitions**: Consistent data structures
- **Generic Components**: Reusable with type parameters
- **Prop Validation**: Runtime and compile-time checking

### Component Organization
- **Single Responsibility**: Each component has one clear purpose
- **Composition**: Complex UI built from simple components
- **Props Interface**: Clear contracts between components
- **Export Patterns**: Named exports for utilities, default for components

### Testing Strategy
- **Component Tests**: React Testing Library for UI logic
- **Unit Tests**: Pure functions and utilities
- **Integration Tests**: User workflow scenarios
- **E2E Tests**: Complete shopping journey validation

## 🚀 Build and Deployment

### Vite Configuration
- **Fast HMR**: Hot module replacement for development
- **Tree Shaking**: Removes unused code from bundles
- **Asset Processing**: Optimizes images and fonts
- **Environment Variables**: Manages configuration

### Production Optimizations
- **Code Splitting**: Reduces initial bundle size
- **Asset Compression**: Gzip and Brotli compression
- **CDN Ready**: Static assets for edge deployment
- **PWA Capabilities**: Service worker for offline functionality

This architecture provides a scalable, maintainable foundation for a modern shopping application with emphasis on mobile performance, AI integration, and exceptional user experience.