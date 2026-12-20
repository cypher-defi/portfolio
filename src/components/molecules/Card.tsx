import React from "react"

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outlined" | "light"
  glow?: "blue" | "green" | "purple" | "red" | false
  children: React.ReactNode
}

export const Card: React.FC<CardProps> = ({
  variant = "default",
  glow = "blue",
  className = "",
  ...props
}) => {
  const variantStyles = {
    default: "bg-[var(--color-bg-card)] border border-[var(--color-border)]",
    outlined: "bg-transparent border border-[var(--color-border)]",
    light: "bg-[var(--color-bg-light-card)] border border-[var(--color-border-light)]"
  }

  // One neutral hover edge for every card; the glow colour no longer changes the style
  const hoverStyle = "hover:border-[var(--color-border-hover)]"

  return (
    <div
      className={`
        rounded-2xl p-6
        transition-colors duration-150
        ${variantStyles[variant]}
        ${glow ? hoverStyle : ""}
        ${className}
      `}
      {...props}
    />
  )
}
