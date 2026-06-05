import { useState } from "react";
import { ShieldAlert, ShieldCheck, AlertTriangle } from "lucide-react";
import SecurityCard from "./SecurityCard";
import CodeBlock from "./CodeBlock";
import DOMPurify from "dompurify";

const XSSDemo = () => {
  const [vulnerableInput, setVulnerableInput] = useState("");
  const [secureInput, setSecureInput] = useState("");
  const [vulnerableOutput, setVulnerableOutput] = useState("");
  const [secureOutput, setSecureOutput] = useState("");

  const handleVulnerableSubmit = () => {
    // INSECURE: renders raw HTML (for demonstration only)
    setVulnerableOutput(vulnerableInput);
  };

  const handleSecureSubmit = () => {
    // SECURE: sanitize input with DOMPurify
    const sanitized = DOMPurify.sanitize(secureInput, { ALLOWED_TAGS: [] });
    setSecureOutput(sanitized);
  };

  const escapeHtml = (str: string) => {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  return (
    <section id="xss" className="py-16">
      <div className="flex items-center gap-3 mb-8">
        <AlertTriangle className="w-8 h-8 text-warning" />
        <h2 className="font-display text-3xl font-bold text-foreground">
          Cross-Site Scripting <span className="text-primary font-mono">(XSS)</span>
        </h2>
      </div>

      <p className="text-muted-foreground mb-8 max-w-3xl font-display">
        XSS permite a un atacante inyectar scripts maliciosos en páginas web vistas por otros usuarios.
        Esto puede robar cookies, sesiones o redirigir a sitios maliciosos.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Vulnerable */}
        <SecurityCard
          title="❌ Código Vulnerable"
          icon={<ShieldAlert className="w-6 h-6" />}
          variant="vulnerable"
        >
          <p className="text-sm text-muted-foreground mb-4">
            Usa <code className="font-mono text-destructive">dangerouslySetInnerHTML</code> sin sanitizar:
          </p>
          <CodeBlock
            variant="vulnerable"
            code={`// ⚠️ VULNERABLE - No sanitizar entrada
element.innerHTML = userInput;

// Ejemplo de ataque:
<script>alert('XSS!')</script>
<img src=x onerror="steal(document.cookie)">`}
          />
          <div className="mt-4 space-y-3">
            <input
              type="text"
              value={vulnerableInput}
              onChange={(e) => setVulnerableInput(e.target.value)}
              placeholder='Prueba: <b>negrita</b> o <img src=x onerror="alert(1)">'
              className="w-full rounded-md border border-destructive/30 bg-secondary px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-destructive"
            />
            <button
              onClick={handleVulnerableSubmit}
              className="rounded-md bg-destructive/20 border border-destructive/40 px-4 py-2 text-sm font-mono text-destructive hover:bg-destructive/30 transition-colors"
            >
              Renderizar (inseguro)
            </button>
            {vulnerableOutput && (
              <div className="rounded-md border border-destructive/30 bg-secondary p-3">
                <p className="text-xs text-muted-foreground mb-1 font-mono">Salida (HTML renderizado):</p>
                <div
                  className="text-sm text-foreground"
                  dangerouslySetInnerHTML={{ __html: vulnerableOutput }}
                />
              </div>
            )}
          </div>
        </SecurityCard>

        {/* Secure */}
        <SecurityCard
          title="✅ Código Seguro"
          icon={<ShieldCheck className="w-6 h-6" />}
          variant="secure"
        >
          <p className="text-sm text-muted-foreground mb-4">
            Sanitiza con <code className="font-mono text-primary">DOMPurify</code> y escapa HTML:
          </p>
          <CodeBlock
            variant="secure"
            code={`// ✅ SEGURO - Sanitizar entrada
import DOMPurify from 'dompurify';

const clean = DOMPurify.sanitize(userInput);
// O escapar caracteres HTML:
const safe = escapeHtml(userInput);`}
          />
          <div className="mt-4 space-y-3">
            <input
              type="text"
              value={secureInput}
              onChange={(e) => setSecureInput(e.target.value)}
              placeholder='Prueba: <script>alert("XSS")</script>'
              className="w-full rounded-md border border-primary/30 bg-secondary px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              onClick={handleSecureSubmit}
              className="rounded-md bg-primary/20 border border-primary/40 px-4 py-2 text-sm font-mono text-primary hover:bg-primary/30 transition-colors"
            >
              Renderizar (seguro)
            </button>
            {secureOutput !== "" && (
              <div className="rounded-md border border-primary/30 bg-secondary p-3">
                <p className="text-xs text-muted-foreground mb-1 font-mono">Salida sanitizada:</p>
                <p className="text-sm text-foreground font-mono">{secureOutput || "(vacío - script eliminado)"}</p>
                <p className="text-xs text-muted-foreground mt-2 font-mono">
                  HTML escapado: {escapeHtml(secureInput)}
                </p>
              </div>
            )}
          </div>
        </SecurityCard>
      </div>
    </section>
  );
};

export default XSSDemo;
