import sofa from "@/assets/sofa.jpg.asset.json";
import poltrona from "@/assets/poltrona.jpg.asset.json";
import mesa from "@/assets/mesa.jpg.asset.json";
import buffet from "@/assets/buffet.jpg.asset.json";
import cadeira from "@/assets/cadeira.jpg.asset.json";
import armario from "@/assets/armario.jpg.asset.json";

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
};

export const products: Product[] = [
  { slug: "sofa-retro-3-lugares", name: "Sofá Retrô 3 Lugares", price: 1799.9, category: "Sofás", image: sofa.url, description: "Sofá retrô de 3 lugares com pés de madeira e estofado macio, perfeito para receber a família com conforto." },
  { slug: "poltrona-retro", name: "Poltrona Retrô", price: 749.9, category: "Poltronas", image: poltrona.url, description: "Conforto, elegância e o charme do estilo retrô para sua sala. Perfeita para deixar seu ambiente ainda mais especial!" },
  { slug: "mesa-de-jantar-vintage", name: "Mesa de Jantar Vintage", price: 1299.9, category: "Mesas", image: mesa.url, description: "Mesa de jantar em madeira maciça com 4 cadeiras, design vintage atemporal." },
  { slug: "buffet-retro", name: "Buffet Retrô", price: 899.9, category: "Armários", image: buffet.url, description: "Buffet de madeira com portas e gavetas, ideal para sala de jantar ou estar." },
  { slug: "cadeira-retro", name: "Cadeira Retrô", price: 399.9, category: "Cadeiras", image: cadeira.url, description: "Cadeira de madeira com design mid-century, leve e resistente." },
  { slug: "armario-retro", name: "Armário Retrô", price: 1499.9, category: "Armários", image: armario.url, description: "Armário de duas portas em madeira, amplo espaço interno com charme retrô." },
];

export const formatPrice = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
