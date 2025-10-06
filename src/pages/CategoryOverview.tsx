import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { TimeLocation } from "@/components/TimeLocation";
import { CategoryTab } from "@/components/CategoryTab";
import { ProductCard } from "@/components/ProductCard";
import { cartStore } from "@/lib/cartStore";

const CategoryOverview = () => {
  const [activeCategory] = useState("Repeat Buys");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const unsubscribe = cartStore.subscribe(() => {
      setCartCount(cartStore.getCartCount());
    });
    return unsubscribe;
  }, []);

  const categories = [
    { name: "Repeat Buys", count: 4 },
    { name: "Refill Ready", count: 2 },
    { name: "Holiday Lunches", count: 7 },
    { name: "Weekday Dinners", count: 7 },
    { name: "Thivy's Birthday Dinner", count: 3 },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      <TopBar cartCount={cartCount} />
      <TimeLocation />

      {/* Category Tabs */}
      <div className="px-4 py-4 overflow-x-auto">
        <div className="flex gap-2">
          <CategoryTab label="Repeat Buys" isActive />
          <CategoryTab label="Refill Ready" />
          <CategoryTab label="Holiday Lunches" />
        </div>
      </div>

      {/* Content with Category Header */}
      <div className="bg-muted px-4 py-3 flex items-center justify-between mb-4">
        <h2 className="font-medium">{activeCategory}</h2>
        <span className="w-10 h-10 rounded-full bg-card flex items-center justify-center font-bold">
          4
        </span>
      </div>

      {/* Product Grid */}
      <div className="px-4">
        <div className="grid grid-cols-2 gap-3 mb-4">
          <ProductCard quantity={1} />
          <ProductCard quantity={3} />
          <ProductCard quantity={1} />
          <ProductCard quantity={3} />
        </div>
      </div>

      {/* Category List */}
      <div className="px-4 space-y-px">
        {categories.slice(1).map((category) => (
          <div
            key={category.name}
            className="bg-muted px-4 py-4 flex items-center justify-between cursor-pointer hover:bg-muted/80"
          >
            <h3 className="font-medium">{category.name}</h3>
            <span className="text-xl font-bold">{category.count}</span>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
};

export default CategoryOverview;
