import { useState, useEffect } from "react";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cartStore, CartItem } from "@/lib/cartStore";
import { useNavigate } from "react-router-dom";

interface CartSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CartSheet = ({ open, onOpenChange }: CartSheetProps) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = cartStore.subscribe(() => {
      setCartItems(cartStore.getCart());
    });
    setCartItems(cartStore.getCart());
    return unsubscribe;
  }, []);

  const handleIncrement = (productId: string, currentQuantity: number) => {
    cartStore.updateQuantity(productId, currentQuantity + 1);
  };

  const handleDecrement = (productId: string, currentQuantity: number) => {
    cartStore.updateQuantity(productId, currentQuantity - 1);
  };

  const handleRemove = (productId: string) => {
    cartStore.removeFromCart(productId);
  };

  const handleRemoveAll = () => {
    cartStore.clearCart();
  };

  const handleSaveToList = () => {
    cartStore.saveCartToList();
    onOpenChange(false);
    navigate("/lists");
  };

  const handleCheckout = () => {
    onOpenChange(false);
    navigate("/checkout");
  };

  const subtotal = cartStore.getCartTotal();
  const cartCount = cartItems.length;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-lg flex flex-col p-0">
        <SheetHeader className="px-6 py-4 border-b">
          <SheetTitle className="text-2xl font-bold">
            Cart <span className="text-muted-foreground">{cartCount} items</span>
          </SheetTitle>
        </SheetHeader>

        {cartItems.length === 0 ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center">
              <p className="text-xl text-muted-foreground mb-2">Your cart is empty</p>
              <p className="text-sm text-muted-foreground">Add items from Specials to get started</p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-4 py-4 border-b last:border-b-0"
                >
                  <div className="w-20 h-20 bg-muted rounded-lg flex-shrink-0" />
                  
                  <div className="flex-1 min-w-0">
                    {item.badge && (
                      <div className="inline-block bg-yellow-400 text-black text-xs font-bold px-2 py-0.5 rounded mb-1">
                        {item.badge}
                      </div>
                    )}
                    <h3 className="font-medium text-sm mb-2 line-clamp-2">{item.name}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDecrement(item.id, item.quantity)}
                        className="h-8 w-8 rounded-full bg-[hsl(142,71%,45%)] hover:bg-[hsl(142,71%,40%)] text-white border-0"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleIncrement(item.id, item.quantity)}
                        className="h-8 w-8 rounded-full bg-[hsl(142,71%,45%)] hover:bg-[hsl(142,71%,40%)] text-white border-0"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                      {item.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          Was ${(item.originalPrice * item.quantity).toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemove(item.id)}
                    className="rounded-full flex-shrink-0"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="border-t bg-card">
              <div className="px-6 py-4 space-y-3">
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1 rounded-full"
                    onClick={handleSaveToList}
                  >
                    Save as a list
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 rounded-full"
                    onClick={handleRemoveAll}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remove all
                  </Button>
                </div>

                <div className="pt-3 border-t">
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-lg font-bold">Subtotal</span>
                    <span className="text-2xl font-bold">${subtotal.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">Excluding service fees</p>
                  
                  <Button
                    className="w-full rounded-full bg-[hsl(142,71%,45%)] hover:bg-[hsl(142,71%,40%)] text-white font-medium py-6 text-lg"
                    onClick={handleCheckout}
                  >
                    Checkout
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};
