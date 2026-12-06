function env(key: string, fallback: string): string {
  return (import.meta.env[key] as string | undefined) ?? fallback;
}

export const CONFIG = {
  name: env("PUBLIC_SITE_USER_NAME", "Khaled Mohamed"),
  title: env("PUBLIC_SITE_USER_TITLE", "Software Engineer"),
  description: env(
    "PUBLIC_SITE_DESCRIPTION",
    "Cairo-based software engineer building backend systems, integrations, and full-stack apps. Available for full-time, remote, and freelance work.",
  ),
  domain: env("PUBLIC_SITE_DOMAIN", "khaledmohamed.com"),
  email: env("PUBLIC_EMAIL", "hello@khaledmohamed.com"),
  phone: env("PUBLIC_PHONE", "+201505638564"),
  whatsapp: env("PUBLIC_WHATSAPP", "201505638564"),

  social: [
    {
      platform: "github",
      label: "GitHub",
      ariaLabel: "Visit GitHub profile",
      url: env("PUBLIC_GITHUB_URL", "https://github.com/KhaledMohamed08"),
      username: env("PUBLIC_GITHUB_USERNAME", "@KhaledMohamed08"),
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      ariaLabel: "Visit LinkedIn profile",
      url: env("PUBLIC_LINKEDIN_URL", "https://www.linkedin.com/in/khaled-mohamed08"),
      username: env("PUBLIC_LINKEDIN_USERNAME", "/in/khaled-mohamed08"),
    },
    {
      platform: "email",
      label: "Email",
      ariaLabel: "Send an email",
      url: `mailto:${env("PUBLIC_EMAIL", "hello@khaledmohamed.com")}`,
      username: env("PUBLIC_EMAIL_USERNAME", "hello@khaledmohamed.com"),
    },
    {
      platform: "phone",
      label: "Phone",
      ariaLabel: "Call via phone",
      url: `tel:${env("PUBLIC_PHONE", "+201505638564")}`,
      username: env("PUBLIC_PHONE_USERNAME", "+20 150 563 8564"),
    },
    {
      platform: "whatsapp",
      label: "WhatsApp",
      ariaLabel: "Send a WhatsApp message",
      url: `https://wa.me/${env("PUBLIC_WHATSAPP_NUMBER", "201505638564")}`,
      username: env("PUBLIC_WHATSAPP_USERNAME", "+20 150 563 8564"),
    },
  ],
} as const;
