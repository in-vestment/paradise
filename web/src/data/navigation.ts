import { siteConfig } from "./siteConfig";
import { strings } from "./strings";

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export const headerNavItems: readonly NavItem[] = [
  { label: strings.navigation.header.startHere, href: "/start-here/" },
  { label: strings.navigation.header.explore, href: "/#explore" },
  { label: strings.navigation.header.blogs, href: "/blog/" },
  { label: strings.navigation.header.learn, href: "/learn/" },
  { label: strings.navigation.header.about, href: "/about/" },
];

export const footerNavItems: readonly NavItem[] = [
  { label: strings.navigation.footer.blogs, href: "/blog/" },
  { label: strings.navigation.footer.about, href: "/about/" },
  { label: strings.navigation.footer.contact, href: `mailto:${siteConfig.email}`, external: true },
  { label: strings.navigation.footer.rss, href: "/feed.xml", external: true },
];
