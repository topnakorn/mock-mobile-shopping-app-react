import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { TimeLocation } from "@/components/TimeLocation";
import { CategoryTab } from "@/components/CategoryTab";
import { SectionHeader } from "@/components/SectionHeader";
import { BundleCard } from "@/components/BundleCard";
import { AIAssistantModal } from "@/components/AIAssistantModal";
import { Button } from "@/components/ui/button";
import { cartStore } from "@/lib/cartStore";

const DinnerSpecials = () => {
  const [activeCategory, setActiveCategory] = useState("Dinner Specials");
  const [showAIModal, setShowAIModal] = useState(false);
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
        <SectionHeader title="Here's some items you've bought before that are on special" />

        {/* Product with Bundle Suggestion */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
          <div className="flex gap-3 mb-3">
            <div className="w-24 h-24 bg-muted rounded-xl flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-medium mb-1">Beef & Pork Mince 500g</h3>
              <div className="flex items-center gap-1">
                <span className="text-sm">$</span>
                <div className="h-5 w-16 bg-muted rounded" />
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-3">You often buy this with....</p>
          <div className="flex gap-2 mb-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-16 h-16 rounded-full bg-muted" />
            ))}
          </div>
          <Button className="w-full bg-primary text-primary-foreground rounded-xl">
            Add Bundle
          </Button>
        </div>

        {/* Recipe Suggestion */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
          <div className="flex gap-3 mb-3">
            <div className="w-24 h-24 bg-muted rounded-xl flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-medium mb-1">Chicken Breasts 500g</h3>
              <div className="flex items-center gap-1">
                <span className="text-sm">$</span>
                <div className="h-5 w-16 bg-muted rounded" />
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-3">Here's a recipe idea to try!</p>
          <BundleCard />
        </div>

        <Button
          onClick={() => setShowAIModal(true)}
          variant="outline"
          className="w-full rounded-xl"
        >
          Ask AI Assistant
        </Button>
      </div>

      <AIAssistantModal open={showAIModal} onOpenChange={setShowAIModal} />
      <BottomNav />
    </div>
  );
};

export default DinnerSpecials;
