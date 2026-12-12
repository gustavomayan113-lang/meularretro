import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden rounded-lg bg-card shadow-(--shadow-card) transition-transform hover:-translate-y-1">
      <img src={product.image} alt={product.name} loading="lazy" width={640} height={480} className="aspect-[4/3] w-full object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-foreground">{product.name}</h3>
        <p className="mt-1 text-xl font-bold text-brand-teal">{formatPrice(product.price)}</p>
        <Link
          to="/produto/$slug"
          params={{ slug: product.slug }}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-red px-5 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Ver detalhes <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}

export function Flourish() {
  return (
    <svg viewBox="0 0 160 20" className="h-5 w-40" aria-hidden>
      <path d="M4 10 C30 2, 50 18, 72 10" fill="none" stroke="var(--brand-teal)" strokeWidth="2" strokeLinecap="round" />
      <path d="M88 10 C110 2, 130 18, 156 10" fill="none" stroke="var(--brand-teal)" strokeWidth="2" strokeLinecap="round" />
      <path d="M80 16 c-6-5-10-8-6-12 c2-2 5-1 6 1 c1-2 4-3 6-1 c4 4 0 7-6 12z" fill="var(--brand-red)" />
    </svg>
  );
}
