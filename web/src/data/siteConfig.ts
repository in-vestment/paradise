import { strings } from "./strings";

export const siteConfig = {
  name: strings.site.name,
  brandPrefix: strings.site.brandPrefix,
  brandSuffix: strings.site.brandSuffix,
  url: "https://vestment.in",
  email: "mail.vestment.in@gmail.com",
  defaultDescription: strings.site.defaultDescription,
  disclaimer: strings.site.disclaimer,
  copyrightOwner: strings.site.copyrightOwner,
} as const;
