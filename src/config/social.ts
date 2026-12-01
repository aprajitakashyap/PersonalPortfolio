export interface SocialItem {
  name: string;
  url: string;
  icon?: string;
}

export const socialConfig = {
  links: [
    {
      name: "GitHub",
      url: "https://github.com/aprajitakashyap",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/aprajitakashyap",
    },
    {
      name: "Email",
      url: "mailto:aprajitaworks@gmail.com",
    },
  ] satisfies SocialItem[],
};
