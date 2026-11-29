import type { ReactNode, ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "red" | "green";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-black text-white hover:bg-neutral-800 active:bg-neutral-900 focus-visible:outline-black",
  red: "bg-[#E11138] text-white hover:bg-[#C80E31] active:bg-[#A90C29] focus-visible:outline-[#E11138]",
  green:
    "bg-green-600 text-white hover:bg-green-700 active:bg-green-800 focus-visible:outline-green-600",
};

export function Button({
  children,
  className = "",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-10 items-center justify-center rounded-md px-4 py-2 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
