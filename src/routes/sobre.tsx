import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre Nós — Meu Lar Retrô" },
      { name: "description", content: "Há anos levando o charme do estilo retrô para lares de todo o Brasil." },
      { property: "og:title", content: "Sobre Nós — Meu Lar Retrô" },
      { property: "og:description", content: "Há anos levando o charme do estilo retrô para lares de todo o Brasil." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <h1 className="font-serif text-5xl text-brand-teal">Sobre Nós</h1>
      <p className="mt-3 text-muted-foreground">Há anos levando o charme do estilo retrô para lares de todo o Brasil.</p>
    </div>
  );
}
