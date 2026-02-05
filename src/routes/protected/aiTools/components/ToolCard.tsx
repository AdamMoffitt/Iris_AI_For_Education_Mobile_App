import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";

interface ToolCardProps {
  name: string;
  description: string;
  icon: LucideIcon;
  onClick?: () => void;
  className?: string;
}

export const ToolCard = ({
  name,
  description,
  icon: Icon,
  onClick,
  className,
}: ToolCardProps) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative rounded-lg border bg-card p-6 shadow-sm transition-all hover:shadow-md cursor-pointer",
        "hover:border-primary/50",
        className
      )}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <div className="rounded-md bg-primary/10 p-3 group-hover:bg-primary/20 transition-colors">
            <Icon className="h-6 w-6 text-primary" />
          </div>
        </div>
        <div className="space-y-1">
          <h4>{name}</h4>
          <p className="text-sm! text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
};
