interface CategoryTabProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

export const CategoryTab = ({ label, isActive, onClick }: CategoryTabProps) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-3 rounded-xl whitespace-nowrap transition-colors ${
        isActive
          ? "bg-card text-foreground shadow-sm border border-border"
          : "bg-transparent text-muted-foreground"
      }`}
    >
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
};
