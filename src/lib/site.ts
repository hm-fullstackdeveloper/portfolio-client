/**
 * Single source of truth for the portfolio's profile data and navigation.
 * Shared by the Navbar and the Footer so both always stay in sync.
 */

export const SITE = {
  /** Brand shown in the navbar. */
  brand: "Tariqul",
  name: "Tariqul Islam Howlader",
  title: "Full-Stack Web Developer",
  email: "hmtarek004@gmail.com",
  /** Display format, as written locally. */
  phone: "01917080001",
  /** International format used by the `tel:` link. */
  phoneHref: "tel:+8801917080001",
  location: "Barishal, Bangladesh",
  github: "https://github.com/hm-fullstackdeveloper",
  linkedin: "https://www.linkedin.com/in/tariqulislamhawlader/",
} as const;

/**
 * In-page section anchors.
 *
 * Each link matches a section `id` rendered on the home page
 * (e.g. `<section id="about">`), so they work as in-page navigation.
 */
export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;
