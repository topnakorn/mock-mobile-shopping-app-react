import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { TimeLocation } from "@/components/TimeLocation";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { cartStore } from "@/lib/cartStore";

const SidebarView = () => {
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
    "Weekday Dinners",
    "Dinner Party",
  ];

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      <TopBar cartCount={cartCount} />
      <TimeLocation />

      <div className="flex">
        {/* Sidebar */}
        <div className="w-28 bg-muted border-r border-border flex-shrink-0">
          {categories.map((category, index) => (
            <div
              key={category}
              className={`px-3 py-4 text-xs text-center cursor-pointer border-b border-border ${
                index === 0 ? "bg-background font-medium" : ""
              }`}
            >
              {category}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 px-4 py-4">
          <SectionHeader title="Here's the items you buy every shop." />

          <div className="grid grid-cols-2 gap-3 mb-4">
            <ProductCard quantity={1} />
            <ProductCard quantity={3} />
            <ProductCard quantity={1} />
            <ProductCard quantity={1} />
            <ProductCard quantity={2} />
            <ProductCard quantity={1} />
          </div>

          <Button className="w-full bg-primary text-primary-foreground py-6 rounded-2xl text-base font-medium">
            Add 9 Items
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default SidebarView;
