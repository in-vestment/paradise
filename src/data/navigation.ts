import { siteConfig } from "./siteConfig";

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export const headerNavItems: readonly NavItem[] = [
  { label: "Start here", href: "/start-here/" },
  { label: "Explore", href: "/#explore" },
  { label: "Blogs", href: "/blog/" },
  { label: "Learn", href: "/learn/" },
  { label: "About", href: "/about/" },
];

export const footerNavItems: readonly NavItem[] = [
  { label: "Blogs", href: "/blog/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: `mailto:${siteConfig.email}`, external: true },
  { label: "RSS", href: "/feed.xml", external: true },
];
