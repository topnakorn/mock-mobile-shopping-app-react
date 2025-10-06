import { Button } from "./ui/button";

interface BundleCardProps {
  title?: string;
  price?: string;
  items?: number;
}

export const BundleCard = ({ title, price, items = 6 }: BundleCardProps) => {
  return (
    <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="aspect-[4/3] bg-muted rounded-xl col-span-2" />
        {[...Array(items)].map((_, i) => (
          <div key={i} className="aspect-square bg-muted rounded-xl" />
        ))}
      </div>
      {title && (
        <div>
          <h3 className="font-medium text-sm mb-2">{title}</h3>
          {price && (
            <div className="flex items-center gap-1 mb-3">
              <span className="text-sm">$</span>
              <div className="h-5 w-16 bg-muted rounded" />
            </div>
          )}
        </div>
      )}
      <Button className="w-full bg-primary text-primary-foreground rounded-xl">
        Add Bundle
      </Button>
    </div>
  );
};
