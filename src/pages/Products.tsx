import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { TimeLocation } from "@/components/TimeLocation";
import { cartStore } from "@/lib/cartStore";

const Products = () => {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const unsubscribe = cartStore.subscribe(() => {
      setCartCount(cartStore.getCartCount());
    });
    return unsubscribe;
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      <TopBar cartCount={cartCount} />
      <TimeLocation />
      
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold">Products</h1>
          <p className="text-xl text-muted-foreground">Browse all products</p>
        </div>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default Products;
