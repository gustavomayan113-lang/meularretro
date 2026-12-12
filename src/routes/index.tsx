import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Truck, CreditCard, ShieldCheck, Headphones } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import banner from "@/assets/banner.jpg.asset.json";
import { products } from "@/lib/products";
import { ProductCard, Flourish } from "@/components/site/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Meu Lar Retrô — Móveis com estilo retrô" },
      { name: "description", content: "Móveis que transformam seu lar com estilo e conforto. Sofás, poltronas, mesas e mais." },
      { property: "og:title", content: "Meu Lar Retrô" },
      { property: "og:description", content: "Móveis que transformam seu lar com estilo e conforto." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const perks = [
  { icon: Truck, text: "Entrega para todo o Brasil" },
  { icon: CreditCard, text: "Pagamento facilitado" },
  { icon: ShieldCheck, text: "Compra segura" },
  { icon: Headphones, text: "Atendimento especializado" },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <img src={hero.url} alt="Sala de estar retrô com sofá azul" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-transparent md:via-background/60" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-28">
          <h1 className="leading-none">
            <span className="block font-serif text-6xl text-brand-teal md:text-8xl">Meu Lar</span>
            <span className="block -mt-2 font-script text-7xl text-brand-red md:text-9xl">Retrô</span>
          </h1>
          <p className="mt-6 max-w-xs text-lg text-brand-teal md:text-xl">Móveis que transformam seu lar com estilo e conforto!</p>
          <Link to="/catalogo" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3 font-medium text-primary-foreground shadow-lg transition-opacity hover:opacity-90">
            Ver Catálogo <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="mt-8"><Flourish /></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 md:grid-cols-4 md:px-8">
        {perks.map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-3 rounded-lg bg-cream px-4 py-4 text-sm">
            <Icon className="h-8 w-8 shrink-0 text-brand-teal" />
            <span className="min-w-0">{text}</span>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="mb-8 flex items-center justify-center gap-4">
          <span className="hidden h-0.5 w-24 bg-brand-teal sm:block" />
          <h2 className="font-serif text-4xl text-brand-teal">Nossos Destaques</h2>
          <span className="hidden h-0.5 w-24 bg-brand-teal sm:block" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="relative grid overflow-hidden rounded-2xl bg-brand-teal md:grid-cols-2">
          <div className="relative z-10 p-8 md:p-12">
            <h2 className="font-serif text-4xl leading-tight text-primary-foreground md:text-5xl">Deixe sua casa<br />ainda mais especial!</h2>
            <p className="mt-4 max-w-xs text-primary-foreground/90">Com o charme do estilo retrô em cada detalhe.</p>
            <Link to="/sobre" className="mt-6 inline-flex items-center gap-2 rounded-full bg-background px-5 py-2 text-sm font-semibold text-foreground">
              Conheça mais <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <img src={banner.url} alt="Poltrona vermelha retrô" loading="lazy" className="h-64 w-full object-cover md:h-full" />
        </div>
      </section>
    </>
  );
}
