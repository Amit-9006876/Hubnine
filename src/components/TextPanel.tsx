import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface TextPanelProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const TextPanel = forwardRef<HTMLDivElement, TextPanelProps>(
  ({ title, icon, children, className }, ref) => {
    return (
      <div className={cn(
        "flex flex-col bg-card rounded-lg border shadow-sm overflow-hidden animate-fade-in",
        className
      )}>
        <div className="flex items-center gap-2 px-4 py-3 bg-panel-header border-b">
          <span className="text-primary">{icon}</span>
          <h2 className="font-semibold text-foreground">{title}</h2>
        </div>
        <div 
          ref={ref}
          className="flex-1 overflow-y-auto p-5 scrollbar-custom scroll-smooth"
        >
          {children}
        </div>
      </div>
    );
  }
);

TextPanel.displayName = "TextPanel";

export default TextPanel;
