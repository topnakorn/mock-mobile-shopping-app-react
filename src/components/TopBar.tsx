import { useState } from "react";
import { MessageCircle, ShoppingCart, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartSheet } from "@/components/CartSheet";

interface TopBarProps {
  cartCount?: number;
}

export const TopBar = ({ cartCount = 0 }: TopBarProps) => {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <div className="bg-card px-4 py-3 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-2">
          <Button variant="secondary" className="rounded-full h-10 gap-1">
            Pick up <ChevronDown className="w-4 h-4" />
          </Button>
          <Button variant="ghost" className="rounded-full h-10 gap-1">
            Delivery <ChevronDown className="w-4 h-4" />
          </Button>
          <Button variant="ghost" className="rounded-full h-10 gap-1">
            In-store <ChevronDown className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full">
            <MessageCircle className="w-5 h-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full relative"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 1 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Button>
        </div>
      </div>
      
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
};
