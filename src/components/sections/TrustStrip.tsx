"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowLeftRight, Truck, Link2 } from "lucide-react";

const metrics = [
  { icon: MapPin, title: "Regional coverage", subtitle: "Southern Africa & beyond" },
  { icon: ArrowLeftRight, title: "Cross-border operations", subtitle: "Seamless corridor management" },
  { icon: Truck, title: "Air, ocean and road", subtitle: "Multi-modal solutions" },
  { icon: Link2, title: "End-to-end logistics", subtitle: "Complete supply chain control" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export default function TrustStrip() {
  return (
    <section className="relative w-full border-b border-[#DCE6EC] bg-white">
      <motion.div
        className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.title}
              variants={itemVariants}
              className="flex items-start gap-4 border-t border-[#DCE6EC] px-6 py-5 first:border-t-0 sm:[&:nth-child(2)]:border-t-0 sm:even:border-l lg:border-l lg:border-t-0 lg:py-6 lg:first:border-l-0"
            >
              <Icon className="h-[26px] w-[26px] shrink-0 text-[#2B78B8]" strokeWidth={1.5} aria-hidden="true" />
              <div className="flex min-w-0 flex-col gap-0.5">
                <h3 className="text-base font-semibold leading-snug text-foreground">
                  {metric.title}
                </h3>
                <p className="text-sm text-[#526c7e]">{metric.subtitle}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
