import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, ShieldCheck, Wifi, Lock, Unlock, Eye, EyeOff, ArrowRight } from "lucide-react";
import SecurityCard from "./SecurityCard";
import CodeBlock from "./CodeBlock";

interface PacketData {
  from: string;
  to: string;
  data: string;
  intercepted?: string;
}

const HTTPSDemo = () => {
  const [showHTTP, setShowHTTP] = useState(false);
  const [showHTTPS, setShowHTTPS] = useState(false);

  const httpPacket: PacketData = {
    from: "Cliente",
    to: "Servidor",
    data: '{"usuario": "admin", "password": "s3cret123"}',
    intercepted: '{"usuario": "admin", "password": "s3cret123"}  ← ¡VISIBLE!',
  };

  const httpsPacket: PacketData = {
    from: "Cliente",
    to: "Servidor",
    data: '{"usuario": "admin", "password": "s3cret123"}',
    intercepted: "aG4kx9Lm2$#@!xK... (cifrado - ilegible)",
  };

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
            <Wifi className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            HTTPS y TLS
          </h1>
          <span className="font-mono text-xs px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20">
            HTTPS
          </span>
        </div>
        <p className="text-muted-foreground max-w-3xl leading-relaxed">
          HTTPS (HTTP Secure) utiliza TLS (Transport Layer Security) para cifrar la comunicación 
          entre el cliente y el servidor, protegiendo los datos de interceptación y manipulación.
        </p>
      </motion.div>

      {/* HTTP vs HTTPS visualization */}
      <div className="grid md:grid-cols-2 gap-6">
        <SecurityCard
          title="HTTP — Sin Cifrado"
          icon={<Unlock className="w-6 h-6" />}
          variant="vulnerable"
        >
          <p className="text-sm text-muted-foreground mb-4">
            Los datos viajan en texto plano. Cualquier intermediario puede leerlos.
          </p>
          <button
            onClick={() => setShowHTTP(!showHTTP)}
            className="rounded-md bg-destructive/20 border border-destructive/40 px-4 py-2 text-sm font-mono text-destructive hover:bg-destructive/30 transition-colors"
          >
            {showHTTP ? "Ocultar" : "Simular envío HTTP"}
          </button>
          {showHTTP && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 space-y-3"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <span className="px-2 py-1 bg-secondary rounded border border-border">{httpPacket.from}</span>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  className="flex-1 h-[2px] bg-destructive/40 origin-left"
                />
                <ArrowRight className="w-4 h-4 text-destructive" />
                <span className="px-2 py-1 bg-secondary rounded border border-border">{httpPacket.to}</span>
              </div>
              <div className="rounded-md border border-destructive/30 bg-destructive/5 p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-destructive" />
                  <span className="font-mono text-xs text-destructive">Datos enviados (texto plano):</span>
                </div>
                <pre className="font-mono text-xs text-foreground/80 whitespace-pre-wrap">{httpPacket.data}</pre>
              </div>
              <div className="rounded-md border border-destructive/40 bg-destructive/10 p-3">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldAlert className="w-4 h-4 text-destructive" />
                  <span className="font-mono text-xs text-destructive font-semibold">Atacante intercepta:</span>
                </div>
                <pre className="font-mono text-xs text-destructive whitespace-pre-wrap">{httpPacket.intercepted}</pre>
              </div>
            </motion.div>
          )}
        </SecurityCard>

        <SecurityCard
          title="HTTPS — Con TLS"
          icon={<Lock className="w-6 h-6" />}
          variant="secure"
        >
          <p className="text-sm text-muted-foreground mb-4">
            Los datos se cifran antes de enviarse. Solo el destinatario puede descifrarlos.
          </p>
          <button
            onClick={() => setShowHTTPS(!showHTTPS)}
            className="rounded-md bg-primary/20 border border-primary/40 px-4 py-2 text-sm font-mono text-primary hover:bg-primary/30 transition-colors"
          >
            {showHTTPS ? "Ocultar" : "Simular envío HTTPS"}
          </button>
          {showHTTPS && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 space-y-3"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <span className="px-2 py-1 bg-secondary rounded border border-border">{httpsPacket.from}</span>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  className="flex-1 h-[2px] bg-primary/40 origin-left"
                />
                <Lock className="w-4 h-4 text-primary" />
                <span className="px-2 py-1 bg-secondary rounded border border-border">{httpsPacket.to}</span>
              </div>
              <div className="rounded-md border border-primary/30 bg-primary/5 p-3">
                <div className="flex items-center gap-2 mb-2">
                  <EyeOff className="w-4 h-4 text-primary" />
                  <span className="font-mono text-xs text-primary">Datos enviados (cifrados):</span>
                </div>
                <pre className="font-mono text-xs text-foreground/80 whitespace-pre-wrap">{httpsPacket.data}</pre>
              </div>
              <div className="rounded-md border border-primary/30 bg-primary/5 p-3">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  <span className="font-mono text-xs text-primary font-semibold">Atacante intercepta:</span>
                </div>
                <pre className="font-mono text-xs text-primary/80 whitespace-pre-wrap">{httpsPacket.intercepted}</pre>
              </div>
            </motion.div>
          )}
        </SecurityCard>
      </div>

      {/* TLS Handshake */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
          <Lock className="w-6 h-6 text-primary" />
          TLS Handshake
        </h2>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { step: "1", title: "Client Hello", desc: "El cliente envía las versiones TLS y cifrados que soporta." },
            { step: "2", title: "Server Hello", desc: "El servidor responde con el cifrado elegido y su certificado." },
            { step: "3", title: "Key Exchange", desc: "Se intercambian claves públicas para generar la clave de sesión." },
            { step: "4", title: "Encrypted", desc: "Toda la comunicación se cifra con la clave de sesión compartida." },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -4 }}
              className="rounded-xl border border-border bg-card p-5 text-center"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-3">
                <span className="font-mono text-sm font-bold text-primary">{item.step}</span>
              </div>
              <h3 className="font-mono text-sm font-semibold text-primary mb-2">{item.title}</h3>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Server config */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
          <Wifi className="w-6 h-6 text-primary" />
          Configuración del Servidor
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <CodeBlock
            variant="secure"
            title="nginx.conf"
            code={`server {
    listen 443 ssl http2;
    server_name ejemplo.com;
    
    ssl_certificate /etc/ssl/cert.pem;
    ssl_certificate_key /etc/ssl/key.pem;
    
    # Protocolos seguros
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers on;
    
    # HSTS - forzar HTTPS
    add_header Strict-Transport-Security 
      "max-age=31536000; includeSubDomains" 
      always;
}`}
          />
          <CodeBlock
            variant="secure"
            title="Express.js redirect"
            code={`// Redirigir HTTP a HTTPS
app.use((req, res, next) => {
  if (req.headers['x-forwarded-proto'] !== 'https') {
    return res.redirect(
      301, 
      \`https://\${req.hostname}\${req.url}\`
    );
  }
  next();
});

// HSTS header
app.use((req, res, next) => {
  res.setHeader(
    'Strict-Transport-Security',
    'max-age=31536000; includeSubDomains'
  );
  next();
});`}
          />
        </div>
      </motion.div>

      {/* Best practices */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-xl border border-primary/30 bg-primary/5 p-6"
      >
        <h3 className="font-mono text-lg font-semibold text-primary mb-4">
          ✅ Mejores Prácticas HTTPS
        </h3>
        <ul className="space-y-2">
          {[
            "Usar TLS 1.2+ (nunca SSL o TLS 1.0/1.1)",
            "Configurar HSTS para forzar HTTPS",
            "Renovar certificados antes de que expiren (Let's Encrypt es gratuito)",
            "Habilitar HTTP/2 para mejor rendimiento con TLS",
            "Configurar redirección automática de HTTP a HTTPS",
            "Usar cookies con flag Secure para que solo se envíen por HTTPS",
          ].map((practice, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <span className="text-primary mt-0.5">▸</span>
              {practice}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
};

export default HTTPSDemo;
