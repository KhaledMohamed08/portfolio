export interface CVExperience {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface CVEducation {
  degree: string;
  school: string;
  period: string;
}

export interface CVSection {
  title: string;
  items: string[];
}

export interface CVData {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  experience: CVExperience[];
  education: CVEducation[];
  sections?: CVSection[];
  pdfPath: string;
}

export const CV: CVData = {
  name: "Khaled Mohamed",
  title: "Software Engineer",
  email: "hello@khaledmohamed.com",
  phone: "+20 150 563 8564",
  location: "Cairo, Egypt · Open to Relocation & Remote",
  summary:
    "Software Engineer with 3+ years building backend systems, integrations, and full-stack apps for clients in Egypt and Saudi Arabia. Works across Laravel, Node.js, Magento, and Next.js, connecting platforms to ERPs, payment gateways, and delivery apps.",
  experience: [
    {
      role: "Software Engineer",
      company: "MMD · Cairo, Egypt",
      period: "May 2026 — Present",
      highlights: [
        "Deliver full-stack systems end to end, from database design to deployment, for clients including AXA, Memaar Al Morshedy, Plan P, and El Abd.",
        "Built a CLI tool that automated migrating 90+ client projects from AWS to Hetzner, managed via Laravel Forge.",
      ],
    },
    {
      role: "Backend Developer",
      company: "Retm · Saudi Arabia (Remote)",
      period: "Feb 2024 — Feb 2026",
      highlights: [
        "Built 6+ integrations for an invoicing SaaS marketplace, connecting merchants to ERPs (Odoo, Qoyod, Daftra), Zid, and loyalty-points platforms.",
        "Owned the Odoo integration end to end, building two-way invoice sync that eliminated manual data entry for merchants.",
      ],
    },
    {
      role: "Backend Developer",
      company: "MagdSoft · Cairo, Egypt",
      period: "May 2023 — Jul 2024",
      highlights: [
        "Delivered 10+ client apps (scooter rental, e-learning, dropshipping, real-estate auctions), designing database schemas and REST APIs.",
        "Built a standalone Socket.IO service shared across client apps to push real-time events, alongside Firebase push notifications.",
        "Built Laravel Blade admin dashboards and integrated payment gateways and shipping providers.",
      ],
    },
  ],
  education: [
    {
      degree: "Full Stack Web Development Track (PHP/Laravel)",
      school: "Information Technology Institute (ITI)",
      period: "Nov 2022 — Mar 2023",
    },
    {
      degree: "Bachelor of Laws (LL.B.)",
      school: "Sohag University",
      period: "2016 — 2020",
    },
  ],
  sections: [
    {
      title: "Skills",
      items: [
        "Back End: PHP, Laravel, Magento, Node.js, Express.js, NestJS, REST APIs, GraphQL, Socket.IO",
        "Front End: JavaScript, TypeScript, Next.js, React, React Native, Vue.js, Astro, Alpine.js, Tailwind CSS, shadcn/ui",
        "Integrations: Odoo, Paymob, Tabby, UrbanPiper, Firebase, Webhooks",
        "Databases: MySQL, PostgreSQL, Redis, MongoDB, OpenSearch, Meilisearch",
        "DevOps & Monitoring: Docker, Kubernetes, GitHub Actions, Coolify, Laravel Forge, AWS, Hetzner, Grafana, Loki, Sentry",
        "Testing: Unit, Integration, Smoke, Load (k6)",
      ],
    },
    {
      title: "Languages",
      items: ["Arabic (Native)", "English (Professional working proficiency)"],
    },
  ],
  pdfPath: "/pdf/Khaled_Mohamed_CV.pdf",
};

export function cvToMarkdown(cv: CVData): string {
  const lines: string[] = [];

  lines.push(`# ${cv.name}`);
  lines.push("");
  lines.push(`**${cv.title}**`);
  lines.push("");
  lines.push(`${cv.email} | ${cv.phone} | ${cv.location}`);
  lines.push("");
  lines.push("---");
  lines.push("");
  lines.push(cv.summary);
  lines.push("");

  lines.push("## Experience");
  lines.push("");

  for (const exp of cv.experience) {
    lines.push(`### ${exp.role} — ${exp.company}`);
    lines.push(`*${exp.period}*`);
    lines.push("");
    for (const h of exp.highlights) {
      lines.push(`- ${h}`);
    }
    lines.push("");
  }

  lines.push("## Education");
  lines.push("");

  for (const edu of cv.education) {
    lines.push(`### ${edu.degree} — ${edu.school}`);
    lines.push(`*${edu.period}*`);
    lines.push("");
  }

  if (cv.sections) {
    for (const section of cv.sections) {
      lines.push(`## ${section.title}`);
      lines.push("");
      for (const item of section.items) {
        lines.push(`- ${item}`);
      }
      lines.push("");
    }
  }

  return lines.join("\n");
}
