import { Link, useLocation } from "react-router-dom";
import { Shield, ArrowLeft, ArrowRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navItems = [
  { to: "/xss", label: "XSS" },
  { to: "/sql-injection", label: "SQL Injection" },
  { to: "/csrf", label: "CSRF" },
  { to: "/csp", label: "CSP" },
  { to: "/validacion", label: "Validación" },
  { to: "/https", label: "HTTPS" },
  { to: "/autenticacion", label: "Auth" },
];

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const currentIndex = navItems.findIndex((item) => item.to === location.pathname);
  const prevPage = currentIndex > 0 ? navItems[currentIndex - 1] : null;
  const nextPage = currentIndex < navItems.length - 1 ? navItems[currentIndex + 1] : null;
  const isHome = location.pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background terminal-bg">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 group">
            <Shield className="w-5 h-5 text-primary transition-transform group-hover:rotate-12" />
            <span className="font-mono text-sm font-semibold text-primary text-glow-green">
              SecureDev
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "relative px-3 py-1.5 font-mono text-sm rounded-md transition-colors",
                  location.pathname === item.to
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary/80"
                )}
              >
                {location.pathname === item.to && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-md bg-primary/10 border border-primary/30"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            ))}
          </div>
          {/* Mobile hamburger */}
          <button
            className="md:hidden text-muted-foreground hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border bg-background/95 backdrop-blur-md overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "block px-3 py-2 font-mono text-sm rounded-md transition-colors",
                      location.pathname === item.to
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-primary/80 hover:bg-primary/5"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Content */}
      <main className="pt-16">
        {children}

        {/* Page navigation */}
        {!isHome && (
          <div className="container mx-auto px-4 max-w-6xl pb-8">
            <div className="flex items-center justify-between border-t border-border pt-8 mt-8">
              {prevPage ? (
                <Link
                  to={prevPage.to}
                  className="flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary transition-colors group"
                >
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  {prevPage.label}
                </Link>
              ) : (
                <div />
              )}
              {nextPage ? (
                <Link
                  to={nextPage.to}
                  className="flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary transition-colors group"
                >
                  {nextPage.label}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              ) : (
                <Link
                  to="/"
                  className="flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Volver al inicio
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="border-t border-border py-8 text-center">
          <p className="font-mono text-sm text-muted-foreground">
            Práctica de Desarrollo Web Seguro — 2026
          </p>
          <p className="font-mono text-xs text-muted-foreground/60 mt-2">
            Las demos son simulaciones educativas. No se ejecutan ataques reales.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Layout;
