import { useState } from "react";
import { Search, X } from "lucide-react";
import { Dialog, DialogContent } from "./ui/dialog";
import { Input } from "./ui/input";
import { ProductCard } from "./ProductCard";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const mockProducts = [
  { id: 1, name: "Organic Bananas 1kg", price: "$4.99", category: "Fresh Fruit" },
  { id: 2, name: "Full Cream Milk 2L", price: "$3.80", category: "Dairy" },
  { id: 3, name: "Whole Wheat Bread", price: "$3.50", category: "Bakery" },
  { id: 4, name: "Free Range Eggs 12pk", price: "$6.50", category: "Dairy" },
  { id: 5, name: "Greek Yogurt 500g", price: "$5.99", category: "Dairy" },
  { id: 6, name: "Chicken Breast 500g", price: "$8.99", category: "Meat" },
  { id: 7, name: "Fresh Tomatoes 500g", price: "$4.50", category: "Vegetables" },
  { id: 8, name: "Pasta Penne 500g", price: "$2.50", category: "Pantry" },
  { id: 9, name: "Extra Virgin Olive Oil 500ml", price: "$12.99", category: "Pantry" },
  { id: 10, name: "Cheddar Cheese 250g", price: "$7.50", category: "Dairy" },
];

export const SearchDialog = ({ open, onOpenChange }: SearchDialogProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === "") {
      setFilteredProducts(mockProducts);
    } else {
      const filtered = mockProducts.filter(
        (product) =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.category.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] p-0">
        {/* Search Header */}
        <div className="sticky top-0 bg-card border-b border-border p-4 z-10">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="flex-1 border-0 focus-visible:ring-0"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => handleSearch("")}
                className="p-1 hover:bg-muted rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="overflow-y-auto p-4 space-y-4 max-h-[60vh]">
          {filteredProducts.length > 0 ? (
            <>
              <p className="text-sm text-muted-foreground">
                {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
              </p>
              <div className="space-y-3">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 p-3 bg-muted rounded-xl hover:bg-muted/80 cursor-pointer transition-colors"
                  >
                    <div className="w-16 h-16 bg-background rounded-lg flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{product.name}</h3>
                      <p className="text-xs text-muted-foreground">{product.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{product.price}</p>
                      <button className="text-xs text-primary hover:underline">
                        Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No products found</p>
              <p className="text-sm text-muted-foreground mt-1">
                Try searching for something else
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
