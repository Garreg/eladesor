export const site = {
  name: "Eladesor",
  url: "https://eladesor.co.uk",
  title: "Eladesor — Turning opportunity into enterprise",
  description:
    "Eladesor is a group of four divisions — digital, property, commercial and business intelligence — turning researched opportunity into enterprise.",
  themeKey: "eladesor-theme",
} as const;

export const themeBoot = `(function(){try{var k=${JSON.stringify(site.themeKey)};var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark")t="dark";var r=document.documentElement;r.setAttribute("data-theme",t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="light"?"#f4f2ec":"#090b0d");}catch(e){}})();`;

export const divisions = [
  {
    id: "digital-services",
    number: "01",
    name: "Digital Services",
    body: "Web design, publishing and hosting, including FirstWebmaster, WebToNow and WebHostsNation.",
  },
  {
    id: "property-services",
    number: "02",
    name: "Property Services",
    body: "Turning property details into listings and social posts.",
  },
  {
    id: "commercial-services",
    number: "03",
    name: "Commercial Services",
    body: "Comparing business costs. Waste Business Hub is an early example.",
  },
  {
    id: "business-intelligence",
    number: "04",
    name: "Business Intelligence",
    body: "OnlineNiches.",
  },
] as const;

export type LiveVenture = {
  name: string;
  status: "Live";
  description: string;
  href: string;
};

export type StageVenture = {
  name: string;
  status: "Prototype" | "Research stage";
  description: string;
};

export type Venture = LiveVenture | StageVenture;

export const ventures: Venture[] = [
  {
    name: "Deeside Industrial Park",
    status: "Live",
    description: "Live independent business directory",
    href: "https://deesideindustrialpark.net",
  },
  {
    name: "GentleSeas Travel",
    status: "Live",
    description: "Live cruise travel site",
    href: "https://gentleseastravel.com",
  },
  {
    name: "Port Pal",
    status: "Live",
    description: "Live UK cruise port guide",
    href: "https://portpal.gentleseastravel.co.uk",
  },
  {
    name: "Getting to the Ship",
    status: "Live",
    description: "Live UK cruise port parking, hotels and travel guide",
    href: "https://toship.gentleseastravel.co.uk",
  },
  {
    name: "Rediscover Travel",
    status: "Prototype",
    description: "No public site yet.",
  },
  {
    name: "Waste Business Hub",
    status: "Research stage",
    description: "An early example of comparing business costs. No public site yet.",
  },
];

export function isLiveVenture(venture: Venture): venture is LiveVenture {
  return venture.status === "Live";
}

export const nav = [
  { href: "/#group", label: "The group" },
  { href: "/#divisions", label: "Divisions" },
  { href: "/#ventures", label: "Ventures" },
  { href: "/#contact", label: "Contact" },
] as const;
