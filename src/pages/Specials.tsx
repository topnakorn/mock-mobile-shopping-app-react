import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { TimeLocation } from "@/components/TimeLocation";
import { SpecialProductCard } from "@/components/SpecialProductCard";
import { Button } from "@/components/ui/button";
import { specialsProducts, categoryBadges, Product } from "@/config/products";
import { cartStore } from "@/lib/cartStore";
import { toast } from "sonner";

const Specials = () => {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const unsubscribe = cartStore.subscribe(() => {
      setCartCount(cartStore.getCartCount());
    });
    return unsubscribe;
  }, []);

  const handleAddToCart = (product: Product) => {
    cartStore.addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  const handleSaveToList = (product: Product) => {
    cartStore.addToList(product);
    toast.success(`${product.name} saved to list`);
  };

  const helpingValueProducts = specialsProducts.filter(p => 
    ["Fruit & Veg", "Dairy & Fridge", "Meat", "Beauty", "Freezer", "Party"].includes(p.category)
  );
  
  const springPicksProducts = specialsProducts.filter(p => p.category === "Spring Picks");
  const topSpecialsProducts = specialsProducts.filter(p => p.category === "Top Specials");

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      <TopBar cartCount={cartCount} />
      <TimeLocation />

      {/* Page Title */}
      <div className="px-4 py-6">
        <h1 className="text-3xl font-bold">All Specials and Offers</h1>
      </div>

      {/* Category Badges */}
      <div className="px-4 pb-6">
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categoryBadges.map((badge) => (
            <button
              key={badge.id}
              className="flex-shrink-0 flex flex-col items-center gap-1 min-w-[70px]"
            >
              <div className="w-16 h-16 rounded-full bg-brand-accent flex items-center justify-center text-2xl">
                {badge.icon}
              </div>
              <span className="text-xs text-center leading-tight">{badge.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Hero Banner */}
      <div className="px-4 pb-8">
        <div className="bg-brand-secondary rounded-3xl overflow-hidden min-h-[280px] relative">
          <div className="p-6 max-w-md">
            <h2 className="text-3xl font-bold mb-2">
              Score $10 off on your<br />Direct to boot shop
            </h2>
            <div className="inline-block border-2 border-dashed border-black px-3 py-1 mb-4">
              <span className="text-sm font-medium">Use code <strong>BAG10</strong> 📋</span>
            </div>
            <p className="text-xs mb-4">
              Min. spend $180 or more. *Offer redeemable twice.<br />
              T&Cs apply ↗
            </p>
            <Button className="bg-white text-black hover:bg-white/90 rounded-full px-6">
              Shop now
            </Button>
          </div>
        </div>
      </div>

      {/* Helping you find great value */}
      <div className="px-4 pb-8">
        <h2 className="text-2xl font-bold mb-4">Helping you find great value</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {helpingValueProducts.map((product) => (
            <div key={product.id} className="space-y-3">
              <div className="bg-yellow-400 rounded-2xl p-4 text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-white flex items-center justify-center mb-2">
                  <span className="text-sm font-bold">{product.badge}</span>
                </div>
                <p className="text-xs font-medium">{product.category}</p>
              </div>
              <div className="aspect-square bg-card rounded-xl border border-border" />
              <p className="text-sm font-medium">{product.description}</p>
              <Button className="w-full bg-[hsl(142,71%,45%)] hover:bg-[hsl(142,71%,40%)] text-white rounded-full">
                Shop now
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Spring picks section */}
      <div className="px-4 pb-8">
        <h2 className="text-2xl font-bold mb-4">Spring picks from Woolworths and Everyday Market</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {springPicksProducts.map((product) => (
            <SpecialProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onSaveToList={handleSaveToList}
            />
          ))}
        </div>
      </div>

      {/* Olive AI Assistant Banner */}
      <div className="px-4 pb-8">
        <div className="bg-brand-secondary rounded-3xl p-6 text-white relative overflow-hidden min-h-[200px]">
          <div className="max-w-md">
            <h2 className="text-2xl font-bold mb-2">Ask Olive to find your specials and offers</h2>
            <p className="text-sm mb-4">
              Just tell Olive what you're looking for and instantly get your valued specials and offers - anything, anywhere.
            </p>
            <Button className="bg-white text-brand-primary hover:bg-white/90 rounded-full px-6">
              Try it now
            </Button>
          </div>
        </div>
      </div>

      {/* Top specials of the week */}
      <div className="px-4 pb-8">
        <h2 className="text-2xl font-bold mb-4">Top specials of the week</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {topSpecialsProducts.map((product) => (
            <SpecialProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onSaveToList={handleSaveToList}
            />
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Specials;
