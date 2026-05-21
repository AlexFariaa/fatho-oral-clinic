'use client';

import { motion } from "framer-motion";
import GoldDivider from "@/components/ui/GoldDivider";

interface SectionTitleProps {
  supertitle?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  showDivider?: boolean;
  className?: string;
  supertitleClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

export default function SectionTitle({
  supertitle,
  title,
  subtitle,
  align = "left",
  showDivider = true,
  className = "",
  supertitleClassName = "",
  titleClassName = "",
  subtitleClassName = ""
}: SectionTitleProps) {
  const alignmentClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 ${alignmentClass} ${className}`}>
      {supertitle ? (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.5 }}
          className={`font-body text-xs uppercase tracking-[0.35em] text-gold ${supertitleClassName}`}
        >
          {supertitle}
        </motion.p>
      ) : null}

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.55, delay: 0.05 }}
        className={`font-display text-display-lg text-charcoal heading-display ${titleClassName}`}
      >
        {title}
      </motion.h2>

      {subtitle ? (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className={`max-w-2xl font-body text-base text-slate ${subtitleClassName}`}
        >
          {subtitle}
        </motion.p>
      ) : null}

      {showDivider ? <GoldDivider variant={align === "center" ? "centered" : "full"} className="mt-2" /> : null}
    </div>
  );
}
