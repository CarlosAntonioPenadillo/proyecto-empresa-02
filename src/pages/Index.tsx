import { motion } from "framer-motion";
import { Terminal, ChevronDown, ShieldAlert, Database, Globe, Lock, Shield, Bug, Fingerprint, Wifi } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import ParticleField from "@/components/ParticleField";
import TypingText from "@/components/TypingText";
import StatCounter from "@/components/StatCounter";

const demos = [
  {
    to: "/xss",
    title: "Cross-Site Scripting",
    tag: "XSS",
    icon: ShieldAlert,
    description: "Inyección de scripts maliciosos en páginas web y cómo prevenirlo con sanitización.",
    color: "destructive" as const,
  },
  {
    to: "/sql-injection",
    title: "SQL Injection",
    tag: "SQLi",
    icon: Database,
    description: "Manipulación de consultas SQL y protección con consultas parametrizadas.",
    color: "warning" as const,
  },
  {
    to: "/csrf",
    title: "Cross-Site Request Forgery",
    tag: "CSRF",
    icon: Globe,
    description: "Solicitudes no autorizadas y defensa con tokens de sesión únicos.",
    color: "warning" as const,
  },
  {
    to: "/csp",
    title: "Content Security Policy",
    tag: "CSP",
    icon: Shield,
    description: "Headers HTTP que controlan qué recursos puede cargar el navegador.",
    color: "primary" as const,
  },
  {
    to: "/validacion",
    title: "Validación de Entrada",
    tag: "Validation",
    icon: Lock,
    description: "Validación en tiempo real con esquemas Zod para asegurar datos de entrada.",
    color: "primary" as const,
  },
  {
    to: "/https",
    title: "HTTPS y TLS",
    tag: "HTTPS",
    icon: Wifi,
    description: "Cifrado de comunicaciones y certificados SSL/TLS para proteger datos en tránsito.",
    color: "primary" as const,
  },
  {
    to: "/autenticacion",
    title: "Autenticación Segura",
    tag: "Auth",
    icon: Fingerprint,
    description: "Hashing de contraseñas, JWT, OAuth y mejores prácticas de autenticación.",
    color: "primary" as const,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: 0.1 * i, type: "spring" as const, stiffness: 200, damping: 20 },
  }),
};

const Index = () => {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <ParticleField />
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-background" />
        
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="flex items-center justify-center gap-3 mb-8"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="relative">
                <Terminal className="w-12 h-12 text-primary" />
                <motion.div
                  className="absolute inset-0 rounded-full"
                  animate={{ boxShadow: ["0 0 0px hsl(142 72% 50% / 0)", "0 0 30px hsl(142 72% 50% / 0.4)", "0 0 0px hsl(142 72% 50% / 0)"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.div>

            {/* Terminal-style prompt */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-mono text-sm text-muted-foreground mb-4"
            >
              <span className="text-primary">root@securedev</span>
              <span className="text-muted-foreground">:</span>
              <span className="text-info">~</span>
              <span className="text-muted-foreground">$ </span>
              <TypingText text="./init_security_training.sh" speed={50} delay={800} />
            </motion.div>

            <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-4">
              Desarrollo Web
              <motion.span
                className="block text-primary text-glow-green"
                initial={{ backgroundSize: "0% 3px" }}
                animate={{ backgroundSize: "100% 3px" }}
                transition={{ delay: 1.5, duration: 0.8 }}
                style={{
                  backgroundImage: "linear-gradient(hsl(var(--primary)), hsl(var(--primary)))",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "bottom center",
                }}
              >
                Seguro
              </motion.span>
            </h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="font-mono text-muted-foreground text-lg max-w-2xl mx-auto mb-12"
            >
              Guía interactiva de vulnerabilidades web y sus medidas de protección.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-6 h-6 text-muted-foreground" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 max-w-5xl py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCounter value={7} label="Módulos de seguridad" icon={<Shield className="w-6 h-6" />} />
          <StatCounter value={43} suffix="%" label="Ataques web son XSS" icon={<Bug className="w-6 h-6" />} />
          <StatCounter value={94} suffix="%" label="Apps con vulnerabilidades" icon={<ShieldAlert className="w-6 h-6" />} />
          <StatCounter value={10} suffix="+" label="Técnicas de protección" icon={<Lock className="w-6 h-6" />} />
        </div>
      </section>

      {/* Demo cards */}
      <section className="container mx-auto px-4 max-w-5xl pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl font-bold text-foreground mb-3">
            Módulos de Seguridad
          </h2>
          <p className="font-mono text-sm text-muted-foreground">
            Explora cada vulnerabilidad y aprende a proteger tus aplicaciones
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {demos.map((demo, i) => (
            <motion.div
              key={demo.to}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Link
                to={demo.to}
                className="group block rounded-xl border border-border bg-card p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_40px_hsl(var(--primary)/0.12)] h-full relative overflow-hidden"
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition-all duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-3">
                    <motion.div
                      whileHover={{ rotate: 15, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <demo.icon className="w-6 h-6 text-primary" />
                    </motion.div>
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                      {demo.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {demo.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {demo.description}
                  </p>
                  <div className="mt-4 font-mono text-xs text-primary flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                    Ver más →
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
};

export default Index;
