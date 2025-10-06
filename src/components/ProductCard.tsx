import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

interface ProductCardProps {
  name?: string;
  price?: string;
  image?: string;
  quantity?: number;
  onQuantityChange?: (newQuantity: number) => void;
}

export const ProductCard = ({
  name,
  price,
  image,
  quantity: initialQuantity = 1,
  onQuantityChange,
}: ProductCardProps) => {
  const [quantity, setQuantity] = useState(initialQuantity);

  const handleIncrement = () => {
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    onQuantityChange?.(newQuantity);
  };

  const handleDecrement = () => {
    if (quantity > 0) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      onQuantityChange?.(newQuantity);
    }
  };

  return (
    <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
      <div className="aspect-square bg-muted rounded-xl mb-3" />
      {name && (
        <div className="h-10 bg-muted rounded-lg mb-2 w-full" />
      )}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1">
          <span className="text-sm font-medium">$</span>
          <div className="h-6 w-16 bg-muted rounded-lg" />
        </div>
      </div>
      <div className="flex items-center justify-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDecrement}
          className="h-8 w-8 rounded-full"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleIncrement}
          className="h-8 w-8 rounded-full"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
