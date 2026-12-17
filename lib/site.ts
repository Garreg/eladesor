export const site = {
  name: "Eladesor",
  url: "https://eladesor.co.uk",
  title: "Eladesor: UK digital ventures turning opportunity into enterprise",
  description:
    "Eladesor turns opportunity into enterprise with UK digital ventures, independent business directories, UK cruise travel guides and small-business web services.",
  themeKey: "eladesor-theme",
} as const;

export const brandTitleSeparator = " | ";

export function withBrandTitle(page: string): string {
  return `${page}${brandTitleSeparator}${site.name}`;
}

export const themeBoot = `(function(){try{var k=${JSON.stringify(site.themeKey)};var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark")t="dark";var r=document.documentElement;r.setAttribute("data-theme",t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="light"?"#f5f6f4":"#03090c");}catch(e){}})();`;

export const divisions = [
  {
    id: "digital-services",
    number: "01",
    name: "Digital Services",
    status: "Live",
    summary: "Client websites, plus Eladesor's own directories and UK travel guides.",
    does: "Client website design, publishing and hosting through FirstWebmaster, WebToNow and WebHostsNation, helping small teams keep their websites useful and up to date. Also building and operating Eladesor's own independent niche web directories and UK travel guides, including Deeside Industrial Park, GentleSeas Travel, Port Pal and Getting to the Ship.",
    model:
      "Client service and hosting fees for agency sites, alongside featured listings, sponsorships and relevant affiliate partnerships where appropriate on Eladesor's own directories and guides.",
  },
  {
    id: "property-services",
    number: "02",
    name: "Property Services",
    status: "Prototype",
    summary: "Exploring tools that turn property details into a listing and social posts.",
    does: "Exploring workflow tools for estate agents that turn one set of property details into a clean listing and matching social posts, with the agent checking every fact before publication.",
    model: "A simple software or per-branch service for estate agencies, once the workflow is validated.",
  },
  {
    id: "commercial-services",
    number: "03",
    name: "Commercial Services",
    status: "Research stage",
    summary: "Plain-English guides for comparing everyday business costs.",
    does: "Researching everyday business running costs and building plain-English comparison guides so small businesses can compare suppliers on equal terms. Waste Business Hub is the first research example, examining how collection charges and contract terms affect the final bill.",
    model: "A transparent comparison and supplier referral model, once it is validated.",
  },
  {
    id: "business-intelligence",
    number: "04",
    name: "Business Intelligence",
    status: "Internal research",
    summary: "Checks a niche, through OnlineNiches, before time or money is spent.",
    does: "Research and venture validation through OnlineNiches. It looks at what people search for, how well existing providers meet that need, and whether a new service can realistically earn enough to support itself before Eladesor commits build time or capital.",
    model: "It does not sell a product of its own. It decides which of the other divisions are worth taking further.",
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
