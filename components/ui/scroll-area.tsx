import * as React from "react";
import { cn } from "@/lib/utils";

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {}

const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "overflow-auto rounded-3xl border border-slate-800 bg-slate-950 p-2 shadow-[inset_0_0_0_1px_rgba(148,163,184,0.1)]",
        className
      )}
      {...props}
    />
  );
});

ScrollArea.displayName = "ScrollArea";

export { ScrollArea };
