import React from "react"
import { Home, Bell, Menu } from "lucide-react"

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "ghost" | "outline" | "solid"
  size?: "sm" | "md" | "lg" | "icon"
  className?: string
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "solid", size = "md", className = "", children, ...props }, ref) => {
    const base = "inline-flex items-center justify-center rounded-md transition-colors duration-150"
    const variantClass =
      variant === "ghost"
        ? "bg-transparent hover:bg-white/10"
        : variant === "outline"
        ? "border border-white/30 hover:bg-white/20"
        : "bg-primary-foreground text-white hover:bg-white/20"
    const sizeClass =
      size === "sm"
        ? "h-9 px-4 text-sm"
        : size === "icon"
        ? "h-10 w-10 p-0"
        : "h-11 px-5 text-base"

    return (
      <button ref={ref} className={`${base} ${variantClass} ${sizeClass} ${className}`} {...props}>
        {children}
      </button>
    )
  }
)
Button.displayName = "Button"

type HeaderInicioProps = {
  onChangeSubSection?: (subSection?: string) => void;
  onToggleNotes?: () => void;
};

export function HeaderInicio({ onChangeSubSection, onToggleNotes  }: HeaderInicioProps) {
  return (
    <header className="bg-primary text-primary-foreground border-b border-white/10 shadow-md">
      <div className="flex items-center justify-between px-8 py-5">
        {/* Lado izquierdo: título y navegación */}
        <div className="flex items-center gap-10">
          <h1 className="text-2xl font-semibold tracking-wide">Presentación Inicial</h1>
          <nav className="flex gap-5">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-primary-foreground hover:bg-white/10"
              onClick={() => onChangeSubSection && onChangeSubSection("resumen")}
              >
              Resumen
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-primary-foreground/90 hover:bg-white/10 hover:text-primary-foreground"
              onClick={() => onChangeSubSection && onChangeSubSection("mapaTrabajo")}
            >
              Mapa de trabajo
            </Button>
          </nav>
        </div>

        {/* Lado derecho: botones funcionales */}
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            size="sm" 
            className="bg-white text-primary hover:bg-white/90"
            onClick={() => onToggleNotes?.()}
          >
            Anotaciones
          </Button>
          <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10">
            <Home className="w-6 h-6" />
          </Button>
          <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10">
            <Bell className="w-6 h-6" />
          </Button>
          <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </header>
  )
}
