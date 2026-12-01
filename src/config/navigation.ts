export interface NavItem {
  label: string;
  href: string;
}

export const navigationConfig = {
  mainNav: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Recognition", href: "#recognition" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
};
