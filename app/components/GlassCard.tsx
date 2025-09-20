import { ReactNode } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

export default function GlassCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -12 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={clsx("glass-card", className)}
    >
      {children}
    </motion.div>
  );
}
