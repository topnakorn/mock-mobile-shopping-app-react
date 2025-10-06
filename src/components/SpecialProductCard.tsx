import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Product } from "@/config/products";

interface SpecialProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onSaveToList: (product: Product) => void;
}

export const SpecialProductCard = ({
  product,
  onAddToCart,
  onSaveToList,
}: SpecialProductCardProps) => {
  return (
    <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
      {/* Badge */}
      {product.badge && (
        <div className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 text-center">
          {product.badge}
        </div>
      )}

      {/* Product Image */}
      <div className="aspect-square bg-muted flex items-center justify-center p-4">
        <div className="w-full h-full bg-muted-foreground/10 rounded-lg" />
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-3">
        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Product Name */}
        <h3 className="text-sm font-medium line-clamp-2 min-h-[40px]">
          {product.name}
        </h3>

        {/* Sold By/Cba info placeholder */}
        <p className="text-xs text-muted-foreground">Sold By Cba</p>

        {/* Action Buttons */}
        <div className="space-y-2">
          <Button
            onClick={() => onAddToCart(product)}
            className="w-full bg-[hsl(142,71%,45%)] hover:bg-[hsl(142,71%,40%)] text-white rounded-full font-medium"
          >
            Add to cart
          </Button>
          <Button
            onClick={() => onSaveToList(product)}
            variant="outline"
            className="w-full rounded-full"
          >
            Save to list
          </Button>
        </div>
      </div>
    </div>
  );
};
