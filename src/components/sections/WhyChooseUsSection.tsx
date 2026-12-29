"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";

const features = [
  {
    title: "Industry Experience",
    description:
      "Deep expertise navigating African trade regulations, border protocols, and corridor dynamics.",
  },
  {
    title: "Corridor Intelligence",
    description:
      "Real-time corridor monitoring with predictive delay forecasting and alternative routing.",
  },
  {
    title: "End-to-End Accountability",
    description:
      "Single point of accountability from origin to destination. No finger-pointing.",
  },
  {
    title: "Proactive Operations",
    description:
      "We solve problems before they reach your inbox. Exception management, not exception reporting.",
  },
  {
    title: "Regional Network",
    description:
      "Partnerships across 15+ countries with deep local expertise and relationships.",
  },
  {
    title: "Specialized Cargo Expertise",
    description:
      "From pharmaceuticals to mining equipment, we understand cargo-specific requirements.",
  },
  {
    title: "Trade Finance Integration",
    description:
      "Finance and logistics in one ecosystem. Reduced friction, faster cash conversion.",
  },
  {
    title: "Operational Reliability",
    description:
      "Clear schedules, SLA commitments and real-time visibility from collection to delivery.",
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
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export default function WhyChooseUsSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header and Image Split */}
        <div className="mb-10 lg:mb-12 flex flex-col lg:flex-row gap-10 lg:gap-12 items-center">
          <SectionHeading
            eyebrow="Why Agilent"
            title="Built for Africa's Logistics Complexity"
            description="We don't just understand African logistics. We've engineered solutions specifically for its challenges."
            className="mb-0 lg:mb-0 lg:w-1/2"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:w-1/2 w-full relative h-[300px] lg:h-[400px] rounded overflow-hidden"
          >
            <Image
              src="/images/warehouse_interior.webp"
              alt="High-tech Logistics Warehouse"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Feature cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={cardVariants}>
              <div className="mb-4 h-0.5 w-7 bg-[#2B78B8]" aria-hidden="true" />
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#526c7e]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
