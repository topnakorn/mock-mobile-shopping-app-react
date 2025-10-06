# Mock Mobile Shopping App - React

A sophisticated, AI-powered mobile shopping application built with React, TypeScript, and modern web technologies. This app simulates a premium grocery shopping experience with features like AI-driven product recommendations, dynamic shopping lists, and an intuitive mobile-first interface.

## 🌟 Features

### 🤖 AI-Powered Shopping Experience
- **My Aisle**: AI-curated product recommendations powered by Azure
- **Smart Categories**: Repeat buys, refill-ready items, holiday recipes, and dinner specials
- **Recipe Recommendations**: Interactive recipe cards with quantity controls and bundle purchasing
- **Long Press AI Assistant**: Context-sensitive AI help through gesture interactions

### 🛒 Shopping Functionality
- **Dynamic Cart Management**: Real-time cart updates with quantity controls
- **Shopping Lists**: Create, manage, and organize multiple shopping lists
- **Product Categories**: Browse products by category with filtering
- **Special Offers**: Dedicated specials page with promotional pricing

### 🎨 Design System
- **Azure AI Brand Theme**: Sophisticated gradient design language
- **Semantic Color Tokens**: Consistent color system across the application
- **Responsive Layout**: Mobile-first design with touch-optimized interactions
- **Smooth Animations**: Subtle hover effects and transitions throughout

### 📱 Mobile Experience
- **Bottom Navigation**: Easy thumb-friendly navigation
- **Touch Gestures**: Long press interactions for advanced features
- **Optimized Performance**: Fast loading and smooth scrolling
- **Accessibility**: WCAG compliant with proper focus management

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mock-mobile-shopping-app-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Build for Production
```bash
npm run build
# or
yarn build
```

## 🛠 Tech Stack

### Core Technologies
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development experience
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing and navigation

### UI Framework
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality component library
- **Lucide React** - Beautiful icon system
- **Radix UI** - Unstyled, accessible UI primitives

### State Management
- **Zustand-style Store** - Lightweight state management for cart and lists
- **React Hooks** - Local component state management
- **Context API** - Theme and global state sharing

### Development Tools
- **ESLint** - Code linting and quality enforcement
- **PostCSS** - CSS processing and optimization
- **TypeScript Config** - Strict type checking configuration

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (shadcn/ui)
│   ├── BottomNav.tsx   # Main navigation component
│   ├── TopBar.tsx      # Header with cart and search
│   └── ...             # Feature-specific components
├── pages/              # Route components
│   ├── Home.tsx        # Homepage with promotions
│   ├── MyAisle.tsx     # AI-powered recommendations
│   ├── Lists.tsx       # Shopping list management
│   ├── Specials.tsx    # Special offers and deals
│   └── ...             # Additional pages
├── config/             # Configuration and mock data
│   ├── products.ts     # Product catalog and categories
│   ├── customerData.ts # Customer profiles and recipes
│   └── homeProducts.ts # Homepage product data
├── lib/                # Utilities and stores
│   ├── cartStore.ts    # Shopping cart state management
│   └── utils.ts        # Helper functions
├── hooks/              # Custom React hooks
└── tokens/             # Design system tokens
    └── colors.css      # Semantic color definitions
```

## 🎨 Design System

### Color Palette
- **Brand Primary**: `#1e6b3a` (Deep Green)
- **Brand Secondary**: `#2d8a45` (Mid Green)  
- **Brand Accent**: `#f5d547` (Citrus Yellow)
- **Neutral Background**: `#f7f7f5` (Warm Neutral)

### AI Theme
- **Azure Gradient**: Blue to green to cyan for AI-powered features
- **Interactive Animations**: Subtle hover effects and micro-interactions
- **Semantic Tokens**: Consistent color usage across components

## 🔧 Key Features Implementation

### AI-Powered Recommendations
The `MyAisle.tsx` component implements sophisticated AI-style recommendations with:
- Dynamic category switching
- Recipe-based shopping with ingredient bundling
- Quantity management with recommended amounts
- Long press interactions for AI assistance

### Shopping Cart Management
Centralized cart state in `cartStore.ts` provides:
- Real-time cart updates across all components
- Persistent cart state during navigation
- Quantity controls and product management
- Shopping list integration

### Responsive Design
Mobile-first approach with:
- Touch-optimized button sizes (minimum 44px)
- Thumb-friendly navigation placement
- Swipe-friendly horizontal scrolling
- Consistent spacing and typography scales

## 🚦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint code analysis

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 License

This project is for demonstration purposes. All product images and branding are used for educational/portfolio purposes only.

## 🤝 Contributing

This is a portfolio project, but suggestions and feedback are welcome! Feel free to:
1. Open issues for bugs or feature suggestions
2. Submit pull requests for improvements
3. Share feedback on the user experience

## 🔮 Future Enhancements

- **Real Backend Integration**: Connect to actual product APIs
- **User Authentication**: Personal accounts and preferences
- **Offline Support**: PWA capabilities for offline shopping
- **Push Notifications**: Deal alerts and order updates
- **Advanced AI**: Machine learning-based recommendations
- **Payment Integration**: Real checkout and payment processing

---

**Built with ❤️ using React, TypeScript, and modern web technologies**
