import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { TimeLocation } from "@/components/TimeLocation";
import { CategoryTab } from "@/components/CategoryTab";
import { SectionHeader } from "@/components/SectionHeader";
import { BundleCard } from "@/components/BundleCard";
import { cartStore } from "@/lib/cartStore";

const HolidayLunches = () => {
  const [activeCategory, setActiveCategory] = useState("Holiday Lunches");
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
        <SectionHeader title="It's school holidays, here's some lunch ideas that are gluten free and easy enough for the kids to make themselves!" />

        {/* Bundle Cards */}
        <div className="space-y-4">
          <BundleCard
            title="Chicken & Cheese Corn Tortilla Toasties"
            price="12.50"
          />
          <BundleCard />
          <BundleCard />
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default HolidayLunches;
