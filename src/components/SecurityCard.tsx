import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SecurityCardProps {
  title: string;
  icon: ReactNode;
  variant: "vulnerable" | "secure";
  children: ReactNode;
}

const SecurityCard = ({ title, icon, variant, children }: SecurityCardProps) => {
  const isVulnerable = variant === "vulnerable";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={`relative rounded-xl border p-6 transition-all duration-300 overflow-hidden ${
        isVulnerable
          ? "border-destructive/40 bg-destructive/5 hover:shadow-[0_0_40px_hsl(0_72%_55%/0.15)]"
          : "border-primary/40 bg-primary/5 hover:shadow-[0_0_40px_hsl(142_72%_50%/0.15)]"
      }`}
    >
      {/* Glow accent line */}
      <div className={`absolute top-0 left-0 right-0 h-[2px] ${
        isVulnerable
          ? "bg-gradient-to-r from-transparent via-destructive/60 to-transparent"
          : "bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      }`} />

      <div className="flex items-center gap-3 mb-4">
        <motion.span 
          className={isVulnerable ? "text-destructive" : "text-primary"}
          whileHover={{ rotate: 12, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          {icon}
        </motion.span>
        <h3 className={`font-mono text-lg font-semibold ${
          isVulnerable ? "text-destructive text-glow-red" : "text-primary text-glow-green"
        }`}>
          {title}
        </h3>
      </div>
      {children}
    </motion.div>
  );
};

export default SecurityCard;
