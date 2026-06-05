import { useState } from "react";
import { ShieldAlert, ShieldCheck, Database } from "lucide-react";
import SecurityCard from "./SecurityCard";
import CodeBlock from "./CodeBlock";

// Simulated database
const FAKE_USERS = [
  { id: 1, username: "admin", password: "s3cretP@ss", role: "admin" },
  { id: 2, username: "usuario1", password: "pass123", role: "user" },
  { id: 3, username: "maria", password: "maria2024", role: "user" },
];

const SQLInjectionDemo = () => {
  const [vulnUsername, setVulnUsername] = useState("");
  const [vulnPassword, setVulnPassword] = useState("");
  const [vulnResult, setVulnResult] = useState<string | null>(null);
  const [vulnQuery, setVulnQuery] = useState("");

  const [secUsername, setSecUsername] = useState("");
  const [secPassword, setSecPassword] = useState("");
  const [secResult, setSecResult] = useState<string | null>(null);
  const [secQuery, setSecQuery] = useState("");

  const handleVulnerableLogin = () => {
    // Simulates string concatenation SQL (VULNERABLE)
    const query = `SELECT * FROM users WHERE username = '${vulnUsername}' AND password = '${vulnPassword}'`;
    setVulnQuery(query);

    // Simulate SQL injection detection
    const injectionPatterns = ["' OR ", "' or ", "'='", "1=1", "' --", "'; DROP"];
    const isInjection = injectionPatterns.some(p => 
      vulnUsername.includes(p) || vulnPassword.includes(p)
    );

    if (isInjection) {
      setVulnResult(`⚠️ ¡INYECCIÓN EXITOSA! Se obtuvo acceso.\nDatos expuestos:\n${JSON.stringify(FAKE_USERS, null, 2)}`);
    } else {
      const user = FAKE_USERS.find(u => u.username === vulnUsername && u.password === vulnPassword);
      setVulnResult(user 
        ? `Login exitoso: ${user.username} (${user.role})` 
        : "Login fallido: credenciales incorrectas"
      );
    }
  };

  const handleSecureLogin = () => {
    // Simulates parameterized query (SECURE)
    const query = `SELECT * FROM users WHERE username = $1 AND password = $2\n-- Parámetros: [$1='${secUsername}', $2='***']`;
    setSecQuery(query);

    // With parameterized queries, input is treated as literal data
    const sanitizedUser = secUsername.replace(/['";\-\-]/g, "");
    const user = FAKE_USERS.find(u => u.username === sanitizedUser && u.password === secPassword);
    
    setSecResult(user 
      ? `Login exitoso: ${user.username} (${user.role})` 
      : "Login fallido: credenciales incorrectas.\nLa inyección fue tratada como texto literal."
    );
  };

  return (
    <section id="sqli" className="py-16">
      <div className="flex items-center gap-3 mb-8">
        <Database className="w-8 h-8 text-warning" />
        <h2 className="font-display text-3xl font-bold text-foreground">
          SQL Injection <span className="text-primary font-mono">(SQLi)</span>
        </h2>
      </div>

      <p className="text-muted-foreground mb-8 max-w-3xl font-display">
        SQL Injection permite a un atacante manipular consultas SQL insertando código malicioso
        a través de campos de entrada, pudiendo acceder, modificar o eliminar datos de la base de datos.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Vulnerable */}
        <SecurityCard
          title="❌ Concatenación de Strings"
          icon={<ShieldAlert className="w-6 h-6" />}
          variant="vulnerable"
        >
          <CodeBlock
            variant="vulnerable"
            code={`// ⚠️ VULNERABLE - Concatenación directa
const query = "SELECT * FROM users " +
  "WHERE username = '" + input + "'" +
  " AND password = '" + pass + "'";

// Ataque: username = ' OR '1'='1' --
// Resultado: bypasea autenticación`}
          />
          <div className="mt-4 space-y-3">
            <input
              type="text"
              value={vulnUsername}
              onChange={(e) => setVulnUsername(e.target.value)}
              placeholder="Usuario (prueba: ' OR '1'='1' --)"
              className="w-full rounded-md border border-destructive/30 bg-secondary px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-destructive"
            />
            <input
              type="text"
              value={vulnPassword}
              onChange={(e) => setVulnPassword(e.target.value)}
              placeholder="Contraseña (cualquiera)"
              className="w-full rounded-md border border-destructive/30 bg-secondary px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-destructive"
            />
            <button
              onClick={handleVulnerableLogin}
              className="rounded-md bg-destructive/20 border border-destructive/40 px-4 py-2 text-sm font-mono text-destructive hover:bg-destructive/30 transition-colors"
            >
              Login (inseguro)
            </button>
            {vulnQuery && (
              <div className="rounded-md border border-destructive/30 bg-secondary p-3">
                <p className="text-xs text-muted-foreground mb-1 font-mono">Query generada:</p>
                <pre className="text-xs text-destructive font-mono whitespace-pre-wrap">{vulnQuery}</pre>
              </div>
            )}
            {vulnResult && (
              <div className="rounded-md border border-destructive/30 bg-secondary p-3">
                <pre className="text-sm text-foreground font-mono whitespace-pre-wrap">{vulnResult}</pre>
              </div>
            )}
          </div>
        </SecurityCard>

        {/* Secure */}
        <SecurityCard
          title="✅ Consultas Parametrizadas"
          icon={<ShieldCheck className="w-6 h-6" />}
          variant="secure"
        >
          <CodeBlock
            variant="secure"
            code={`// ✅ SEGURO - Consultas parametrizadas
const query = "SELECT * FROM users " +
  "WHERE username = $1 AND password = $2";
const params = [username, password];

// El input se trata como dato literal
// No puede modificar la estructura SQL`}
          />
          <div className="mt-4 space-y-3">
            <input
              type="text"
              value={secUsername}
              onChange={(e) => setSecUsername(e.target.value)}
              placeholder="Usuario (prueba la misma inyección)"
              className="w-full rounded-md border border-primary/30 bg-secondary px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <input
              type="text"
              value={secPassword}
              onChange={(e) => setSecPassword(e.target.value)}
              placeholder="Contraseña"
              className="w-full rounded-md border border-primary/30 bg-secondary px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              onClick={handleSecureLogin}
              className="rounded-md bg-primary/20 border border-primary/40 px-4 py-2 text-sm font-mono text-primary hover:bg-primary/30 transition-colors"
            >
              Login (seguro)
            </button>
            {secQuery && (
              <div className="rounded-md border border-primary/30 bg-secondary p-3">
                <p className="text-xs text-muted-foreground mb-1 font-mono">Query parametrizada:</p>
                <pre className="text-xs text-primary font-mono whitespace-pre-wrap">{secQuery}</pre>
              </div>
            )}
            {secResult && (
              <div className="rounded-md border border-primary/30 bg-secondary p-3">
                <pre className="text-sm text-foreground font-mono whitespace-pre-wrap">{secResult}</pre>
              </div>
            )}
          </div>
        </SecurityCard>
      </div>
    </section>
  );
};

export default SQLInjectionDemo;
