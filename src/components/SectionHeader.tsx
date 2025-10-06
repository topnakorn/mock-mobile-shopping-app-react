import { Sparkles } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  showIcon?: boolean;
}

export const SectionHeader = ({ title, showIcon = true }: SectionHeaderProps) => {
  return (
    <div className="flex items-start gap-2 mb-4">
      {showIcon && <Sparkles className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />}
      <h2 className="text-sm text-foreground leading-relaxed">{title}</h2>
    </div>
  );
};
