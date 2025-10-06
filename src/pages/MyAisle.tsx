import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { cartStore } from "@/lib/cartStore";
import { customerProfile, recommendedProducts } from "@/config/customerData";
import { Sparkles, Plus, Minus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AIAssistantModal } from "@/components/AIAssistantModal";
import { Product } from "@/config/products";

type ActiveSection = "repeat-buys" | "refill-ready" | "holiday-lunches" | "dinner-specials" | "more";

const MyAisle = () => {
  const [cartCount, setCartCount] = useState(0);
  const [activeSection, setActiveSection] = useState<ActiveSection>("repeat-buys");
  const [showAIModal, setShowAIModal] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [pressTimer, setPressTimer] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const unsubscribe = cartStore.subscribe(() => {
      setCartCount(cartStore.getCartCount());
    });
    return unsubscribe;
  }, []);

  // Initialize recommended quantities when switching to recipe sections
  useEffect(() => {
    if (activeSection === "holiday-lunches" || activeSection === "dinner-specials") {
      const recipes = getSectionItems() as any[];
      const defaultQuantities: Record<string, number> = {};
      
      recipes.forEach(recipe => {
        recipe.ingredients.forEach((ingredient: Product) => {
          if (ingredient.recommendedQuantity && !quantities[ingredient.id]) {
            defaultQuantities[ingredient.id] = ingredient.recommendedQuantity;
          }
        });
      });
      
      if (Object.keys(defaultQuantities).length > 0) {
        setQuantities(prev => ({ ...prev, ...defaultQuantities }));
      }
    }
  }, [activeSection]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (pressTimer) {
        clearTimeout(pressTimer);
      }
    };
  }, [pressTimer]);

  const updateQuantity = (productId: string, newQuantity: number) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(0, newQuantity)
    }));
  };

  const addToCart = (product: Product) => {
    cartStore.addToCart(product);
  };

  const addBundleToCart = (products: Product[]) => {
    products.forEach(product => {
      const quantity = quantities[product.id] || 1; // Default to 1 if no quantity set
      for (let i = 0; i < quantity; i++) {
        cartStore.addToCart(product);
      }
    });
    // Clear quantities for this recipe's ingredients
    const updatedQuantities = { ...quantities };
    products.forEach(product => {
      delete updatedQuantities[product.id];
    });
    setQuantities(updatedQuantities);
  };

  // Long press handling with timer
  const handlePressStart = (event: React.TouchEvent | React.MouseEvent) => {
    event.preventDefault();
    const timer = setTimeout(() => {
      setShowAIModal(true);
    }, 500); // 500ms long press duration
    setPressTimer(timer);
  };

  const handlePressEnd = () => {
    if (pressTimer) {
      clearTimeout(pressTimer);
      setPressTimer(null);
    }
  };

  const totalItemsToAdd = () => {
    return Object.values(quantities).reduce((total, quantity) => total + quantity, 0);
  };

  const getSectionItems = (): Product[] | any[] => {
    switch (activeSection) {
      case "repeat-buys":
        return customerProfile.repeatBuys;
      case "refill-ready":
        return customerProfile.refillReady;
      case "holiday-lunches":
        return customerProfile.recipes.filter(r => r.cuisine === "Thai" || r.cuisine === "Indian");
      case "dinner-specials":
        return customerProfile.recipes.filter(r => r.cuisine === "European" || r.cuisine === "African" || r.cuisine === "Australian");
      case "more":
        return recommendedProducts;
      default:
        return [];
    }
  };

  const getSectionTitle = () => {
    switch (activeSection) {
      case "repeat-buys":
        return "Here's the items you buy every shop.";
      case "refill-ready":
        return "Items ready for refill";
      case "holiday-lunches":
        return "It's school holidays, here's some lunch ideas that are gluten free and easy enough for the kids to make themselves!";
      case "dinner-specials":
        return "Here's some items you've bought before that are on special";
      case "more":
        return "More recommended items for you";
      default:
        return "";
    }
  };

  const renderProductItem = (product: Product) => (
    <Card key={product.id} className="mb-4">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="flex-1">
            <h3 className="font-medium">{product.name}</h3>
            <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => updateQuantity(product.id, (quantities[product.id] || 0) - 1)}
              disabled={(quantities[product.id] || 0) === 0}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="w-8 text-center">{quantities[product.id] || 0}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => updateQuantity(product.id, (quantities[product.id] || 0) + 1)}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderRecipeItem = (recipe: any) => (
    <Card key={recipe.id} className="mb-4">
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div 
            className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0 cursor-pointer active:scale-95 transition-transform hover:ring-2 hover:ring-primary/50 relative"
            onTouchStart={handlePressStart}
            onTouchEnd={handlePressEnd}
            onMouseDown={handlePressStart}
            onMouseUp={handlePressEnd}
            onMouseLeave={handlePressEnd}
          >
            <img 
              src={recipe.image} 
              alt={recipe.name}
              className="w-full h-full object-cover rounded-lg pointer-events-none"
            />
            {/* Subtle indicator for long press */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white text-xs">ⓘ</span>
            </div>
          </div>
          <div className="flex-1">
            <h3 className="font-medium">{recipe.name}</h3>
            <p className="text-sm text-muted-foreground">{recipe.description}</p>
            <div className="flex gap-2 mt-2">
              <Badge variant="secondary">{recipe.cuisine}</Badge>
              <Badge variant="outline">{recipe.cookingTime}</Badge>
            </div>
          </div>
        </div>
        
        <div className="mt-4">
          <p className="text-sm font-medium mb-3">Ingredients needed:</p>
          <div className="space-y-2">
            {recipe.ingredients.map((ingredient: Product) => (
              <div key={ingredient.id} className="flex items-center justify-between bg-white rounded-lg border border-gray-200 p-3">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-12 h-8 bg-gray-200 rounded flex-shrink-0">
                    <img 
                      src={ingredient.image} 
                      alt={ingredient.name}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">$</span>
                      <span className="text-sm font-medium text-gray-700">{ingredient.name}</span>
                      <span className="text-sm text-brand-primary font-semibold ml-auto">${ingredient.price.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 ml-4">
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-8 h-8 p-0 rounded-full"
                      onClick={() => updateQuantity(ingredient.id, Math.max(0, (quantities[ingredient.id] || 0) - 1))}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-10 text-center text-sm font-medium bg-gray-100 rounded px-2 py-1">
                      {quantities[ingredient.id] || ingredient.recommendedQuantity || 0}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-8 h-8 p-0 rounded-full"
                      onClick={() => updateQuantity(ingredient.id, (quantities[ingredient.id] || 0) + 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 pt-3 border-t border-gray-200">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-medium">Total Bundle Price:</span>
              <span className="text-lg font-bold text-brand-primary">
                ${recipe.ingredients.reduce((total: number, ing: Product) => {
                  const quantity = quantities[ing.id] || 0;
                  return total + (ing.price * Math.max(1, quantity)); // Minimum 1 for bundle price calculation
                }, 0).toFixed(2)}
              </span>
            </div>
            <Button 
              className="w-full"
              onClick={() => addBundleToCart(recipe.ingredients)}
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add Full Recipe to Cart
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      <TopBar cartCount={cartCount} />
      
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 via-brand-secondary to-cyan-500 text-white p-4 text-center relative overflow-hidden">
        {/* Subtle AI pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-2 left-4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="absolute top-8 right-8 w-1 h-1 bg-white rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute bottom-4 left-8 w-1.5 h-1.5 bg-white rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-8 right-4 w-1 h-1 bg-white rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
        </div>
        
        <h1 className="text-xl font-bold flex items-center justify-center gap-2 relative z-10">
          My Aisle <Sparkles className="w-5 h-5" />
        </h1>
        <p className="text-sm opacity-90 relative z-10">Curated for you. Powered by AI on Azure</p>
      </div>

      {/* Category Tabs - Horizontal Layout */}
      <div className="mb-6 mt-6">
        <div className="flex gap-4 overflow-x-auto pb-4 px-4 pt-4">
          <div className="w-2 flex-shrink-0"></div> {/* Left spacer */}
          <button
            onClick={() => setActiveSection("repeat-buys")}
            className={`flex-shrink-0 flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-200 w-[100px] ${
              activeSection === "repeat-buys" 
                ? "border-primary bg-primary/10 shadow-lg scale-105" 
                : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
            }`}
          >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
              activeSection === "repeat-buys" ? "bg-primary/20" : "bg-gray-100"
            }`}>
              <img 
                src="/images/myaisle/repeat-buys.svg" 
                alt="Repeat Buys" 
                className="w-8 h-8"
              />
            </div>
            <span className="text-xs font-medium text-center leading-tight">Repeat Buys</span>
          </button>
          
          <button
            onClick={() => setActiveSection("refill-ready")}
            className={`flex-shrink-0 flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-200 w-[100px] ${
              activeSection === "refill-ready" 
                ? "border-primary bg-primary/10 shadow-lg scale-105" 
                : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
            }`}
          >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
              activeSection === "refill-ready" ? "bg-primary/20" : "bg-gray-100"
            }`}>
              <img 
                src="/images/myaisle/refill-ready.svg" 
                alt="Refill Ready" 
                className="w-8 h-8"
              />
            </div>
            <span className="text-xs font-medium text-center leading-tight">Refill Ready</span>
          </button>
          
          <button
            onClick={() => setActiveSection("holiday-lunches")}
            className={`flex-shrink-0 flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-200 w-[100px] ${
              activeSection === "holiday-lunches" 
                ? "border-primary bg-primary/10 shadow-lg scale-105" 
                : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
            }`}
          >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
              activeSection === "holiday-lunches" ? "bg-primary/20" : "bg-gray-100"
            }`}>
              <img 
                src="/images/myaisle/holiday-lunches.svg" 
                alt="Holiday Lunches" 
                className="w-8 h-8"
              />
            </div>
            <span className="text-xs font-medium text-center leading-tight">Holiday Lunches</span>
          </button>
          
          <button
            onClick={() => setActiveSection("dinner-specials")}
            className={`flex-shrink-0 flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-200 w-[100px] ${
              activeSection === "dinner-specials" 
                ? "border-primary bg-primary/10 shadow-lg scale-105" 
                : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
            }`}
          >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
              activeSection === "dinner-specials" ? "bg-primary/20" : "bg-gray-100"
            }`}>
              <img 
                src="/images/myaisle/dinner-specials.svg" 
                alt="Dinner Specials" 
                className="w-8 h-8"
              />
            </div>
            <span className="text-xs font-medium text-center leading-tight">Dinner Specials</span>
          </button>
          
          <button
            onClick={() => setActiveSection("more")}
            className={`flex-shrink-0 flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-200 w-[100px] ${
              activeSection === "more" 
                ? "border-primary bg-primary/10 shadow-lg scale-105" 
                : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
            }`}
          >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
              activeSection === "more" ? "bg-primary/20" : "bg-gray-100"
            }`}>
              <img 
                src="/images/myaisle/more.svg" 
                alt="More" 
                className="w-8 h-8"
              />
            </div>
            <span className="text-xs font-medium text-center leading-tight">More</span>
          </button>
          <div className="w-2 flex-shrink-0"></div> {/* Right spacer */}
        </div>
      </div>

      {/* Content Section */}
      <div className="px-4">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-yellow-400 fill-yellow-400 animate-pulse" style={{animationDuration: '2s'}} />
          <p className="text-sm text-muted-foreground">{getSectionTitle()}</p>
        </div>

        {activeSection === "repeat-buys" || activeSection === "refill-ready" || activeSection === "more" ? (
          <div>
            {(getSectionItems() as Product[]).map(renderProductItem)}
          </div>
        ) : (
          <div>
            {(getSectionItems() as any[]).map(renderRecipeItem)}
          </div>
        )}
      </div>

      {/* Add Items Button - Only show for non-recipe sections */}
      {totalItemsToAdd() > 0 && (activeSection === "repeat-buys" || activeSection === "refill-ready" || activeSection === "more") && (
        <div className="fixed bottom-24 left-4 right-4">
          <Button 
            className="w-full h-14"
            onClick={() => {
              Object.entries(quantities).forEach(([productId, quantity]) => {
                if (quantity > 0) {
                  // Check in regular products
                  let product = [...customerProfile.repeatBuys, ...customerProfile.refillReady, ...recommendedProducts]
                    .find(p => p.id === productId);
                  
                  // Check in recipe ingredients
                  if (!product) {
                    customerProfile.recipes.forEach(recipe => {
                      const ingredient = recipe.ingredients.find(ing => ing.id === productId);
                      if (ingredient) {
                        product = ingredient;
                      }
                    });
                  }
                  
                  if (product) {
                    for (let i = 0; i < quantity; i++) {
                      cartStore.addToCart(product);
                    }
                  }
                }
              });
              setQuantities({});
            }}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Add {totalItemsToAdd()} Items
          </Button>
        </div>
      )}

      <BottomNav />
      
      <AIAssistantModal 
        open={showAIModal} 
        onOpenChange={setShowAIModal}
      />
    </div>
  );
};

export default MyAisle;
