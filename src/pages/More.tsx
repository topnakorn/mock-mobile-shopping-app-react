import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { TimeLocation } from "@/components/TimeLocation";
import { cartStore } from "@/lib/cartStore";
import { Button } from "@/components/ui/button";
import { ChevronRight, Sparkles } from "lucide-react";

const More = () => {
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
      
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6">More</h1>
        
        <div className="space-y-4">
          <Link to="/my-aisle">
            <Button variant="outline" className="w-full justify-between h-14 px-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <div className="font-medium">Shop My Aisle</div>
                  <div className="text-sm text-muted-foreground">Curated for you. Powered by AI</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Button>
          </Link>
          
          <div className="text-center mt-12">
            <p className="text-xl text-muted-foreground">Additional options and settings</p>
          </div>
        </div>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default More;
