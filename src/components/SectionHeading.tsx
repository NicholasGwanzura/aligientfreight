"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export default function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn("mb-10 max-w-3xl lg:mb-12", className)}
    >
      <p className="mb-4 text-sm font-semibold text-[#245F8F]">{eyebrow}</p>
      <h2 className="text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-foreground md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 max-w-2xl text-lg text-[#526c7e]">{description}</p>}
    </motion.div>
  );
}
