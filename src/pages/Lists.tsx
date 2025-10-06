import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBasket, Package, Clock, Plus, X, ChevronRight } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { TimeLocation } from "@/components/TimeLocation";
import { Button } from "@/components/ui/button";
import { CreateListDialog } from "@/components/CreateListDialog";
import { cartStore, ShoppingList } from "@/lib/cartStore";

const Lists = () => {
  const [cartCount, setCartCount] = useState(0);
  const [lists, setLists] = useState<ShoppingList[]>([]);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = cartStore.subscribe(() => {
      setCartCount(cartStore.getCartCount());
      setLists(cartStore.getLists());
    });
    setCartCount(cartStore.getCartCount());
    setLists(cartStore.getLists());
    return unsubscribe;
  }, []);

  const handleDeleteList = (listId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    cartStore.deleteList(listId);
  };

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      <TopBar cartCount={cartCount} />
      <TimeLocation />
      
      <div className="px-4 py-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome to Lists</h1>
          <p className="text-muted-foreground">
            Shop your regular purchases, create new lists and see if your favourite products are on special.
          </p>
        </div>

        {/* Quick Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-card rounded-2xl p-6 border border-border">
            <ShoppingBasket className="w-10 h-10 mb-4 text-primary" />
            <h3 className="text-xl font-bold mb-2">Buy again</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Based on your past shops, we've picked the items we think you need now.
            </p>
            <Button variant="link" className="p-0 h-auto text-brand-primary">
              Browse <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <div className="bg-card rounded-2xl p-6 border border-border">
            <Package className="w-10 h-10 mb-4 text-primary" />
            <h3 className="text-xl font-bold mb-2">All products</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Browse everything you've bought within the last year and re-shop with ease.
            </p>
            <Button variant="link" className="p-0 h-auto text-brand-primary">
              View all <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <div className="bg-card rounded-2xl p-6 border border-border">
            <Clock className="w-10 h-10 mb-4 text-primary" />
            <h3 className="text-xl font-bold mb-2">Past shops</h3>
            <p className="text-sm text-muted-foreground mb-4">
              View online and in-store shops I have completed here
            </p>
            <Button variant="link" className="p-0 h-auto text-brand-primary">
              View shops <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* My Lists Section */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">My Lists ({lists.length})</h2>
          <Button
            onClick={() => setShowCreateDialog(true)}
            className="rounded-full bg-brand-primary hover:bg-brand-secondary text-white font-medium"
          >
            Create new list
            <Plus className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {lists.length === 0 ? (
          <div className="flex min-h-[200px] items-center justify-center bg-card rounded-2xl border border-border">
            <div className="text-center p-6">
              <p className="text-lg text-muted-foreground mb-2">No lists created yet</p>
              <p className="text-sm text-muted-foreground">
                Create your first list to organize your shopping
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {lists.map((list) => (
              <div
                key={list.id}
                className="bg-card rounded-2xl p-4 border border-border flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package className="w-6 h-6" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg mb-1">{list.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    Last updated {Math.floor((Date.now() - list.updatedAt.getTime()) / (1000 * 60 * 60 * 24))} days ago
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    className="rounded-full"
                    onClick={() => navigate(`/lists/${list.id}`)}
                  >
                    View list
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    onClick={(e) => handleDeleteList(list.id, e)}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <CreateListDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
      />
      
      <BottomNav />
    </div>
  );
};

export default Lists;
