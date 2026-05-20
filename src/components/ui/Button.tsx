import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  icon?: ReactNode;
};

export function Button({ className, variant = "primary", icon, children, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2 focus:ring-offset-[#07090f]",
        variant === "primary" && "bg-[var(--primary)] text-[#07090f] hover:brightness-110",
        variant === "secondary" && "border border-[#1c2333] bg-[#111827] text-[#f1f5f9] hover:border-[var(--primary)]",
        variant === "ghost" && "text-[#f1f5f9] hover:bg-[#111827]",
        variant === "danger" && "bg-[#ef4444] text-white hover:brightness-110",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
