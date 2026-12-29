"use client";

import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { useRef } from "react";
import { Check } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";

interface Corridor {
  id: string;
  name: string;
  route: string[];
  stats: { label: string; value: string }[];
  features: string[];
}

const corridors: Corridor[] = [
  {
    id: "durban",
    name: "Durban corridor",
    route: ["Durban", "Johannesburg", "Harare", "Lusaka"],
    stats: [
      { label: "Transit time", value: "5 to 7 days" },
      { label: "Border crossings", value: "2" },
      { label: "Distance", value: "About 2,200 km" },
    ],
    features: ["Real-time tracking", "Pre-clearance", "Dedicated fleet"],
  },
  {
    id: "beira",
    name: "Beira corridor",
    route: ["Beira", "Mutare", "Harare", "Lusaka"],
    stats: [
      { label: "Transit time", value: "4 to 6 days" },
      { label: "Border crossings", value: "2" },
      { label: "Distance", value: "About 1,100 km" },
    ],
    features: ["Port coordination", "Border pre-clearance", "Cold chain capable"],
  },
  {
    id: "walvis",
    name: "Walvis Bay corridor",
    route: ["Walvis Bay", "Windhoek", "Gaborone", "Johannesburg"],
    stats: [
      { label: "Transit time", value: "6 to 8 days" },
      { label: "Border crossings", value: "2" },
      { label: "Distance", value: "About 1,800 km" },
    ],
    features: ["Alternative route", "Mining logistics", "Project cargo ready"],
  },
];

function CorridorRoute({ route }: { route: string[] }) {
  return (
    <motion.ol initial="hidden" whileInView="shown" viewport={{ once: true }} className="relative">
      {/* Spans from the centre of the first dot to the centre of the last (rows are h-9) */}
      <motion.li
        aria-hidden="true"
        role="presentation"
        variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1 } }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        className="absolute bottom-[18px] left-[5px] top-[18px] w-0.5 origin-top bg-[#2B78B8] motion-reduce:transform-none!"
      />
      {route.map((city, i) => {
        const isEnd = i === 0 || i === route.length - 1;
        return (
          <li key={city} className="relative flex h-9 items-center gap-3">
            <span
              aria-hidden="true"
              className={`h-3 w-3 rounded-full shrink-0 ${isEnd ? "bg-[#2B78B8]" : "border-2 border-[#2B78B8] bg-white"}`}
            />
            <span className={`text-sm ${isEnd ? "font-semibold text-foreground" : "text-[#526c7e]"}`}>
              {city}
            </span>
          </li>
        );
      })}
    </motion.ol>
  );
}

function CorridorCard({ corridor, index }: { corridor: Corridor; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
      className="row-span-4 grid grid-rows-subgrid gap-y-5 rounded border border-t-4 border-[#DCE6EC] border-t-[#2B78B8] bg-white p-4 lg:p-6"
    >
      <h3 className="font-heading text-xl font-bold text-foreground">{corridor.name}</h3>

      <CorridorRoute route={corridor.route} />

      <dl className="divide-y divide-[#DCE6EC] border-y border-[#DCE6EC]">
        {corridor.stats.map((stat) => (
          <div key={stat.label} className="flex items-center justify-between gap-2 py-2.5 text-sm">
            <dt className="text-[#526c7e]">{stat.label}</dt>
            <dd className="whitespace-nowrap text-right font-semibold tabular-nums text-foreground">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="space-y-2">
        {corridor.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-[#526c7e]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2B78B8]" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function DashboardWidget({
  label,
  value,
  suffix,
  delay,
  bars,
}: {
  label: string;
  value: number;
  suffix: string;
  delay: number;
  bars?: number[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className="rounded bg-white border border-[#DCE6EC] p-5"
    >
      <p className="text-sm text-[#526c7e] mb-2">{label}</p>
      <div className="flex items-baseline gap-1">
        <AnimatedCounter end={value} suffix={suffix} className="text-3xl font-heading font-bold text-foreground" />
      </div>
      {bars && (
        <div className="flex items-end gap-1 mt-3 h-8">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 bg-[#2B78B8]"
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: delay + 0.3 + i * 0.08, ease: "easeOut" as const }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function CorridorSection() {
  const dashboardRef = useRef<HTMLDivElement>(null);
  const isDashboardInView = useInView(dashboardRef, { once: true, margin: "-60px" });

  return (
    <section id="corridors" className="bg-[#F4F8FB] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Corridor intelligence"
          title="We Control Africa's Trade Arteries"
          description="Strategic corridor management that transforms border delays into competitive advantage."
        />

        {/* Corridor cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {corridors.map((corridor, index) => (
            <CorridorCard key={corridor.id} corridor={corridor} index={index} />
          ))}
        </div>

        {/* Intelligence Dashboard */}
        <motion.div
          ref={dashboardRef}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-10 lg:mt-12 rounded bg-white border border-[#DCE6EC] p-4 sm:p-6 lg:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-foreground">
              Corridor intelligence dashboard
            </h3>
            <span className="text-xs text-[#526c7e]">Illustrative example</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <DashboardWidget
              label="Active shipments"
              value={47}
              suffix=""
              delay={0.1}
              bars={[35, 55, 42, 68, 52, 78, 65, 88, 72, 95, 80, 60]}
            />
            <DashboardWidget
              label="Avg border delay"
              value={2}
              suffix=".3 hrs"
              delay={0.25}
              bars={[80, 65, 45, 30, 25, 35, 28, 22, 18, 25, 20, 15]}
            />
            <DashboardWidget
              label="Corridor utilization"
              value={87}
              suffix="%"
              delay={0.4}
              bars={[40, 50, 55, 60, 65, 70, 72, 75, 78, 82, 85, 87]}
            />
          </div>

          {/* Mini activity rows */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {[
              { label: "Durban Corridor", load: "92%" },
              { label: "Beira Corridor", load: "78%" },
              { label: "Walvis Bay", load: "65%" },
              { label: "Dar es Salaam", load: "54%" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                animate={isDashboardInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                className="flex items-center justify-between gap-2 rounded bg-white border border-[#DCE6EC] px-4 py-3"
              >
                <span className="text-xs text-[#526c7e]">{item.label}</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 bg-[#DCE6EC] overflow-hidden">
                    <motion.div
                      className="h-full bg-[#2B78B8]"
                      initial={{ width: 0 }}
                      animate={isDashboardInView ? { width: `${parseInt(item.load)}%` } : {}}
                      transition={{ duration: 1, delay: 0.8 + i * 0.15, ease: "easeOut" as const }}
                    />
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-foreground w-8 text-right">{item.load}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
