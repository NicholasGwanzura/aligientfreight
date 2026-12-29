"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import AnimatedCounter from "@/components/AnimatedCounter";
import StatBand from "@/components/StatBand";

const stats = [
  { value: 4, suffix: "", label: "Continents" },
  { value: 15, suffix: "+", label: "Countries" },
  { value: 50, suffix: "+", label: "Trade lanes" },
  { value: 12, suffix: "", label: "Strategic partners" },
];

export default function GlobalFootprintSection() {
  return (
    <section className="bg-[#F4F8FB] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Global footprint"
          title="Connected to Every Major Trade Lane"
          description="Strategic partnerships and agency networks spanning Africa, Asia, Europe, and the Americas."
        />

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
        >
          <StatBand
            stats={stats.map((stat) => ({
              label: stat.label,
              value: <AnimatedCounter end={stat.value} suffix={stat.suffix} />,
            }))}
          />
        </motion.div>
      </div>
    </section>
  );
}
