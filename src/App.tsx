import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider, useLanguage } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Imprint from "./pages/Imprint";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import { privacyDocuments } from "./content/refomaPrivacy";
import { captainBeanPrivacyDocuments } from "./content/captainBeanPrivacy";
import Games from "./pages/Games";
import RefomaPro from "./pages/RefomaPro";

const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const KeystaticAdmin = lazy(() => import("./pages/KeystaticAdmin"));

const queryClient = new QueryClient();

/** German-prefixed routes always render in German, independent of the stored preference. */
const RouteLanguageSync = () => {
  const { pathname } = useLocation();
  const { setLanguage } = useLanguage();

  useEffect(() => {
    if (pathname === "/de" || pathname.startsWith("/de/")) {
      setLanguage("de");
    }
  }, [pathname, setLanguage]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <RouteLanguageSync />
          <Suspense fallback={null}>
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
              <Route path="/de/games/refoma-pro" element={<RefomaPro />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/keystatic/*" element={<KeystaticAdmin />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
