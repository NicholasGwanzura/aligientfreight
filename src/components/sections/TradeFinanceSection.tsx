"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Check, ChevronsRight } from "lucide-react";

const features = [
  "Import financing with cargo collateralization",
  "Documentary credit and letter of credit services",
  "Supply chain finance for extended payment terms",
  "FX hedging and currency risk management",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const dashboardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const, delay: 0.4 },
  },
};

export default function TradeFinanceSection() {
  return (
    <section id="trade-finance" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Trade finance"
          title="Capital That Moves With Your Cargo"
          description="Cargo-backed trade finance that turns supply chain velocity into working capital."
        />

        {/* Two-column layout */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left column - text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.p
              variants={itemVariants}
              className="mb-8 text-lg leading-relaxed text-[#526c7e]"
            >
              Trade shouldn&apos;t wait for cash flow. Our integrated trade
              finance solutions bridge the gap between shipment and settlement,
              enabling continuous commercial flow across African markets.
            </motion.p>

            <ul className="space-y-4">
              {features.map((feature) => (
                <motion.li
                  key={feature}
                  variants={itemVariants}
                  className="flex items-start gap-3"
                >
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#2B78B8]" strokeWidth={2} aria-hidden="true" />
                  <span className="text-base text-[#526c7e]">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right column - dashboard mockup */}
          <motion.div
            variants={dashboardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative min-w-0"
          >
            <div className="overflow-hidden rounded border border-[#DCE6EC] bg-[#F4F8FB]">
              {/* Dashboard header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE6EC] px-4 py-4 sm:px-6">
                <span className="text-sm font-semibold text-foreground">
                  Agilent Trade Finance
                </span>
                <span className="text-xs text-[#526c7e]">Illustrative example</span>
              </div>

              <div className="p-4 sm:p-6">
                {/* Trade flow diagram */}
                <div className="mb-6 rounded bg-white p-4">
                  <p className="mb-3 text-sm font-semibold text-[#526c7e]">
                    Trade flow
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-center">
                      <div className="mx-auto mb-1.5 flex h-9 w-9 items-center justify-center rounded bg-[#EAF3FA]">
                        <span className="text-xs font-bold text-foreground">
                          S
                        </span>
                      </div>
                      <span className="text-xs text-[#526c7e]">Supplier</span>
                    </div>
                    <div className="mx-2 flex flex-1 items-center gap-1">
                      <div className="h-px flex-1 bg-[#DCE6EC]" />
                      <ChevronsRight className="h-4 w-4 text-[#2B78B8]" aria-hidden="true" />
                      <div className="h-px flex-1 bg-[#DCE6EC]" />
                    </div>
                    <div className="text-center">
                      <div className="mx-auto mb-1.5 flex h-9 w-9 items-center justify-center rounded bg-[#EAF3FA] ring-1 ring-[#2B78B8]/40">
                        <span className="text-xs font-bold text-foreground">
                          A
                        </span>
                      </div>
                      <span className="text-xs text-[#526c7e]">Agilent</span>
                    </div>
                    <div className="mx-2 flex flex-1 items-center gap-1">
                      <div className="h-px flex-1 bg-[#DCE6EC]" />
                      <ChevronsRight className="h-4 w-4 text-[#2B78B8]" aria-hidden="true" />
                      <div className="h-px flex-1 bg-[#DCE6EC]" />
                    </div>
                    <div className="text-center">
                      <div className="mx-auto mb-1.5 flex h-9 w-9 items-center justify-center rounded bg-[#EAF3FA]">
                        <span className="text-xs font-bold text-foreground">
                          B
                        </span>
                      </div>
                      <span className="text-xs text-[#526c7e]">Buyer</span>
                    </div>
                  </div>
                </div>

                {/* Finance metrics */}
                <div className="mb-6 grid grid-cols-3 gap-3">
                  <div className="rounded bg-white p-2 sm:p-3 border border-[#DCE6EC]">
                    <p className="text-[11px] text-[#526c7e]">
                      Approved limit
                    </p>
                    <p className="mt-1 text-lg font-bold text-foreground">$2.5M</p>
                  </div>
                  <div className="rounded bg-white p-2 sm:p-3 border border-[#DCE6EC]">
                    <p className="text-[11px] text-[#526c7e]">
                      Active facilities
                    </p>
                    <p className="mt-1 text-lg font-bold text-foreground">12</p>
                  </div>
                  <div className="rounded bg-white p-2 sm:p-3 border border-[#DCE6EC]">
                    <p className="text-[11px] text-[#526c7e]">
                      Avg processing
                    </p>
                    <p className="mt-1 text-lg font-bold text-[#245F8F]">
                      48hrs
                    </p>
                  </div>
                </div>

                {/* Bar chart */}
                <div className="mb-6">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-[#526c7e]">
                      Trade volume (Q1-Q4)
                    </p>
                  </div>
                  <div className="flex items-end gap-3">
                    {[
                      { label: "Q1", value: 42, color: "bg-[#9CC3E2]" },
                      { label: "Q2", value: 58, color: "bg-[#6AA3D0]" },
                      { label: "Q3", value: 76, color: "bg-[#2B78B8]" },
                      { label: "Q4", value: 92, color: "bg-[#245F8F]" },
                    ].map((bar) => (
                      <div key={bar.label} className="flex flex-1 flex-col items-center gap-1.5">
                        <div className="w-full">
                          <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: `${bar.value * 0.8}px` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.8,
                              delay: 0.6,
                              ease: [0.25, 0.1, 0.25, 1] as const,
                            }}
                            className={`w-full ${bar.color}`}
                          />
                        </div>
                        <span className="text-[11px] text-[#526c7e]">
                          {bar.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Active trades status */}
                <div className="rounded bg-white p-2 sm:p-3 border border-[#DCE6EC]">
                  <p className="mb-2 text-sm font-semibold text-[#526c7e]">
                    Active trades
                  </p>
                  <div className="space-y-2">
                    {[
                      { id: "TF-2024-0892", desc: "Pharma Import, RSA", amt: "$450K" },
                      { id: "TF-2024-0891", desc: "Mining Equipment, DRC", amt: "$1.2M" },
                      { id: "TF-2024-0890", desc: "Agri Export, Zambia", amt: "$280K" },
                    ].map((trade) => (
                      <div
                        key={trade.id}
                        className="flex items-center justify-between rounded px-2 py-1.5 hover:bg-[#F4F8FB]"
                      >
                        <div className="flex items-center gap-2.5">
                          <div>
                            <p className="text-xs font-medium text-foreground">
                              {trade.id}
                            </p>
                            <p className="text-[11px] text-[#526c7e]">
                              {trade.desc}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-[#245F8F]">
                          {trade.amt}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
