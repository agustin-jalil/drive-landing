"use client"
import * as React from "react"
import { cn } from "@/lib/utils"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wider rounded-lg transition-all duration-200 disabled:opacity-50",
          {
            "bg-[#F57C00] text-white hover:bg-[#E65100] shadow-lg shadow-[#F57C00]/30": variant === "default",
            "border border-[#F57C00] text-[#F57C00] hover:bg-[#F57C00] hover:text-white": variant === "outline",
            "text-[#F57C00] hover:bg-white/10": variant === "ghost",
          },
          {
            "text-xs px-4 py-2": size === "sm",
            "text-sm px-6 py-3": size === "md",
            "text-base px-8 py-4": size === "lg",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
