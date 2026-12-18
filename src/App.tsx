import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Imprint from "./pages/Imprint";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import { privacyDocuments } from "./content/refomaPrivacy";
import { captainBeanPrivacyDocuments } from "./content/captainBeanPrivacy";
import Games from "./pages/Games";
import RefomaPro from "./pages/RefomaPro";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/imprint" element={<Imprint />} />
            <Route
              path="/games/refoma/data-privacy"
              element={<PrivacyPolicyPage product="REFOMA Pro" documents={privacyDocuments} />}
            />
            <Route
              path="/games/captain-bean/data-privacy"
              element={
                <PrivacyPolicyPage product="Captain Bean" documents={captainBeanPrivacyDocuments} />
              }
            />
            <Route path="/games" element={<Games />} />
            <Route path="/games/refoma-pro" element={<RefomaPro />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
