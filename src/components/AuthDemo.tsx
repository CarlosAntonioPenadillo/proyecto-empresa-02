import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, ShieldCheck, Fingerprint, Key, Lock, Hash } from "lucide-react";
import SecurityCard from "./SecurityCard";
import CodeBlock from "./CodeBlock";

const AuthDemo = () => {
  const [plainPassword, setPlainPassword] = useState("");
  const [hashedPreview, setHashedPreview] = useState("");

  const simulateHash = (input: string): string => {
    if (!input) return "";
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
      const char = input.charCodeAt(i);
      hash = ((hash << 5) - hash + char) | 0;
    }
    const hex = Math.abs(hash).toString(16).padStart(8, "0");
    return `$2b$12$${hex}${hex}${hex}${hex}`.slice(0, 60);
  };

  const handleHash = () => {
    setHashedPreview(simulateHash(plainPassword));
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
            <Fingerprint className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Autenticación Segura
          </h1>
          <span className="font-mono text-xs px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20">
            Auth
          </span>
        </div>
        <p className="text-muted-foreground max-w-3xl leading-relaxed">
          La autenticación segura implica almacenar contraseñas correctamente usando hashing, 
          implementar tokens de sesión seguros y aplicar mejores prácticas para proteger las 
          cuentas de usuario.
        </p>
      </motion.div>

      {/* Password Storage */}
      <div className="grid md:grid-cols-2 gap-6">
        <SecurityCard
          title="Texto Plano (Inseguro)"
          icon={<ShieldAlert className="w-6 h-6" />}
          variant="vulnerable"
        >
          <p className="text-sm text-muted-foreground mb-4">
            Almacenar contraseñas en texto plano o con cifrado reversible.
          </p>
          <CodeBlock
            variant="vulnerable"
            title="database.sql"
            code={`-- ❌ VULNERABLE - Texto plano
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100),
  password VARCHAR(100) -- ¡SIN HASH!
);

INSERT INTO users (username, password) 
VALUES ('admin', 'miPassword123');

-- Si la DB es comprometida:
-- ¡Todas las contraseñas quedan expuestas!`}
          />
        </SecurityCard>

        <SecurityCard
          title="Hashing con bcrypt (Seguro)"
          icon={<ShieldCheck className="w-6 h-6" />}
          variant="secure"
        >
          <p className="text-sm text-muted-foreground mb-4">
            Usar funciones de hashing unidireccional con salt automático.
          </p>
          <CodeBlock
            variant="secure"
            title="auth.ts"
            code={`// ✅ SEGURO - bcrypt con salt
import bcrypt from 'bcrypt';

// Registrar usuario
const saltRounds = 12;
const hash = await bcrypt.hash(
  password, saltRounds
);
await db.query(
  'INSERT INTO users VALUES ($1, $2)',
  [username, hash]
);

// Verificar login
const valid = await bcrypt.compare(
  inputPassword, storedHash
);`}
          />
        </SecurityCard>
      </div>

      {/* Hash simulator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <h3 className="font-mono text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Hash className="w-5 h-5 text-primary" />
          Simulador de Hashing
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Observa cómo una contraseña se transforma en un hash irreversible (simulación educativa):
        </p>
        <div className="flex flex-col md:flex-row gap-4 items-start">
          <div className="flex-1 w-full">
            <label className="text-xs font-mono text-muted-foreground mb-1 block">Contraseña:</label>
            <input
              type="text"
              value={plainPassword}
              onChange={(e) => setPlainPassword(e.target.value)}
              placeholder="Escribe una contraseña..."
              className="w-full rounded-md border border-primary/30 bg-secondary px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <button
            onClick={handleHash}
            className="rounded-md bg-primary/20 border border-primary/40 px-6 py-2 text-sm font-mono text-primary hover:bg-primary/30 transition-colors mt-5"
          >
            Hashear →
          </button>
          <div className="flex-1 w-full">
            <label className="text-xs font-mono text-muted-foreground mb-1 block">Hash (bcrypt simulado):</label>
            <div className="rounded-md border border-primary/30 bg-primary/5 px-3 py-2 font-mono text-xs text-primary break-all min-h-[38px]">
              {hashedPreview || "—"}
            </div>
          </div>
        </div>
      </motion.div>

      {/* JWT */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
          <Key className="w-6 h-6 text-primary" />
          JSON Web Tokens (JWT)
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              JWT permite autenticación stateless. El token contiene información verificable 
              del usuario sin necesidad de consultar la base de datos en cada request.
            </p>
            <div className="space-y-2">
              {[
                { color: "text-destructive", label: "Header", desc: "Algoritmo y tipo de token" },
                { color: "text-warning", label: "Payload", desc: "Datos del usuario y expiración" },
                { color: "text-info", label: "Signature", desc: "Firma HMAC para verificar integridad" },
              ].map((part) => (
                <div key={part.label} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card">
                  <span className={`font-mono text-xs font-bold ${part.color}`}>{part.label}</span>
                  <span className="text-xs text-muted-foreground">{part.desc}</span>
                </div>
              ))}
            </div>
          </div>
          <CodeBlock
            variant="secure"
            title="jwt-auth.ts"
            code={`import jwt from 'jsonwebtoken';

// Generar token al login
const token = jwt.sign(
  { 
    userId: user.id,
    role: user.role 
  },
  process.env.JWT_SECRET,
  { expiresIn: '1h' } // ¡Siempre expirar!
);

// Verificar token en middleware
const decoded = jwt.verify(
  token, 
  process.env.JWT_SECRET
);

// ⚠️ Nunca guardar datos sensibles
// en el payload (es decodificable)`}
          />
        </div>
      </motion.div>

      {/* OAuth */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
          <Lock className="w-6 h-6 text-primary" />
          OAuth 2.0
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          OAuth permite a los usuarios autenticarse usando proveedores externos (Google, GitHub, etc.) 
          sin compartir su contraseña con tu aplicación.
        </p>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { step: "1", title: "Redirect", desc: "El usuario es redirigido al proveedor (Google)." },
            { step: "2", title: "Auth", desc: "El usuario se autentica con el proveedor." },
            { step: "3", title: "Callback", desc: "El proveedor redirige con un código de autorización." },
            { step: "4", title: "Token", desc: "Tu servidor intercambia el código por un access token." },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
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

      {/* Best practices */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-xl border border-primary/30 bg-primary/5 p-6"
      >
        <h3 className="font-mono text-lg font-semibold text-primary mb-4">
          ✅ Mejores Prácticas de Autenticación
        </h3>
        <ul className="space-y-2">
          {[
            "Usar bcrypt/scrypt/Argon2 para hashing — nunca MD5 o SHA1",
            "Implementar rate limiting en endpoints de login",
            "Tokens JWT con expiración corta (15min-1h) + refresh tokens",
            "Almacenar tokens en httpOnly cookies, no en localStorage",
            "Implementar 2FA (autenticación de dos factores) para cuentas sensibles",
            "Usar HTTPS obligatorio para todas las rutas de autenticación",
            "Validar complejidad de contraseñas con políticas claras",
            "Implementar bloqueo temporal tras N intentos fallidos",
          ].map((practice, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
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

export default AuthDemo;
