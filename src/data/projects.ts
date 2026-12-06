export interface Project {
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    title: "El Abd Call-Center App",
    description:
      "Built end to end for one of Egypt's best-known confectionery chains: a Magento GraphQL module with a Next.js frontend that lets call-center agents create orders and track orders from every channel.",
    tech: ["Next.js", "Magento", "GraphQL"],
  },
  {
    title: "El Abd Delivery Management System",
    description:
      "Building the full backend of a delivery system that receives ready orders from Magento, assigns them to available drivers, and tracks each driver's orders and delivery status.",
    tech: ["Laravel", "Magento"],
  },
  {
    title: "El Abd Talabat & Payments Integration",
    description:
      "Integrated UrbanPiper to sync El Abd's menu to Talabat and receive Talabat orders, plus Paymob for online payments.",
    tech: ["UrbanPiper", "Talabat", "Paymob", "Webhooks"],
  },
  {
    title: "Odoo Integration for an Invoicing SaaS",
    description:
      "Owned the Odoo integration end to end for a Saudi invoicing SaaS marketplace, building two-way invoice sync that removed manual data entry for merchants. One of 6+ integrations I built there, alongside Qoyod, Daftra, Zid and loyalty-points platforms.",
    tech: ["Odoo", "Qoyod", "Daftra", "Zid"],
  },
  {
    title: "AWS to Hetzner Migration Tool",
    description:
      "Built a CLI tool that automated migrating 90+ client projects from AWS to Hetzner, with servers managed through Laravel Forge.",
    tech: ["CLI", "AWS", "Hetzner", "Laravel Forge", "Linux"],
  },
  {
    title: "Real-Estate Auction Platform",
    description:
      "Built the entire backend solo: auction management, bid processing, automatic auction closing, and live bidding through a shared Socket.IO service that pushes bid updates to every participant in real time.",
    tech: ["Socket.IO", "Real-time"],
  },
  {
    title: "Sonic: Scooter Rental App",
    description:
      "Developed backend APIs in a team building a live scooter-rental app, integrating real-time location data from IoT tracking devices on the scooters.",
    tech: ["REST APIs", "IoT"],
  },
];
