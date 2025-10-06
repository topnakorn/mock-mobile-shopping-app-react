import { Home, List, Apple, DollarSign, MoreHorizontal, Sparkles } from "lucide-react";
import { NavLink } from "react-router-dom";

export const BottomNav = () => {
  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: List, label: "Lists", path: "/lists" },
    { icon: Apple, label: "Products", path: "/products" },
    { icon: DollarSign, label: "Specials", path: "/specials" },
    { icon: Sparkles, label: "My Aisle", path: "/my-aisle" },
    { icon: MoreHorizontal, label: "More", path: "/more" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-2 py-2 flex justify-around items-center shadow-lg">
      {navItems.map((item) => {
        // Special styling for My Aisle button
        if (item.path === "/my-aisle") {
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all duration-300 relative group ${
                  isActive
                    ? "font-medium"
                    : "hover:scale-105"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center relative overflow-hidden transition-all duration-300 transform group-hover:scale-110 group-active:scale-95 ${
                    isActive 
                      ? "bg-gradient-to-br from-blue-600 via-brand-secondary to-cyan-500 shadow-lg" 
                      : "bg-gradient-to-br from-blue-500/80 via-brand-secondary/80 to-cyan-400/80 group-hover:from-blue-600/90 group-hover:via-brand-secondary/90 group-hover:to-cyan-500/90 group-hover:shadow-md"
                  }`}>
                    {/* Static AI pattern for active state (no blinking) */}
                    {isActive && (
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-1 left-1 w-0.5 h-0.5 bg-white rounded-full"></div>
                        <div className="absolute bottom-1 right-1 w-0.5 h-0.5 bg-white rounded-full"></div>
                        <div className="absolute top-1 right-1 w-0.5 h-0.5 bg-white rounded-full"></div>
                      </div>
                    )}
                    {/* Hover sparkle effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300">
                      <div className="absolute top-0.5 left-2 w-0.5 h-0.5 bg-yellow-300 rounded-full animate-ping"></div>
                      <div className="absolute bottom-0.5 right-2 w-0.5 h-0.5 bg-yellow-300 rounded-full animate-ping" style={{animationDelay: '0.3s'}}></div>
                    </div>
                    <Sparkles className={`w-4 h-4 text-yellow-400 fill-yellow-400 relative z-10 transition-all duration-300 ${
                      isActive 
                        ? "animate-pulse" 
                        : "group-hover:text-yellow-300 group-hover:fill-yellow-300 group-hover:rotate-12 group-active:rotate-45"
                    }`} style={isActive ? {animationDuration: '2s'} : undefined} />
                    {/* Click ripple effect */}
                    <div className="absolute inset-0 rounded-full bg-white/20 scale-0 group-active:scale-100 group-active:opacity-75 transition-all duration-150 ease-out"></div>
                  </div>
                  <span className={`text-xs transition-all duration-300 ${
                    isActive 
                      ? "text-brand-primary font-medium" 
                      : "text-muted-foreground group-hover:text-brand-primary/80"
                  }`}>
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        }
        
        // Regular styling for other buttons
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                isActive
                  ? "text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="text-xs">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};
