import { Link } from "@tanstack/react-router";
import { Home, LayoutGrid, Tag, Info, Mail, Search, ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";

const nav = [
  { to: "/", label: "Início", icon: Home },
  { to: "/catalogo", label: "Catálogo", icon: LayoutGrid },
  { to: "/ofertas", label: "Ofertas", icon: Tag },
  { to: "/sobre", label: "Sobre", icon: Info },
  { to: "/contato", label: "Contato", icon: Mail },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-20 bg-background">
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-4 py-3 md:px-8">
        <Logo className="w-20 md:w-28" />
        <nav className="hidden flex-1 items-center gap-8 md:flex">
          {nav.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              className="flex items-center gap-1.5 border-b-2 border-transparent py-2 text-sm text-muted-foreground transition-colors hover:text-brand-teal"
              activeProps={{ className: "!border-brand-teal font-semibold !text-brand-teal" }}
            >
              <Icon className="h-4 w-4" /> {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-5">
          <button aria-label="Buscar" className="hidden text-muted-foreground hover:text-brand-teal md:block">
            <Search className="h-5 w-5" />
          </button>
          <button aria-label="Carrinho" className="relative hidden text-brand-teal md:block">
            <ShoppingCart className="h-6 w-6" />
            <span className="absolute -right-2 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-brand-red text-[10px] font-bold text-primary-foreground">0</span>
          </button>
          <button aria-label="Menu" className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col border-t bg-background px-4 py-2 md:hidden">
          {nav.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} onClick={() => setOpen(false)} className="flex items-center gap-2 py-3 text-foreground" activeOptions={{ exact: to === "/" }} activeProps={{ className: "font-semibold text-brand-teal" }}>
              <Icon className="h-4 w-4" /> {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
