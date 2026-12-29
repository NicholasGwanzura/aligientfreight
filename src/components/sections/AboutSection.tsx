"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";
import SectionWrapper from "@/components/SectionWrapper";
import AnimatedCounter from "@/components/AnimatedCounter";
import StatBand from "@/components/StatBand";

const stats = [
  { value: 15, suffix: "+", label: "Countries served" },
  { value: 500, suffix: "+", label: "Projects delivered" },
  { value: 98.5, suffix: "%", label: "Customs clearance rate" },
  { value: null, suffix: "", label: "Operations center", text: "24/7" },
];

export default function AboutSection() {
  return (
    <SectionWrapper id="about" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="About Agilent"
          title="Intelligent Corridor Management for African Trade"
          description="We don't just move cargo. We engineer trade corridors."
        />

        {/* Two Column */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left Column - 60% */}
          <div className="lg:w-3/5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 text-[#526c7e] text-base md:text-lg leading-relaxed mb-12"
            >
              <p>
                Agilent Freight operates at the intersection of logistics
                intelligence and African trade infrastructure. We manage complex
                cargo movements across Southern Africa&apos;s most critical trade
                corridors, providing end-to-end accountability that transforms
                supply chains into competitive advantages.
              </p>
              <p>
                Our corridor intelligence platform integrates real-time tracking,
                border coordination, and transit optimization to ensure your
                cargo moves with precision, predictability, and speed.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <StatBand
                stats={stats.map((stat) => ({
                  label: stat.label,
                  value: stat.text ?? <AnimatedCounter end={stat.value!} suffix={stat.suffix} />,
                }))}
              />
            </motion.div>
          </div>

          {/* Right Column - 40% Corridor Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col lg:w-2/5"
          >
            <div className="relative aspect-[4/5] min-h-[400px] flex-1 overflow-hidden rounded bg-[#F4F8FB] lg:aspect-auto">
              <Image
                src="/images/cargo_ship_port.webp"
                alt="Modern Cargo Ship at Port"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <p className="mt-2 text-sm text-[#526c7e]">Port operations</p>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
