import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — Meu Lar Retrô" },
      { name: "description", content: "Fale com a gente: contato@meularretro.com.br" },
      { property: "og:title", content: "Contato — Meu Lar Retrô" },
      { property: "og:description", content: "Fale com a gente: contato@meularretro.com.br" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <h1 className="font-serif text-5xl text-brand-teal">Contato</h1>
      <p className="mt-3 text-muted-foreground">Fale com a gente: contato@meularretro.com.br</p>
    </div>
  );
}
