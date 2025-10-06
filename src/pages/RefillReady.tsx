import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { TimeLocation } from "@/components/TimeLocation";
import { CategoryTab } from "@/components/CategoryTab";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { cartStore } from "@/lib/cartStore";

const RefillReady = () => {
  const [activeCategory, setActiveCategory] = useState("Refill Ready");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const unsubscribe = cartStore.subscribe(() => {
      setCartCount(cartStore.getCartCount());
    });
    return unsubscribe;
  }, []);

  const categories = [
    "Repeat Buys",
    "Refill Ready",
    "Holiday Lunches",
    "Dinner Specials",
  ];

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      <TopBar cartCount={cartCount} />
      <TimeLocation />

      {/* Category Tabs */}
      <div className="px-4 py-4 overflow-x-auto">
        <div className="flex gap-2">
          {categories.map((category) => (
            <CategoryTab
              key={category}
              label={category}
              isActive={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 space-y-6">
        <SectionHeader title="Items ready for refill" />

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <ProductCard quantity={1} />
          <ProductCard quantity={3} />
        </div>

        <SectionHeader title="Refills on special this week" />

        <div className="grid grid-cols-2 gap-3">
          <ProductCard quantity={1} />
          <ProductCard quantity={1} />
        </div>

        {/* Add Items Button */}
        <Button className="w-full bg-primary text-primary-foreground py-6 rounded-2xl text-base font-medium">
          Add 4 Items
        </Button>
      </div>

      <BottomNav />
    </div>
  );
};

export default RefillReady;
