import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { Sofa, Armchair, Table, Archive, Lamp, ChevronRight, Armchair as Chair } from "lucide-react";
import cover from "@/assets/catalogo.jpg.asset.json";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

const categories = [
  { name: "Sofás", icon: Sofa },
  { name: "Poltronas", icon: Armchair },
  { name: "Mesas", icon: Table },
  { name: "Cadeiras", icon: Chair },
  { name: "Armários", icon: Archive },
  { name: "Decoração", icon: Lamp },
];

export const Route = createFileRoute("/catalogo")({
  validateSearch: z.object({
    categoria: z.string().optional(),
    ordem: z.string().default("recentes").catch("recentes"),
  }),
  head: () => ({
    meta: [
      { title: "Catálogo — Meu Lar Retrô" },
      { name: "description", content: "Confira todos os nossos móveis retrô e encontre o que combina com você." },
      { property: "og:title", content: "Catálogo — Meu Lar Retrô" },
      { property: "og:description", content: "Confira todos os nossos móveis retrô." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Catalogo,
});

function Catalogo() {
  const { categoria, ordem } = Route.useSearch();
  const navigate = Route.useNavigate();
  let list = categoria ? products.filter((p) => p.category === categoria) : [...products];
  if (ordem === "menor") list.sort((a, b) => a.price - b.price);
  if (ordem === "maior") list.sort((a, b) => b.price - a.price);

  return (
    <>
      <section className="relative overflow-hidden">
        <img src={cover.url} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
          <h1 className="font-serif text-5xl text-brand-teal md:text-6xl">Nosso Catálogo</h1>
          <p className="mt-3 max-w-xs text-brand-teal">Confira todos os nossos móveis e encontre o que combina com você!</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs">
          <nav className="flex items-center gap-1 text-muted-foreground">
            <Link to="/">Início</Link> <ChevronRight className="h-3 w-3" />
            <span className="font-semibold text-brand-teal">Catálogo</span>
          </nav>
          <label className="flex items-center gap-2">
            Ordenar por:
            <select value={ordem} onChange={(e) => navigate({ to: ".", search: (prev) => ({ ...prev, ordem: e.target.value }) })} className="rounded border bg-card px-2 py-1">
              <option value="recentes">Mais recentes</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
          </label>
        </div>
        <div className="grid gap-8 md:grid-cols-[200px_1fr]">
          <aside>
            <h2 className="mb-4 font-serif text-xl">Categorias</h2>
            <ul className="flex flex-wrap gap-2 md:flex-col md:gap-1">
              {categories.map(({ name, icon: Icon }) => {
                const active = categoria === name;
                return (
                  <li key={name}>
                    <Link to="/catalogo" search={(prev) => ({ ...prev, categoria: active ? undefined : name })}
                      className={`flex items-center gap-3 rounded-md px-2 py-2 text-sm ${active ? "bg-cream font-semibold text-brand-teal" : "hover:bg-cream"}`}>
                      <Icon className="h-5 w-5 text-brand-teal" /> {name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </aside>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.length ? list.map((p) => <ProductCard key={p.slug} product={p} />) : <p className="text-muted-foreground">Nenhum produto nesta categoria ainda.</p>}
          </div>
        </div>
      </div>
    </>
  );
}
