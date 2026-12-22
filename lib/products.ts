import type { Language } from "./i18n.ts";

export type ProductStatus = "live" | "websiteLive";

export interface ProductCopy {
  tagline: string;
  description: string;
}

export interface Product {
  id: "stagionaly" | "orbys" | "elevate";
  name: string;
  href: string;
  /** Static cover (1600x1000) served by next/image from /public. */
  image: string;
  imageAlt: Record<Language, string>;
  status: ProductStatus;
  tags: string[];
  copy: Record<Language, ProductCopy>;
}

/**
 * The company's own products. Static on purpose (no DB). The factual one-liners
 * mirror facundopascale.dev so both sites say the same thing.
 */
export const PRODUCTS: Product[] = [
  {
    id: "stagionaly",
    name: "Stagionaly",
    href: "https://stagionaly.com",
    image: "/images/products/stagionaly.webp",
    imageAlt: {
      en: "Stagionaly, the job board for Italian seasonal hospitality",
      es: "Stagionaly, la bolsa de trabajo para la hotelería estacional italiana",
      it: "Stagionaly, la bacheca di lavoro per l'ospitalità stagionale italiana",
    },
    status: "live",
    tags: ["Next.js", "Expo", "Supabase"],
    copy: {
      en: {
        tagline: "The job board for Italian seasonal hospitality",
        description:
          "Connects hotels, restaurants and beach clubs with seasonal workers in Italy. Co-built with Miguel, a co-founder with years of hotel experience.",
      },
      es: {
        tagline: "La bolsa de trabajo para la hotelería estacional italiana",
        description:
          "Conecta hoteles, restaurantes y beach clubs con trabajadores de temporada en Italia. Construido junto a Miguel, cofundador con años de experiencia en hotelería.",
      },
      it: {
        tagline: "La bacheca di lavoro per l'ospitalità stagionale italiana",
        description:
          "Mette in contatto hotel, ristoranti e beach club con lavoratori stagionali in Italia. Sviluppato insieme a Miguel, cofondatore con anni di esperienza nel settore alberghiero.",
      },
    },
  },
  {
    id: "orbys",
    name: "Orbys",
    href: "https://getorbys.com",
    image: "/images/products/orbys.webp",
    imageAlt: {
      en: "Orbys, the online store for small businesses",
      es: "Orbys, la tienda online para pequeños comercios",
      it: "Orbys, il negozio online per piccole attività",
    },
    status: "live",
    tags: ["Next.js", "Supabase", "Mercado Pago"],
    copy: {
      en: {
        tagline: "Your shop, online. And customers who come back.",
        description:
          "Your online menu with orders, Mercado Pago payments and points for your customers. 0% commission per order. Built for small Argentine businesses: kiosks, restaurants, bakeries and greengrocers.",
      },
      es: {
        tagline: "Tu local, online. Y que tus clientes vuelvan.",
        description:
          "Tu carta online con pedidos, cobro con Mercado Pago y puntos para tus clientes. 0% de comisión por pedido. Pensado para pequeños comercios argentinos: kioscos, restós, panaderías y verdulerías.",
      },
      it: {
        tagline: "Il tuo locale, online. E che i tuoi clienti tornino.",
        description:
          "Il tuo menu online con ordini, pagamenti con Mercado Pago e punti per i tuoi clienti. 0% di commissione per ordine. Pensato per piccole attività argentine: chioschi, ristoranti, panetterie e fruttivendoli.",
      },
    },
  },
  {
    id: "elevate",
    name: "Elevate",
    href: "https://byelevate.app",
    image: "/images/products/elevate.webp",
    imageAlt: {
      en: "Elevate, the offline-first coaching suite",
      es: "Elevate, la suite de coaching offline-first",
      it: "Elevate, la suite di coaching offline-first",
    },
    status: "websiteLive",
    tags: ["Coach", "Nutri", "Gym"],
    copy: {
      en: {
        tagline: "An offline-first coaching suite for trainers, nutritionists and gyms",
        description:
          "Three products, Coach, Nutri and Gym, each with a mobile and a desktop app. The website is live; the mobile apps are not in the stores yet and the desktop builds are pre-release.",
      },
      es: {
        tagline: "Suite de coaching offline-first para entrenadores, nutricionistas y gimnasios",
        description:
          "Tres productos, Coach, Nutri y Gym, cada uno con app mobile y app desktop. El sitio web está activo; las apps mobile todavía no están en las tiendas y las versiones desktop están en pre-lanzamiento.",
      },
      it: {
        tagline: "Suite di coaching offline-first per trainer, nutrizionisti e palestre",
        description:
          "Tre prodotti, Coach, Nutri e Gym, ciascuno con app mobile e app desktop. Il sito web è attivo; le app mobile non sono ancora negli store e le versioni desktop sono in pre-rilascio.",
      },
    },
  },
];

export function getProductCopy(product: Product, language: Language): ProductCopy {
  return product.copy[language] ?? product.copy.en;
}
