import type { InputHTMLAttributes } from "react";

export function Input({
  type = "text",
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      {...props}
      className={`min-h-10 rounded-md border border-neutral-300 bg-white px-3 text-[#444444] transition-[border-color,box-shadow] duration-200 placeholder:text-neutral-400 hover:border-neutral-400 focus-visible:border-[#E11138] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11138]/20 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500 ${className}`}
    />
  );
}
