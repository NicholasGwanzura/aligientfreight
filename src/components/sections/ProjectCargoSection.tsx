"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";
import { Pickaxe, Factory, Zap, Mountain, type LucideIcon } from "lucide-react";
import StatBand from "@/components/StatBand";

interface CargoCard {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const cargoCards: CargoCard[] = [
  {
    id: "mining",
    title: "Mining Equipment",
    description: "Heavy machinery mobilization for open-pit and underground operations.",
    icon: Pickaxe,
  },
  {
    id: "infrastructure",
    title: "Infrastructure Projects",
    description: "Bridge sections, construction modules, and civil engineering cargo.",
    icon: Factory,
  },
  {
    id: "power",
    title: "Power & Energy",
    description: "Turbines, transformers, and renewable energy components.",
    icon: Zap,
  },
  {
    id: "industrial",
    title: "Industrial Relocations",
    description: "Complete factory moves with precision sequencing.",
    icon: Mountain,
  },
];

const industrialStats = [
  { label: "Max load", value: "450", suffix: " Tons" },
  { label: "Lift height", value: "85", suffix: " Meters" },
  { label: "Specialist cargo types", value: "4", suffix: "" },
  { label: "Accountable team throughout", value: "1", suffix: "" },
];

function CargoRow({ card, index }: { card: CargoCard; index: number }) {
  const Icon = card.icon;
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex flex-1 items-center gap-5 py-6"
    >
      <Icon className="h-[26px] w-[26px] shrink-0 text-[#2B78B8]" strokeWidth={1.5} aria-hidden="true" />
      <div className="min-w-0">
        <h3 className="mb-1 font-heading text-lg font-semibold text-foreground">{card.title}</h3>
        <p className="text-[15px] leading-[1.55] text-[#526c7e]">{card.description}</p>
      </div>
    </motion.li>
  );
}

export default function ProjectCargoSection() {
  return (
    <section id="project-cargo" className="bg-[#F4F8FB] py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Project cargo"
          title="We Move What Others Cannot."
          description="From mining excavators to power plant turbines, we engineer the impossible into reality."
        />

        {/* Split Layout: Image on Left, list on Right */}
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          {/* Left Column - Featured Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full lg:w-1/2"
          >
            <div className="relative h-[400px] overflow-hidden rounded lg:h-[600px]">
              <Image
                src="/images/heavy_cargo.webp"
                alt="Heavy Industrial Cargo Transport"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-2 text-sm leading-5 text-[#526c7e]">Specialized fleet</p>
          </motion.div>

          {/* Right Column - rows fill the photo's height (mb-7 matches the caption) */}
          <ul className="flex w-full flex-col divide-y divide-[#DCE6EC] border-y border-[#DCE6EC] lg:mb-7 lg:w-1/2">
            {cargoCards.map((card, index) => (
              <CargoRow key={card.id} card={card} index={index} />
            ))}
          </ul>
        </div>

        {/* Industrial stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-10 lg:mt-12"
        >
          <StatBand
            stats={industrialStats.map((stat) => ({
              label: stat.label,
              value: `${stat.value}${stat.suffix}`,
            }))}
          />
        </motion.div>
      </div>
    </section>
  );
}
