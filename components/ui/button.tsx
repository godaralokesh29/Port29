import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "icon";
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "default", ...props }, ref) => {
    const base = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";
    const variants: Record<string, string> = {
      default: "bg-primary text-primary-foreground hover:opacity-90",
      outline: "border border-border bg-transparent",
      ghost: "bg-transparent",
    };
    const sizes: Record<string, string> = {
      default: "h-10 px-4 py-2",
      icon: "h-10 w-10",
    };
    const classes = [base, variants[variant], sizes[size], className].filter(Boolean).join(" ");
    return <button ref={ref} className={classes} {...props} />;
  }
);

Button.displayName = "Button";

export default Button;


