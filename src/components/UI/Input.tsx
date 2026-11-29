import { type InputHTMLAttributes } from "react";
// React.InputHTMLAttributes<HTMLInputElement>
export function Input({
  type = "text",
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      {...props}
      className={`min-h-10 border border-[#7D7D7D] outline-none text-[#444444] px-3 rounded-sm ${className}`}
    />
  );
}
