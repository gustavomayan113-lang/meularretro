import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube, ArrowRight, Heart } from "lucide-react";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-12 bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 md:grid-cols-[1.3fr_1fr_1fr_1.5fr] md:px-8">
        <Logo className="w-28" />
        <div>
          <h3 className="mb-3 font-semibold">Links Rápidos</h3>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-brand-teal">Início</Link></li>
            <li><Link to="/catalogo" className="hover:text-brand-teal">Catálogo</Link></li>
            <li><Link to="/ofertas" className="hover:text-brand-teal">Ofertas</Link></li>
            <li><Link to="/sobre" className="hover:text-brand-teal">Sobre Nós</Link></li>
            <li><Link to="/contato" className="hover:text-brand-teal">Contato</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Nos Siga</h3>
          <div className="flex gap-2">
            <a href="#" aria-label="Instagram" className="grid h-8 w-8 place-items-center rounded-full bg-brand-red text-primary-foreground"><Instagram className="h-4 w-4" /></a>
            <a href="#" aria-label="Facebook" className="grid h-8 w-8 place-items-center rounded-full bg-brand-teal text-primary-foreground"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="YouTube" className="grid h-8 w-8 place-items-center rounded-full bg-brand-red text-primary-foreground"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Receba Novidades</h3>
          <p className="mb-3 text-sm text-muted-foreground">Cadastre seu e-mail e fique por dentro das nossas promoções!</p>
          <form className="flex overflow-hidden rounded-md border" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Seu e-mail" aria-label="Seu e-mail" className="min-w-0 flex-1 bg-card px-3 py-2 text-sm outline-hidden" />
            <button aria-label="Cadastrar" className="bg-brand-teal px-3 text-primary-foreground"><ArrowRight className="h-4 w-4" /></button>
          </form>
        </div>
      </div>
      <div className="bg-brand-teal-dark text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs md:px-8">
          <span>© 2025 Meu Lar Retrô. Todos os direitos reservados.</span>
          <span className="flex items-center gap-1.5"><Heart className="h-3.5 w-3.5 fill-current" /> Transformando lares, sempre.</span>
        </div>
      </div>
    </footer>
  );
}
