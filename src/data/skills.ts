export const SKILLS: Record<string, string[]> = {
  Language: ["PHP", "JavaScript", "TypeScript"],
  Backend: ["Laravel", "Node.js", "Express", "NestJS", "Magento", "REST APIs", "GraphQL", "Socket.IO"],
  Frontend: ["Next.js", "React", "Vue.js", "Astro", "Alpine.js", "Tailwind CSS", "shadcn/ui", "Laravel Blade"],
  Mobile: ["React Native"],
  Integrations: ["Odoo", "Paymob", "Tabby", "UrbanPiper", "Firebase", "Webhooks"],
  Database: ["MySQL", "PostgreSQL", "Redis", "MongoDB", "OpenSearch", "Meilisearch"],
  DevOps: ["Docker", "Kubernetes", "GitHub Actions", "Coolify", "Laravel Forge", "AWS", "Hetzner", "Nginx", "Linux"],
  Monitoring: ["Grafana", "Loki", "Sentry", "Laravel Nightwatch"],
  Testing: ["Unit", "Integration", "Smoke", "Load (k6)"],
};

export const CATEGORY_ICONS: Record<string, string> = {
  Language: "{}",
  Backend: "</>",
  Frontend: "</>",
  Mobile: "📱",
  Integrations: "⇄",
  Database: "DB",
  DevOps: "⎈",
  Monitoring: "◉",
  Testing: "✓",
};
