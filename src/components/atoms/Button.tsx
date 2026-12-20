import React from "react"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary"
  size?: "sm" | "md" | "lg"
  children: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) => {
  const baseStyles =
    "font-sans font-medium transition-[background-color,border-color,color,box-shadow] duration-150 ease-(--ease-out) rounded-lg cursor-pointer border focus:outline-none focus:ring-2 focus:ring-offset-2"

  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-base"
  }

  const variantStyles = {
    primary: `
      bg-[var(--color-accent-primary)]
      text-white
      border-[var(--color-accent-primary)]
      hover:bg-[var(--color-accent-primary-hover)]
      hover:border-[var(--color-accent-primary-hover)]
      active:scale-95
    `
  }

  return (
    <button
      className={`
        ${baseStyles}
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${className}
      `}
      {...props}
    />
  )
}
