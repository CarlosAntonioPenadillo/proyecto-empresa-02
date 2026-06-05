import { useState } from "react";
import { ShieldCheck, CheckCircle, XCircle, Lock } from "lucide-react";
import SecurityCard from "./SecurityCard";
import CodeBlock from "./CodeBlock";
import { z } from "zod";

const emailSchema = z.string().trim().email("Email inválido").max(255, "Máximo 255 caracteres");
const passwordSchema = z
  .string()
  .min(8, "Mínimo 8 caracteres")
  .max(128, "Máximo 128 caracteres")
  .regex(/[A-Z]/, "Debe contener al menos una mayúscula")
  .regex(/[a-z]/, "Debe contener al menos una minúscula")
  .regex(/[0-9]/, "Debe contener al menos un número")
  .regex(/[^A-Za-z0-9]/, "Debe contener al menos un carácter especial");

const InputValidationDemo = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailErrors, setEmailErrors] = useState<string[]>([]);
  const [passwordErrors, setPasswordErrors] = useState<string[]>([]);
  const [emailValid, setEmailValid] = useState(false);
  const [passwordValid, setPasswordValid] = useState(false);

  const validateEmail = (val: string) => {
    setEmail(val);
    const result = emailSchema.safeParse(val);
    if (result.success) {
      setEmailErrors([]);
      setEmailValid(true);
    } else {
      setEmailErrors(result.error.errors.map(e => e.message));
      setEmailValid(false);
    }
  };

  const validatePassword = (val: string) => {
    setPassword(val);
    const result = passwordSchema.safeParse(val);
    if (result.success) {
      setPasswordErrors([]);
      setPasswordValid(true);
    } else {
      setPasswordErrors(result.error.errors.map(e => e.message));
      setPasswordValid(false);
    }
  };

  return (
    <section id="validation" className="py-16">
      <div className="flex items-center gap-3 mb-8">
        <Lock className="w-8 h-8 text-warning" />
        <h2 className="font-display text-3xl font-bold text-foreground">
          Validación de Entrada <span className="text-primary font-mono">(Input Validation)</span>
        </h2>
      </div>

      <p className="text-muted-foreground mb-8 max-w-3xl font-display">
        La validación de entrada es la primera línea de defensa. Usar esquemas de validación como
        Zod asegura que los datos cumplen con el formato esperado antes de ser procesados.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <SecurityCard
          title="✅ Validación con Zod (en tiempo real)"
          icon={<ShieldCheck className="w-6 h-6" />}
          variant="secure"
        >
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground font-mono mb-1 block">Email:</label>
              <input
                type="text"
                value={email}
                onChange={(e) => validateEmail(e.target.value)}
                placeholder="ejemplo@correo.com"
                className="w-full rounded-md border border-primary/30 bg-secondary px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              {email && (
                <div className="mt-1 flex items-center gap-1">
                  {emailValid ? (
                    <><CheckCircle className="w-4 h-4 text-primary" /><span className="text-xs text-primary font-mono">Válido</span></>
                  ) : (
                    emailErrors.map((e, i) => (
                      <span key={i} className="flex items-center gap-1">
                        <XCircle className="w-4 h-4 text-destructive" />
                        <span className="text-xs text-destructive font-mono">{e}</span>
                      </span>
                    ))
                  )}
                </div>
              )}
            </div>
            <div>
              <label className="text-sm text-muted-foreground font-mono mb-1 block">Contraseña:</label>
              <input
                type="text"
                value={password}
                onChange={(e) => validatePassword(e.target.value)}
                placeholder="M1nP@ssword!"
                className="w-full rounded-md border border-primary/30 bg-secondary px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              {password && (
                <div className="mt-1 space-y-1">
                  {passwordValid ? (
                    <div className="flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span className="text-xs text-primary font-mono">Contraseña segura</span>
                    </div>
                  ) : (
                    passwordErrors.map((e, i) => (
                      <div key={i} className="flex items-center gap-1">
                        <XCircle className="w-4 h-4 text-destructive" />
                        <span className="text-xs text-destructive font-mono">{e}</span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </SecurityCard>

        <SecurityCard
          title="📋 Esquema de Validación"
          icon={<ShieldCheck className="w-6 h-6" />}
          variant="secure"
        >
          <CodeBlock
            variant="secure"
            code={`import { z } from 'zod';

const emailSchema = z.string()
  .trim()
  .email("Email inválido")
  .max(255, "Máximo 255 caracteres");

const passwordSchema = z.string()
  .min(8, "Mínimo 8 caracteres")
  .max(128, "Máximo 128 caracteres")
  .regex(/[A-Z]/, "Al menos una mayúscula")
  .regex(/[a-z]/, "Al menos una minúscula")
  .regex(/[0-9]/, "Al menos un número")
  .regex(/[^A-Za-z0-9]/, "Carácter especial");

// Validar antes de enviar al servidor
const result = schema.safeParse(input);
if (!result.success) {
  // Mostrar errores al usuario
  console.log(result.error.errors);
}`}
          />
        </SecurityCard>
      </div>
    </section>
  );
};

export default InputValidationDemo;
