import type { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";

type Variant = "primary" | "accent" | "ghost" | "dark" | "soft";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
  block?: boolean;
};

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-600 shadow-pop",
  accent: "bg-accent text-white hover:bg-accent-600 shadow-pop",
  ghost: "bg-white text-primary border border-primary/20 hover:bg-primary/5",
  dark: "bg-slate-900 text-white hover:bg-slate-800",
  soft: "bg-primary/10 text-primary hover:bg-primary/15",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  block,
  className,
  children,
  ...rest
}: Props) {
  return (
    <button
      {...rest}
      className={clsx(
        "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 active:scale-[0.97] select-none disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        block && "w-full",
        className
      )}
    >
      {icon}
      {children}
      {iconRight}
    </button>
  );
}
