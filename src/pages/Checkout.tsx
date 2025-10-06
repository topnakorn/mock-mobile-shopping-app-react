import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { cartStore } from "@/lib/cartStore";

const Checkout = () => {
  const navigate = useNavigate();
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
      <div className="border-b bg-card px-4 py-3">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-2"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <h1 className="text-2xl font-bold">Checkout</h1>
      </div>

      <div className="px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">🛒</span>
          </div>
          <h2 className="text-2xl font-bold mb-4">Checkout Page</h2>
          <p className="text-muted-foreground mb-6">
            This is a placeholder for the checkout process. In a real application, this would include:
          </p>
          <ul className="text-left max-w-md mx-auto space-y-2 text-muted-foreground mb-8">
            <li>• Delivery address selection</li>
            <li>• Payment method selection</li>
            <li>• Order summary and review</li>
            <li>• Apply discount codes</li>
            <li>• Delivery time slot selection</li>
            <li>• Final order confirmation</li>
          </ul>
          <Button
            onClick={() => navigate("/")}
            className="rounded-full bg-[hsl(142,71%,45%)] hover:bg-[hsl(142,71%,40%)] text-white px-8"
          >
            Continue Shopping
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Checkout;
