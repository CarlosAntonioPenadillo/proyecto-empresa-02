import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import XSSPage from "./pages/XSSPage";
import SQLInjectionPage from "./pages/SQLInjectionPage";
import CSRFPage from "./pages/CSRFPage";
import CSPPage from "./pages/CSPPage";
import ValidationPage from "./pages/ValidationPage";
import HTTPSPage from "./pages/HTTPSPage";
import AuthPage from "./pages/AuthPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/xss" element={<XSSPage />} />
              <Route path="/sql-injection" element={<SQLInjectionPage />} />
              <Route path="/csrf" element={<CSRFPage />} />
              <Route path="/csp" element={<CSPPage />} />
              <Route path="/validacion" element={<ValidationPage />} />
              <Route path="/https" element={<HTTPSPage />} />
              <Route path="/autenticacion" element={<AuthPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
