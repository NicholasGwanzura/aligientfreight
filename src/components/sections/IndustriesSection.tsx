"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import {
  Pickaxe,
  Sprout,
  Factory,
  ShoppingCart,
  HardHat,
  Cog,
  Zap,
  Package,
} from "lucide-react";

const industries = [
  {
    icon: Pickaxe,
    title: "Mining",
    description:
      "Explosives, equipment, and concentrate logistics for surface and underground operations.",
  },
  {
    icon: Sprout,
    title: "Agriculture",
    description:
      "Seed, fertilizer, and commodity export logistics with seasonal surge capacity.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Just-in-time component delivery and finished goods distribution across SADC.",
  },
  {
    icon: ShoppingCart,
    title: "Retail",
    description:
      "High-velocity replenishment and seasonal peak management for modern retail.",
  },
  {
    icon: HardHat,
    title: "Construction",
    description:
      "Materials, equipment, and modular component logistics for infrastructure projects.",
  },
  {
    icon: Cog,
    title: "Industrial",
    description:
      "Spare parts, raw materials, and finished product logistics for heavy industry.",
  },
  {
    icon: Zap,
    title: "Energy",
    description:
      "Renewable components, fossil fuel logistics, and power infrastructure cargo.",
  },
  {
    icon: Package,
    title: "FMCG",
    description:
      "Temperature-controlled distribution and rapid replenishment for consumer goods.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function IndustriesSection() {
  return (
    <section id="industries" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Industries served"
          title="Sector-Specific Logistics Intelligence"
          description="Every industry has unique cargo requirements. We've built specialized capabilities for Africa's key sectors."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 xl:grid-cols-4"
        >
          {industries.map((industry) => (
            <motion.div
              key={industry.title}
              variants={cardVariants}
              className="flex gap-4 border-t border-[#DCE6EC] pt-5"
            >
              <industry.icon className="h-[26px] w-[26px] shrink-0 text-[#2B78B8]" strokeWidth={1.5} aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="mb-1 font-heading text-lg font-semibold text-foreground">
                  {industry.title}
                </h3>
                <p className="text-[15px] leading-[1.55] text-[#526c7e]">
                  {industry.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
