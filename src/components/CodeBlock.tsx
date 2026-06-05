import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
  variant?: "vulnerable" | "secure";
  title?: string;
}

const CodeBlock = ({ code, variant, title }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={`rounded-lg overflow-hidden border ${
        variant === "vulnerable"
          ? "border-destructive/30"
          : variant === "secure"
          ? "border-primary/30"
          : "border-border"
      }`}
    >
      {/* Header bar */}
      <div className={`flex items-center justify-between px-4 py-2 ${
        variant === "vulnerable"
          ? "bg-destructive/10 border-b border-destructive/20"
          : variant === "secure"
          ? "bg-primary/10 border-b border-primary/20"
          : "bg-secondary border-b border-border"
      }`}>
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-full ${variant === "vulnerable" ? "bg-destructive/60" : "bg-primary/60"}`} />
            <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/30" />
            <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/30" />
          </div>
          {title && (
            <span className="font-mono text-xs text-muted-foreground ml-2">{title}</span>
          )}
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Copiado" : "Copiar"}
        </button>
      </div>
      {/* Code */}
      <pre
        className={`p-4 font-mono text-sm overflow-x-auto terminal-bg ${
          variant === "vulnerable"
            ? "bg-destructive/5"
            : variant === "secure"
            ? "bg-primary/5"
            : "bg-secondary"
        }`}
      >
        <code className="text-foreground/90 leading-relaxed">{code}</code>
      </pre>
    </motion.div>
  );
};

export default CodeBlock;
