import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronRight, ShoppingCart, Truck, ShieldCheck, CreditCard, Minus, Plus } from "lucide-react";
import { products, formatPrice } from "@/lib/products";

export const Route = createFileRoute("/produto/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Meu Lar Retrô` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: loaderData.product.name },
          { property: "og:description", content: loaderData.product.description },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Produto — Meu Lar Retrô" }, { name: "robots", content: "noindex" }],
  }),
  errorComponent: () => <p className="p-10 text-center">Não foi possível carregar o produto.</p>,
  notFoundComponent: () => (
    <div className="p-16 text-center">
      <p className="mb-4">Produto não encontrado.</p>
      <Link to="/catalogo" className="text-brand-teal underline">Voltar ao catálogo</Link>
    </div>
  ),
  component: Produto,
});

const tabs = ["Descrição", "Especificações", "Avaliações (0)"] as const;

function Produto() {
  const { product } = Route.useLoaderData();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Descrição");
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-8">
      <nav className="mb-6 flex items-center gap-1 text-xs text-muted-foreground">
        <Link to="/">Início</Link> <ChevronRight className="h-3 w-3" />
        <Link to="/catalogo">Catálogo</Link> <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{product.name}</span>
      </nav>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <img src={product.image} alt={product.name} className="aspect-square w-full rounded-lg object-cover" />
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => <img key={i} src={product.image} alt="" loading="lazy" className="aspect-[4/3] rounded-md border object-cover" />)}
          </div>
        </div>
        <div>
          <h1 className="font-serif text-4xl">{product.name}</h1>
          <p className="mt-2 text-3xl font-bold text-brand-teal">{formatPrice(product.price)}</p>
          <p className="mt-4 text-muted-foreground">{product.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded border">
              <button aria-label="Diminuir" className="px-3 py-2" onClick={() => setQty(Math.max(1, qty - 1))}><Minus className="h-3 w-3" /></button>
              <span className="w-8 text-center text-sm">{qty}</span>
              <button aria-label="Aumentar" className="px-3 py-2" onClick={() => setQty(qty + 1)}><Plus className="h-3 w-3" /></button>
            </div>
            <button className="inline-flex items-center gap-2 rounded-md bg-brand-red px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
              <ShoppingCart className="h-4 w-4" /> Adicionar ao Carrinho
            </button>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2 rounded-lg bg-cream p-3 text-xs">
            <span className="flex items-center gap-2"><Truck className="h-5 w-5 shrink-0 text-brand-teal" />Entrega para todo o Brasil</span>
            <span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 shrink-0 text-brand-teal" />Compra Segura</span>
            <span className="flex items-center gap-2"><CreditCard className="h-5 w-5 shrink-0 text-brand-teal" />Pagamento Facilitado</span>
          </div>
        </div>
      </div>
      <div className="mt-10 rounded-lg border">
        <div className="flex border-b text-sm">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`px-5 py-3 ${tab === t ? "border-b-2 border-brand-teal font-semibold" : "text-muted-foreground"}`}>{t}</button>
          ))}
        </div>
        <div className="p-5 text-sm">
          {tab === "Descrição" && product.description}
          {tab === "Especificações" && `Categoria: ${product.category}. Estrutura em madeira resistente.`}
          {tab === "Avaliações (0)" && "Ainda não há avaliações."}
        </div>
      </div>
    </div>
  );
}
