import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, Plus, Minus, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { cartStore, ShoppingList } from "@/lib/cartStore";
import { Product } from "@/config/products";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const ListDetail = () => {
  const { listId } = useParams<{ listId: string }>();
  const navigate = useNavigate();
  const [list, setList] = useState<ShoppingList | null>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const unsubscribe = cartStore.subscribe(() => {
      setCartCount(cartStore.getCartCount());
      if (listId) {
        const updatedList = cartStore.getList(listId);
        setList(updatedList || null);
      }
    });

    setCartCount(cartStore.getCartCount());
    if (listId) {
      const currentList = cartStore.getList(listId);
      setList(currentList || null);
      
      // Initialize quantities
      if (currentList) {
        const initialQuantities: Record<string, number> = {};
        currentList.items.forEach(item => {
          initialQuantities[item.id] = 1;
        });
        setQuantities(initialQuantities);
      }
    }

    return unsubscribe;
  }, [listId]);

  if (!list) {
    return (
      <div className="min-h-screen bg-neutral-50 pb-20">
        <TopBar cartCount={cartCount} />
        <div className="p-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/lists")}
            className="mb-4"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Lists
          </Button>
          <p className="text-center text-muted-foreground">List not found</p>
        </div>
        <BottomNav />
      </div>
    );
  }

  // Group items by category (using first word of product name as category)
  const groupedItems = list.items.reduce((acc, item) => {
    const category = item.category || "Other";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {} as Record<string, Product[]>);

  const handleQuantityChange = (productId: string, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta)
    }));
  };

  const handleAddToCart = (product: Product, productId: string) => {
    const quantity = quantities[productId] || 1;
    for (let i = 0; i < quantity; i++) {
      cartStore.addToCart(product);
    }
  };

  const totalItems = list.items.reduce((sum, item) => sum + (quantities[item.id] || 1), 0);

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      <TopBar cartCount={cartCount} />
      <div className="border-b bg-card">
        <div className="px-4 py-3 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate("/lists")}
            className="text-[hsl(142,71%,45%)]"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Lists
          </Button>
        </div>
        
        <div className="px-4 pb-4">
          <h1 className="text-2xl font-bold mb-1">
            {list.name} ({list.items.length} Products)
          </h1>
          <Button
            className="w-full mt-4 rounded-full bg-[hsl(142,71%,45%)] hover:bg-[hsl(142,71%,40%)] text-white font-medium"
            onClick={() => {
              list.items.forEach(item => {
                const quantity = quantities[item.id] || 1;
                for (let i = 0; i < quantity; i++) {
                  cartStore.addToCart(item);
                }
              });
            }}
          >
            Add all to cart ({totalItems})
          </Button>
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="flex items-center gap-2 mb-4 text-sm">
          <span>Sort by:</span>
          <Button variant="ghost" size="sm" className="h-8">
            Aisle
          </Button>
          <span>Specials only:</span>
          <div className="w-10 h-5 bg-muted rounded-full" />
          <span>Categories:</span>
          <div className="w-5 h-5 bg-[hsl(142,71%,45%)] rounded flex items-center justify-center text-white">
            ✓
          </div>
        </div>

        <div className="space-y-2">
          {Object.entries(groupedItems).map(([category, items]) => (
            <Collapsible key={category} defaultOpen>
              <CollapsibleTrigger className="w-full">
                <div className="flex items-center justify-between py-3 border-b">
                  <h2 className="text-lg font-bold">{category}</h2>
                  <ChevronLeft className="w-5 h-5 rotate-[-90deg]" />
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="space-y-3 py-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 pb-3 border-b">
                      <div className="w-16 h-16 bg-muted rounded-lg flex-shrink-0" />
                      
                      <div className="flex-1 min-w-0">
                        {item.badge && (
                          <div className="inline-block bg-yellow-400 text-black text-xs font-bold px-2 py-0.5 rounded mb-1">
                            OUT OF STOCK
                          </div>
                        )}
                        <h3 className="text-sm font-medium mb-1 line-clamp-2">{item.name}</h3>
                        <div className="flex items-center gap-3">
                          <span className="text-lg font-bold">${item.price.toFixed(2)}</span>
                          {item.originalPrice && (
                            <span className="text-xs text-muted-foreground line-through">
                              ${item.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleQuantityChange(item.id, -1)}
                            className="h-8 w-8 rounded-full bg-[hsl(142,71%,45%)] hover:bg-[hsl(142,71%,40%)] text-white border-0"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-6 text-center font-medium">
                            {quantities[item.id] || 1}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleQuantityChange(item.id, 1)}
                            className="h-8 w-8 rounded-full bg-[hsl(142,71%,45%)] hover:bg-[hsl(142,71%,40%)] text-white border-0"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => handleAddToCart(item, item.id)}
                          className="rounded-full bg-[hsl(142,71%,45%)] hover:bg-[hsl(142,71%,40%)] text-white px-4"
                        >
                          Add to cart
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default ListDetail;
