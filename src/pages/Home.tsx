import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ScanBarcode, Mic, ChevronRight, RotateCcw, Package, UtensilsCrossed, Calendar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { TimeLocation } from "@/components/TimeLocation";
import { SearchDialog } from "@/components/SearchDialog";
import { HomeProductCard } from "@/components/HomeProductCard";
import { cartStore } from "@/lib/cartStore";
import { homeSections } from "@/config/homeProducts";

const Home = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = cartStore.subscribe(() => {
      setCartCount(cartStore.getCartCount());
    });
    return unsubscribe;
  }, []);

  const quickActions = [
    { icon: "📖", label: "Weekly Catalogue" },
    { icon: "½", label: "Half Price Specials" },
    { icon: "❤️", label: "Watchlist" },
    { icon: "🛒", label: "Buy Again" },
  ];

  const handleShopMyAisleClick = () => {
    navigate("/my-aisle");
  };

  // My Aisle categories with icons
  const myAisleCategories = [
    { icon: RotateCcw, label: "Repeat Buys", id: "repeat-buys" },
    { icon: Package, label: "Refill Ready", id: "refill-ready" },
    { icon: UtensilsCrossed, label: "Holiday Lunches", id: "holiday-lunches" },
    { icon: Calendar, label: "Dinner Specials", id: "dinner-specials" },
    { icon: Sparkles, label: "More Ideas", id: "more" },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      <TopBar cartCount={cartCount} />
      <TimeLocation />

      {/* Search Bar */}
      <div className="px-4 py-4">
        <button
          onClick={() => setShowSearch(true)}
          className="w-full bg-card rounded-xl border border-border px-4 py-3 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
        >
          <Search className="w-5 h-5 text-muted-foreground" />
          <span className="flex-1 text-left text-sm text-muted-foreground">
            Search products
          </span>
          <ScanBarcode className="w-5 h-5 text-muted-foreground" />
          <Button size="icon" variant="ghost" className="rounded-full">
            <Mic className="w-5 h-5" />
          </Button>
        </button>
      </div>

      {/* Quick Actions */}
      <div className="px-4 pb-4">
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action, index) => (
            <button
              key={index}
              className="flex flex-col items-center gap-3 p-4 bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow h-24"
            >
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-xl">
                {action.icon}
              </div>
              <span className="text-xs text-center leading-tight font-medium">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Shop My Aisle */}
      <div className="mx-4 mb-4 relative">
        {/* Animated border light */}
        <div className="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent bg-[length:200%_100%] animate-[shimmer_3s_linear_infinite] opacity-60">
          <div className="w-full h-full bg-transparent rounded-2xl"></div>
        </div>
        
        <button 
          onClick={handleShopMyAisleClick}
          className="relative bg-gradient-to-br from-blue-600 via-brand-secondary to-cyan-500 text-white rounded-2xl p-6 w-full hover:opacity-90 transition-opacity duration-300 overflow-hidden group"
        >
          {/* Subtle AI pattern overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-2 left-4 w-2 h-2 bg-white rounded-full"></div>
            <div className="absolute top-8 right-8 w-1 h-1 bg-white rounded-full"></div>
            <div className="absolute bottom-4 left-8 w-1.5 h-1.5 bg-white rounded-full"></div>
            <div className="absolute bottom-8 right-4 w-1 h-1 bg-white rounded-full"></div>
          </div>
          
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-1 text-left relative z-10">
            Shop My Aisle <span className="text-yellow-400 group-hover:animate-pulse" style={{animationDuration: '2s'}}>✨</span>
          </h2>
          <p className="text-sm opacity-90 mb-4 text-left relative z-10">Curated for you. Powered by AI on Azure.</p>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2 relative z-10">
          {myAisleCategories.map((category, index) => (
            <div 
              key={category.id}
              className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex-shrink-0 flex items-center justify-center group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300 hover:bg-white/40 hover:scale-125 cursor-pointer relative"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <category.icon className="w-6 h-6 text-white group-hover:text-yellow-100 transition-colors duration-300" />
              {/* Tooltip on hover */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs py-1 px-2 rounded opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                {category.label}
              </div>
            </div>
          ))}
        </div>
      </button>
      </div>

      {/* Promotional Banners */}
      <div className="px-4 space-y-4 mb-8">
        <div className="bg-muted rounded-2xl p-6 relative overflow-hidden h-60">
          <div className="absolute top-4 left-4 w-14 h-14 rounded-full bg-card flex items-center justify-center shadow-sm">
            <span className="text-sm font-bold text-center leading-tight">$10<br/>OFF</span>
          </div>
          <div className="absolute bottom-6 left-6 max-w-[60%]">
            <h3 className="text-xl font-bold mb-2">Score $10 off your Direct to boot shop</h3>
            <div className="inline-block px-3 py-1.5 bg-card rounded-lg mb-2 shadow-sm">
              <span className="text-sm font-medium">Use code <strong>BAG10</strong></span>
            </div>
            <p className="text-xs text-muted-foreground">
              *Offer ends 14/10/2025. Redeemable twice. Min. spend $180. Excl. tobacco and T&Cs apply.
            </p>
          </div>
        </div>
      </div>

      {/* Product Sections */}
      {homeSections.map((section) => (
        <div key={section.id} className="mb-8">
          {/* Section Header */}
          <div className="px-4 mb-4 flex items-center justify-between">
            <h3 className="text-xl font-bold">{section.title}</h3>
            <Button variant="ghost" className="text-brand-primary hover:text-brand-secondary h-9 px-3">
              See all <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          {/* Horizontal Scrolling Products */}
          <div className="overflow-x-auto">
            <div className="flex gap-4 px-4 pb-4">
              {section.products.map((product) => (
                <HomeProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Bottom Promotional Sections */}
      <div className="px-4 mb-8">
        <h3 className="text-xl font-bold mb-4">Shop smarter, not harder.</h3>
        <p className="text-sm text-muted-foreground mb-6">
          More choice than any supermarket. Better value in your lifestyle range.
        </p>
        
        <div className="grid grid-cols-1 gap-4">
          {/* Special Offers */}
          <div className="bg-brand-secondary text-white rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <div className="bg-brand-accent text-black rounded-full w-14 h-14 flex items-center justify-center font-bold text-xs shadow-sm">
                Up to<br/>60%<br/>Off
              </div>
            </div>
            <h4 className="text-lg font-bold mb-2">Spring clean savings</h4>
            <p className="text-sm opacity-90">Great deals on home essentials</p>
            <div className="mt-4 w-16 h-12 bg-white/20 rounded-lg"></div>
          </div>

          {/* Tech Deals */}
          <div className="bg-blue-600 text-white rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <div className="bg-brand-accent text-black rounded-full w-14 h-14 flex items-center justify-center font-bold text-xs shadow-sm">
                Up to<br/>20%<br/>Off
              </div>
            </div>
            <h4 className="text-lg font-bold mb-2">Upgrade kitchen essentials</h4>
            <p className="text-sm opacity-90">Premium appliances and gadgets</p>
            <div className="mt-4 w-16 h-12 bg-white/20 rounded-lg"></div>
          </div>

          {/* Christmas Deals */}
          <div className="bg-red-600 text-white rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <div className="bg-brand-accent text-black rounded-full w-14 h-14 flex items-center justify-center font-bold text-xs shadow-sm">
                Up to<br/>30%<br/>Off
              </div>
            </div>
            <h4 className="text-lg font-bold mb-2">Get ready for Christmas</h4>
            <p className="text-sm opacity-90">Decorations, gifts and more</p>
            <div className="mt-4 w-16 h-12 bg-white/20 rounded-lg"></div>
          </div>
        </div>
      </div>

      {/* Dialogs */}
      <SearchDialog open={showSearch} onOpenChange={setShowSearch} />

      <BottomNav />
    </div>
  );
};

export default Home;
