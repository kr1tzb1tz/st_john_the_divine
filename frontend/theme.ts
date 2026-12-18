export type SiteThemeName = "default" | "nativity";

export interface SiteThemeConfig {
  name: SiteThemeName;
  primaryMain: string;
  primaryHover: string;
  secondaryMain: string;
  secondaryHover: string;
  navbarBg: string;
  navbarBorderBottom?: string;
  mobileNavBtnColor: string;
  heroImage: string;
  isNativity: boolean;
}

/**
 * Seasonal theme definitions.
 * To add a new liturgical theme in the future (e.g. "pascha", "lent"):
 * 1. Add its name to SiteThemeName above
 * 2. Add its color palette entry below
 * 3. Switch ACTIVE_THEME (or set NEXT_PUBLIC_SITE_THEME in Cloudflare Pages)
 */
export const THEMES: Record<SiteThemeName, SiteThemeConfig> = {
  default: {
    name: "default",
    primaryMain: "#2a446a",
    primaryHover: "#385b8f",
    secondaryMain: "#b0903d",
    secondaryHover: "#9e7e1b",
    navbarBg: "rgba(42, 68, 106, 0.5)",
    mobileNavBtnColor: "rgba(42, 68, 106, 0.2)",
    heroImage: "/images/hero_bg.webp",
    isNativity: false,
  },
  nativity: {
    name: "nativity",
    primaryMain: "#6e1419",
    primaryHover: "#8a1b21",
    secondaryMain: "#b0903d",
    secondaryHover: "#9e7e1b",
    navbarBg: "rgba(110, 20, 25, 0.78)",
    navbarBorderBottom: "1px solid rgba(176, 144, 61, 0.55)",
    mobileNavBtnColor: "rgba(110, 20, 25, 0.2)",
    heroImage: "/images/hero_bg_nativity.webp",
    isNativity: true,
  },
};

/**
 * ACTIVE SITE THEME
 * Change this single value ("default" | "nativity") to switch themes.
 * Can also be overridden at build time with NEXT_PUBLIC_SITE_THEME.
 */
const DEFAULT_ACTIVE_THEME: SiteThemeName = "nativity";

const envTheme = process.env.NEXT_PUBLIC_SITE_THEME as SiteThemeName | undefined;

export const ACTIVE_THEME: SiteThemeName =
  envTheme && envTheme in THEMES ? envTheme : DEFAULT_ACTIVE_THEME;

export const currentTheme: SiteThemeConfig = THEMES[ACTIVE_THEME];
