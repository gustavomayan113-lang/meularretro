import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/ofertas")({
  head: () => ({
    meta: [
      { title: "Ofertas — Meu Lar Retrô" },
      { name: "description", content: "Promoções especiais em móveis retrô." },
      { property: "og:title", content: "Ofertas — Meu Lar Retrô" },
      { property: "og:description", content: "Promoções especiais em móveis retrô." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <h1 className="font-serif text-5xl text-brand-teal">Ofertas</h1>
      <p className="mt-3 text-muted-foreground">Promoções especiais em móveis retrô.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.slice(2).map((p) => <ProductCard key={p.slug} product={p} />)}</div>
    </div>
  );
}
