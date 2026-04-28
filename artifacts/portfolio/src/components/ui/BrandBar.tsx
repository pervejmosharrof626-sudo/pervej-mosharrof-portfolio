import React from "react";
import { cn } from "@/lib/utils";

interface BrandBarProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "horizontal" | "vertical";
}

export function BrandBar({ className, direction = "horizontal", ...props }: BrandBarProps) {
  return (
    <div 
      className={cn(
        "flex overflow-hidden",
        direction === "horizontal" ? "w-full flex-row" : "h-full flex-col",
        className
      )} 
      {...props}
    >
      <div className="flex-1 bg-[var(--google-blue)]" />
      <div className="flex-1 bg-[var(--google-red)]" />
      <div className="flex-1 bg-[var(--google-yellow)]" />
      <div className="flex-1 bg-[var(--google-green)]" />
    </div>
  );
}