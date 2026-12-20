import React from "react"

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outlined" | "light"
  children: React.ReactNode
}

export const Card: React.FC<CardProps> = ({
  variant = "default",
  className = "",
  ...props
}) => {
  const variantStyles = {
    default: "bg-[var(--color-bg-card)] border border-[var(--color-border)]",
    outlined: "bg-transparent border border-[var(--color-border)]",
    light: "bg-[var(--color-bg-light-card)] border border-[var(--color-border-light)]"
  }

  return (
    <div
      className={`
        rounded-2xl p-6
        transition-colors duration-150
        ${variantStyles[variant]}
        hover:border-[var(--color-border-hover)]
        ${className}
      `}
      {...props}
    />
  )
}
