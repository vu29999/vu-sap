export interface Navigation {
  name: string;
  href: string;
  child?: {
    name: string;
    href: string;
  }[];
}

export const navigation: Navigation[] = [
  {
    name: "ESG News",
    href: "/news",
    child: [
      {
        name: "News room",
        href: "",
      },
      {
        name: "업계동향",
        href: "/industry-trends",
      },
      {
        name: "관계사 ESG 소식",
        href: "/company-esg-news",
      },
    ],
  },
  {
    name: "ESG TO GO",
    href: "/esg-to-go",
    child: [
      {
        name: "함께하기",
        href: "/participate",
      },
      {
        name: "기관소개",
        href: "/organization",
      },
      {
        name: "Review / PR",
        href: "/review-pr",
      },
    ],
  },
  { name: "About Us", href: "/about-us" },
];
