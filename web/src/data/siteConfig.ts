import { strings } from "./strings";

export const siteConfig = {
  name: "in.vestment",
  brandPrefix: "vestment",
  brandSuffix: ".in",
  brandDisplay: "vestment.in",
  url: "https://vestment.in",
  email: "mail.vestment.in@gmail.com",
  copyrightOwner: "Vestment",
  defaultDescription: strings.site.defaultDescription,
  disclaimer: strings.site.disclaimer,
} as const;
