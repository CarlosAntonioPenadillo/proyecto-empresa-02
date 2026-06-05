import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
  icon: React.ReactNode;
}

const StatCounter = ({ value, suffix = "", label, icon }: StatCounterProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1500;
          const steps = 40;
          const increment = value / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center p-6 rounded-xl border border-border bg-card"
    >
      <div className="text-primary mb-3 flex justify-center">{icon}</div>
      <div className="font-mono text-3xl font-bold text-foreground text-glow-green">
        {count}{suffix}
      </div>
      <div className="font-mono text-xs text-muted-foreground mt-2">{label}</div>
    </motion.div>
  );
};

export default StatCounter;
