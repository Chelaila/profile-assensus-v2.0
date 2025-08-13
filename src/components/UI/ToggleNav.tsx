import * as React from "react"

interface ToggleNavProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  pressed: boolean;
  onPressedChange: (pressed: boolean) => void;
  size?: 'default' | 'sm' | 'lg' | 'xl';
  variant?: 'default' | 'outline';
}

const sizeClasses = {
  default: 'h-9 px-2 min-w-9',
  sm: 'h-8 px-1.5 min-w-8',
  lg: 'h-10 px-2.5 min-w-10',
  xl: 'h-14 px-4 min-w-14',
}

const variantClasses = {
  default: 'bg-transparent',
  outline: 'bg-transparent',
}

export function ToggleNav({
  className = '',
  pressed,
  onPressedChange,
  size = 'default',
  variant = 'default',
  children,
  ...props
}: ToggleNavProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => onPressedChange(!pressed)}
      className={`inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-5 [&_svg]:shrink-0 focus-visible:outline-none transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95 z-[60] ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
} 