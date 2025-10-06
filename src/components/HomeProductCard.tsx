import { useState } from "react";
import { HomeProduct } from "@/config/homeProducts";
import { Button } from "@/components/ui/button";
import { cartStore } from "@/lib/cartStore";
import { toast } from "@/hooks/use-toast";

interface HomeProductCardProps {
  product: HomeProduct;
}

export const HomeProductCard = ({ product }: HomeProductCardProps) => {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    
    // Convert HomeProduct to Product format for cart
    const cartProduct = {
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      badge: product.badge,
      category: product.category,
      description: product.description
    };
    
    cartStore.addToCart(cartProduct);
    toast({ description: `${product.name} added to cart` });
    
    setTimeout(() => setIsAdding(false), 500);
  };

  const handleSaveToList = () => {
    const cartProduct = {
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      badge: product.badge,
      category: product.category,
      description: product.description
    };
    
    cartStore.addToList(cartProduct);
    toast({ description: `${product.name} saved to list` });
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 w-40 flex-shrink-0 shadow-sm hover:shadow-md transition-shadow">
      {/* Product Image */}
      <div className="relative mb-3">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-24 object-cover rounded-md bg-gray-100"
        />
        {product.badge && (
          <div className={`absolute top-2 left-2 px-2 py-1 text-xs font-bold rounded text-white ${
            product.badge.includes('SAVE') || product.badge.includes('½') || product.badge.includes('HALF') 
              ? 'bg-red-600' 
              : product.badge === 'WOOLWORTHS'
              ? 'bg-brand-primary'
              : product.badge === 'TIP TOP'
              ? 'bg-brand-accent text-black'
              : 'bg-gray-600'
          }`}>
            {product.badge}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="mb-3">
        <h3 className="text-sm font-medium mb-2 h-10 leading-tight overflow-hidden" style={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical'
        }}>
          {product.name}
        </h3>
        
        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold text-gray-900">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-500 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        
        {/* Fixed height container for savings text */}
        <div className="h-4 mt-1">
          {product.isSpecial && product.originalPrice && (
            <div className="text-xs text-red-600 font-medium">
              Save ${(product.originalPrice - product.price).toFixed(2)}
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <Button
          onClick={handleAddToCart}
          disabled={isAdding}
          className="w-full bg-brand-primary hover:bg-brand-secondary text-white rounded-md h-9 text-sm font-medium"
        >
          {isAdding ? "Adding..." : "Add to cart"}
        </Button>
        
        <Button
          onClick={handleSaveToList}
          variant="outline"
          className="w-full border-brand-primary text-brand-primary hover:bg-green-50 rounded-md h-9 text-sm"
        >
          Save to list
        </Button>
      </div>
    </div>
  );
};