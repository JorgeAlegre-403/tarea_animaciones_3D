import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/30 backdrop-blur-md">
      <div className="container mx-auto h-16 flex items-center justify-between px-6">
        <div className="font-bold text-lg">IES Albarregas</div>
        
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#" className="hover:text-primary transition-colors">Inicio</a>
          <a href="#" className="hover:text-primary transition-colors">Proyectos</a>
          <a href="#" className="hover:text-primary transition-colors">Nosotros</a>
          <a href="#" className="hover:text-primary transition-colors">Contacto</a>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">Login</Button>
          <Button size="sm">Registro</Button>
        </div>
      </div>
    </header>
  )
}
