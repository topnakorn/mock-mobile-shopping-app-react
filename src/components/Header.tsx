import { ShoppingCart, Sparkles } from "lucide-react";

interface HeaderProps {
  showCart?: boolean;
}

export const Header = ({ showCart = true }: HeaderProps) => {
  return (
    <header className="bg-primary text-primary-foreground px-4 py-4 flex items-center justify-between">
      <div className="flex-1" />
      <div className="text-center">
        <h1 className="text-xl font-bold flex items-center justify-center gap-1">
          My Aisle <Sparkles className="w-5 h-5" />
        </h1>
        <p className="text-xs opacity-90">Curated for you. Powered by AI</p>
      </div>
      <div className="flex-1 flex justify-end">
        {showCart && (
          <button className="p-2">
            <ShoppingCart className="w-6 h-6" />
          </button>
        )}
      </div>
    </header>
  );
};
