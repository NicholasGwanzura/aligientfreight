"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";
import {
  Plane,
  Ship,
  Truck,
  FileCheck,
  Boxes,
  ThermometerSnowflake,
  Landmark,
  Route,
  ChevronsRight,
} from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";

const services = [
  {
    icon: Plane,
    title: "Air Freight",
    description:
      "Time-critical cargo delivered via strategic air partnerships across major African and international hubs.",
  },
  {
    icon: Ship,
    title: "Ocean Freight",
    description:
      "FCL and LCL solutions through key ports, optimized for cost and transit time balance.",
  },
  {
    icon: Truck,
    title: "Road Freight",
    description:
      "Cross-border road networks connecting SADC markets with seamless documentation.",
  },
  {
    icon: FileCheck,
    title: "Customs Clearance",
    description:
      "Expert brokerage ensuring compliance, speed, and minimal duty exposure.",
  },
  {
    icon: Boxes,
    title: "Project Cargo",
    href: "#project-cargo",
    description:
      "Heavy lift, oversized, and complex project logistics for infrastructure and mining.",
  },
  {
    icon: ThermometerSnowflake,
    title: "Cold Chain Logistics",
    description:
      "Temperature-controlled supply chains for pharmaceuticals and perishables.",
  },
  {
    icon: Landmark,
    title: "Trade Finance",
    href: "#trade-finance",
    description:
      "Working capital solutions that unlock trade potential and cash flow.",
  },
  {
    icon: Route,
    title: "Corridor Management",
    href: "#corridors",
    description:
      "End-to-end corridor optimization integrating route, border, and inland strategy.",
  },
];

export default function ServicesSection() {
  return (
    <SectionWrapper
      id="services"
      className="bg-[#F4F8FB] py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Our services"
          title="Comprehensive Freight Solutions"
          description="From air to ocean, road to rail, we orchestrate multi-modal logistics with operational precision."
        />

        {/* Featured Image Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 lg:mb-12"
        >
          <div className="relative h-[300px] w-full overflow-hidden rounded md:h-[400px] lg:h-[500px]">
            <Image
              src="/images/trucking_highway.webp"
              alt="Modern Trucking Fleet on Highway"
              fill
              sizes="(max-width: 1280px) 100vw, 1232px"
              className="object-cover"
            />
          </div>
          <p className="mt-2 text-sm text-[#526c7e]">Cross-border road network</p>
        </motion.div>

        {/* Services: one joined grid; each cell is a single link */}
        <div className="grid grid-cols-1 border-l border-t border-[#DCE6EC] sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            const href = service.href ?? "#contact";
            const label = service.href ? "Learn more" : "Request a quote";
            return (
              <div
                key={service.title}
                className="group relative flex gap-4 border-b border-r border-[#DCE6EC] bg-white p-6 transition-colors hover:bg-[#EAF3FA] sm:flex-col"
              >
                <Icon
                  className="h-[26px] w-[26px] shrink-0 text-[#2B78B8] transition-colors group-hover:text-[#245F8F]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mb-4 text-[15px] leading-[1.55] text-[#526c7e]">
                    {service.description}
                  </p>
                  <a
                    href={href}
                    aria-label={`${label}: ${service.title}`}
                    className="link-next mt-auto self-start py-1 after:absolute after:inset-0"
                  >
                    {label}
                    <ChevronsRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
