import React from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface CtaButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  showIcon?: boolean;
  className?: string;
  size?: "default" | "lg" | "xl";
  variant?: "primary" | "cta" | "outline";
}

export function CtaButton({ 
  children, 
  showIcon = true, 
  className, 
  size = "lg",
  variant = "cta",
  ...props 
}: CtaButtonProps) {
  const sizeClasses = {
    default: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg md:text-xl",
    xl: "px-10 py-5 text-xl md:text-2xl",
  };

  const variantClasses = {
    cta: "bg-cta text-cta-foreground shadow-lg shadow-cta/30 hover:shadow-xl hover:shadow-cta/40 hover:-translate-y-1 active:translate-y-0",
    primary: "bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 active:translate-y-0",
    outline: "bg-transparent border-2 border-primary text-primary hover:bg-primary/5 active:bg-primary/10",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full font-display font-semibold transition-all duration-300 ease-out",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
      {showIcon && <ArrowRight className="ml-2 h-6 w-6" strokeWidth={2.5} />}
    </button>
  );
}
