import { motion } from "framer-motion";
import { Shield, ShieldCheck, ShieldAlert, Code, FileWarning, Globe } from "lucide-react";
import SecurityCard from "./SecurityCard";
import CodeBlock from "./CodeBlock";

interface CSPDirective {
  name: string;
  description: string;
  example: string;
  risk: string;
}

const directives: CSPDirective[] = [
  {
    name: "default-src",
    description: "Política por defecto para todos los tipos de contenido no especificados.",
    example: "default-src 'self';",
    risk: "Sin esta directiva, el navegador permite cargar recursos de cualquier origen.",
  },
  {
    name: "script-src",
    description: "Controla qué scripts pueden ejecutarse en la página.",
    example: "script-src 'self' 'nonce-abc123';",
    risk: "Permite inyección de scripts maliciosos (XSS) si no se restringe.",
  },
  {
    name: "style-src",
    description: "Define los orígenes permitidos para hojas de estilo CSS.",
    example: "style-src 'self' 'unsafe-inline';",
    risk: "Estilos maliciosos pueden alterar la interfaz para engañar al usuario.",
  },
  {
    name: "img-src",
    description: "Restringe los orígenes desde donde se pueden cargar imágenes.",
    example: "img-src 'self' data: https://cdn.ejemplo.com;",
    risk: "Imágenes externas pueden usarse para rastreo o exfiltración de datos.",
  },
  {
    name: "connect-src",
    description: "Controla los destinos de fetch, XHR, WebSocket y EventSource.",
    example: "connect-src 'self' https://api.ejemplo.com;",
    risk: "Sin restricción, scripts pueden enviar datos a servidores maliciosos.",
  },
  {
    name: "frame-ancestors",
    description: "Previene que la página sea embebida en iframes externos.",
    example: "frame-ancestors 'none';",
    risk: "Permite ataques de clickjacking si no se configura.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 200, damping: 20 } },
};

const CSPDemo = () => {
  const vulnerableHeader = `// ❌ Sin Content Security Policy
// El servidor no envía ningún header CSP
// Cualquier script, estilo o recurso externo puede cargarse

app.get('/', (req, res) => {
  res.send(htmlContent); // Sin headers de seguridad
});`;

  const secureHeader = `// ✅ Content Security Policy configurada
app.use((req, res, next) => {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; " +
    "script-src 'self' 'nonce-\${generateNonce()}'; " +
    "style-src 'self' 'unsafe-inline'; " +
    "img-src 'self' data: https:; " +
    "connect-src 'self' https://api.ejemplo.com; " +
    "frame-ancestors 'none'; " +
    "base-uri 'self'; " +
    "form-action 'self';"
  );
  next();
});`;

  const metaTagExample = `<!-- CSP mediante meta tag (alternativa al header HTTP) -->
<meta http-equiv="Content-Security-Policy"
  content="default-src 'self';
           script-src 'self';
           style-src 'self' 'unsafe-inline';
           img-src 'self' data:;">`;

  const reportingExample = `// Configurar CSP en modo "solo reporte"
// Útil para probar políticas sin bloquear contenido

res.setHeader(
  'Content-Security-Policy-Report-Only',
  "default-src 'self'; " +
  "report-uri /csp-violations;"
);

// Endpoint para recibir reportes de violaciones
app.post('/csp-violations', (req, res) => {
  console.log('Violación CSP:', req.body);
  // Registrar en sistema de monitoreo
  res.status(204).end();
});`;

  return (
    <div className="space-y-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Shield className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Content Security Policy
          </h1>
          <span className="font-mono text-xs px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20">
            CSP
          </span>
        </div>
        <p className="text-muted-foreground max-w-3xl leading-relaxed">
          Content Security Policy (CSP) es un header HTTP que permite controlar qué recursos puede 
          cargar el navegador, reduciendo significativamente el riesgo de ataques XSS, clickjacking 
          y otros tipos de inyección de contenido.
        </p>
      </motion.div>

      {/* Vulnerable vs Secure */}
      <div className="grid md:grid-cols-2 gap-6">
        <SecurityCard
          title="Sin CSP"
          icon={<ShieldAlert className="w-5 h-5" />}
          variant="vulnerable"
        >
          <p className="text-sm text-muted-foreground mb-4">
            Sin headers CSP, el navegador carga y ejecuta cualquier recurso sin restricciones.
          </p>
          <CodeBlock code={vulnerableHeader} variant="vulnerable" />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-4 p-3 rounded border border-destructive/30 bg-destructive/5"
          >
            <p className="font-mono text-xs text-destructive">
              ⚠ Riesgos: Scripts externos maliciosos, exfiltración de datos, clickjacking, 
              inyección de contenido no autorizado.
            </p>
          </motion.div>
        </SecurityCard>

        <SecurityCard
          title="Con CSP"
          icon={<ShieldCheck className="w-5 h-5" />}
          variant="secure"
        >
          <p className="text-sm text-muted-foreground mb-4">
            CSP restringe los orígenes permitidos para cada tipo de recurso, bloqueando contenido no autorizado.
          </p>
          <CodeBlock code={secureHeader} variant="secure" />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-4 p-3 rounded border border-primary/30 bg-primary/5"
          >
            <p className="font-mono text-xs text-primary">
              ✓ Protección: Solo se cargan recursos de orígenes autorizados. Scripts inline 
              requieren nonce válido.
            </p>
          </motion.div>
        </SecurityCard>
      </div>

      {/* Directivas */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
          <Code className="w-6 h-6 text-primary" />
          Directivas Principales
        </h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-4"
        >
          {directives.map((directive) => (
            <motion.div
              key={directive.name}
              variants={itemVariants}
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
              className="rounded-lg border border-border bg-card p-5 hover:border-primary/40 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1">
                  <h3 className="font-mono text-sm font-semibold text-primary mb-1">
                    {directive.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {directive.description}
                  </p>
                  <code className="inline-block font-mono text-xs px-2 py-1 rounded bg-secondary text-foreground/80 border border-border">
                    {directive.example}
                  </code>
                </div>
                <div className="md:w-64 shrink-0 p-3 rounded bg-destructive/5 border border-destructive/20">
                  <p className="font-mono text-xs text-destructive/80">
                    <FileWarning className="w-3 h-3 inline mr-1" />
                    {directive.risk}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Meta tag alternativa */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
          <Globe className="w-6 h-6 text-primary" />
          CSP con Meta Tag
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          Si no tienes acceso a la configuración del servidor, puedes definir CSP usando un meta tag HTML. 
          Sin embargo, algunas directivas como <code className="font-mono text-xs text-primary">frame-ancestors</code> y 
          <code className="font-mono text-xs text-primary"> report-uri</code> no funcionan con meta tags.
        </p>
        <CodeBlock code={metaTagExample} variant="secure" />
      </motion.div>

      {/* Modo reporte */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
          <Shield className="w-6 h-6 text-primary" />
          Modo Report-Only
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          Antes de aplicar una CSP estricta, usa el modo <code className="font-mono text-xs text-primary">Report-Only</code> para 
          detectar qué recursos serían bloqueados sin afectar a los usuarios.
        </p>
        <CodeBlock code={reportingExample} variant="secure" />
      </motion.div>
    </div>
  );
};

export default CSPDemo;
