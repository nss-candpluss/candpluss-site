import { featureLinkImages } from "@/data/feature-link-images";

export const topHeroContent = {
  backgroundImage: "/images/hero/hero-bg.webp",
  foregroundImage: "/images/hero/hero-foreground.webp",
  titleImage: "/images/hero/hero-title.svg",
  titleImageSp: "/images/hero/hero-title-sp.svg",
  titleAlt: "Find your soul. Touch the ground.",
  beginning: {
    title: "Camp + Something.",
    bodyLines: [
      "キャンプと、大切なものをつなぐ。",
      "C AND+S（シーアンドプラスエス）は、道具と空間を通して、人それぞれの大切な“Something”とキャンプをつなぎます。",
      "自然の中で過ごす時間を、もっと心地よく、美しく、自由に。",
      "What’s Your + S ?",
    ],
    link: {
      label: "READ MORE",
      href: "/concept",
    },
  },
} as const;

export const homeMainProducts = {
  title: "Main Products",
  items: [
    {
      id: "moya500",
      title: "MOYA500",
      caption: "THE GRAND DOME SHELTER.",
      href: "/products/moya500",
      image: "/images/home/home-link-moya500.webp",
    },
    {
      id: "moya420",
      title: "MOYA420",
      caption: "THE GRAND DOME SHELTER.",
      href: "/products/moya420",
      image: "/images/home/home-link-moya420.webp",
    },
    {
      id: "nokuta",
      title: "NOKUTA",
      caption: "PROTECTION UNDER THE SKY.",
      href: "/products/nokuta",
      image: "/images/home/home-link-nokuta.webp",
    },
    {
      id: "jig-stake",
      title: "JIG STAKE",
      caption: "BUILT TO HOLD.",
      href: "/products/jig-stake",
      image: "/images/home/home-link-jigstake.webp",
    },
  ],
  link: {
    label: "ALL PRODUCTS",
    href: "/products",
  },
} as const;

export const homeFeatureLinks = [
  {
    id: "labo",
    title: "LABO",
    href: "/labo",
    image: featureLinkImages.labo,
  },
  {
    id: "support",
    title: "SUPPORT",
    href: "/support",
    image: featureLinkImages.support,
  },
] as const;

export const homeLabContent = {
  slides: [
    "/images/home/home-slide-01.webp",
    "/images/home/home-slide-02.webp",
    "/images/home/home-slide-03.webp",
    "/images/home/home-slide-04.webp",
    "/images/home/home-slide-05.webp",
    "/images/home/home-slide-06.webp",
    "/images/home/home-slide-07.webp",
    "/images/home/home-slide-08.webp",
    "/images/home/home-slide-09.webp",
  ],
} as const;
