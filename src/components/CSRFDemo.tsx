import { useState } from "react";
import { ShieldAlert, ShieldCheck, Globe } from "lucide-react";
import SecurityCard from "./SecurityCard";
import CodeBlock from "./CodeBlock";

const CSRFDemo = () => {
  const [token] = useState(() => crypto.randomUUID());
  const [submittedToken, setSubmittedToken] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const handleValidate = () => {
    if (submittedToken === token) {
      setResult("✅ Token CSRF válido. Solicitud aceptada.");
    } else {
      setResult("❌ Token CSRF inválido. Solicitud rechazada (posible ataque CSRF).");
    }
  };

  return (
    <section id="csrf" className="py-16">
      <div className="flex items-center gap-3 mb-8">
        <Globe className="w-8 h-8 text-warning" />
        <h2 className="font-display text-3xl font-bold text-foreground">
          Cross-Site Request Forgery <span className="text-primary font-mono">(CSRF)</span>
        </h2>
      </div>

      <p className="text-muted-foreground mb-8 max-w-3xl font-display">
        CSRF engaña al navegador del usuario para que envíe solicitudes no autorizadas a un sitio
        donde está autenticado, ejecutando acciones sin su consentimiento.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <SecurityCard
          title="❌ Sin Protección CSRF"
          icon={<ShieldAlert className="w-6 h-6" />}
          variant="vulnerable"
        >
          <CodeBlock
            variant="vulnerable"
            code={`// ⚠️ VULNERABLE - Sin token CSRF
<form action="/transfer" method="POST">
  <input name="to" value="atacante" />
  <input name="amount" value="10000" />
</form>

// Un atacante puede crear esta página:
<img src="https://banco.com/transfer
  ?to=atacante&amount=10000" />
// El navegador envía cookies automáticamente`}
          />
          <p className="mt-4 text-sm text-muted-foreground">
            Sin token CSRF, cualquier sitio externo puede enviar formularios o solicitudes
            que el servidor procesará como legítimas usando las cookies del usuario.
          </p>
        </SecurityCard>

        <SecurityCard
          title="✅ Con Token CSRF"
          icon={<ShieldCheck className="w-6 h-6" />}
          variant="secure"
        >
          <CodeBlock
            variant="secure"
            code={`// ✅ SEGURO - Token CSRF único por sesión
<form action="/transfer" method="POST">
  <input type="hidden" name="csrf_token" 
    value={generatedToken} />
  <input name="to" />
  <input name="amount" />
</form>

// El servidor valida el token antes de procesar`}
          />
          <div className="mt-4 space-y-3">
            <div className="rounded-md border border-primary/30 bg-secondary p-3">
              <p className="text-xs text-muted-foreground font-mono mb-1">Token CSRF generado:</p>
              <p className="text-xs text-primary font-mono break-all">{token}</p>
            </div>
            <input
              type="text"
              value={submittedToken}
              onChange={(e) => setSubmittedToken(e.target.value)}
              placeholder="Ingresa el token para validar"
              className="w-full rounded-md border border-primary/30 bg-secondary px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              onClick={handleValidate}
              className="rounded-md bg-primary/20 border border-primary/40 px-4 py-2 text-sm font-mono text-primary hover:bg-primary/30 transition-colors"
            >
              Validar Token
            </button>
            {result && (
              <p className={`text-sm font-mono ${result.startsWith("✅") ? "text-primary" : "text-destructive"}`}>
                {result}
              </p>
            )}
          </div>
        </SecurityCard>
      </div>
    </section>
  );
};

export default CSRFDemo;
