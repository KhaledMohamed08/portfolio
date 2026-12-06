export interface Service {
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const SERVICES: Service[] = [
  {
    title: "Web & API Development",
    description:
      "Full-stack web applications and backend APIs, from admin dashboards and SaaS platforms to ordering and booking systems.",
    icon: "</>",
    features: [
      "Laravel, Node.js & NestJS backends",
      "REST & GraphQL APIs",
      "Next.js, React & Vue frontends",
      "Real-time features with Socket.IO",
    ],
  },
  {
    title: "Mobile App Development",
    description:
      "Cross-platform mobile apps for iOS and Android from a single codebase, connected to your backend and ready for the stores.",
    icon: "📱",
    features: [
      "React Native apps for iOS & Android",
      "Push notifications",
      "Offline-first apps that sync when back online",
      "App Store & Google Play deployment",
    ],
  },
  {
    title: "Third-Party Integrations",
    description:
      "Connecting your platform to the systems your business already runs on, so data syncs automatically instead of by hand.",
    icon: "⇄",
    features: [
      "ERPs: Odoo, Qoyod, Daftra",
      "Payments: Paymob, Tabby",
      "Delivery & e-commerce: Talabat (UrbanPiper), Zid, Magento",
      "Webhooks & two-way data sync",
    ],
  },
  {
    title: "DevOps & Deployment",
    description:
      "Reliable deployments and infrastructure, from a single VPS to Kubernetes, with CI/CD pipelines that ship every change safely.",
    icon: "☁",
    features: [
      "Docker & Kubernetes",
      "CI/CD with GitHub Actions",
      "Coolify & Laravel Forge",
      "AWS & Hetzner servers",
    ],
  },
  {
    title: "Monitoring & Server Migration",
    description:
      "Visibility into how your apps behave in production, and safe moves between hosting providers.",
    icon: "◇",
    features: [
      "Grafana & Loki dashboards and logs",
      "Error tracking with Sentry & Laravel Nightwatch",
      "Server migrations (AWS to Hetzner)",
      "Load testing with k6",
    ],
  },
  {
    title: "Technical Consulting",
    description:
      "A second pair of eyes on your system before it becomes expensive to change.",
    icon: "◆",
    features: [
      "Architecture & code reviews",
      "Performance audits",
      "Tech stack selection",
      "Migration planning",
    ],
  },
  {
    title: "UI/UX Design",
    description:
      "Interfaces that are easy to use and ready to build, designed before a single line of code is written.",
    icon: "◐",
    features: [
      "Wireframes & interactive prototypes",
      "Web & mobile app UI",
      "Design systems & reusable components",
      "Redesigns of existing products",
    ],
  },
  {
    title: "SEO",
    description:
      "Making your site easy for search engines to find, crawl, and rank, so the right customers reach you.",
    icon: "⌕",
    features: [
      "Technical SEO audits",
      "On-page SEO & metadata",
      "Site speed & Core Web Vitals",
      "Structured data & sitemaps",
    ],
  },
];
