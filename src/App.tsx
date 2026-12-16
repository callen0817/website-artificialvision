import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Index from "./pages/Index";
import ScanAR from "./pages/ScanAR";
import AVSuite from "./pages/AVSuite";
import AVSlam from "./pages/AVSlam";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Synthesis from "./pages/Synthesis";
import AVScan from "./pages/AVScan";
import Insights from "./pages/Insights";
import HistoryAdmin from "./pages/Admin";
import PlatformAdmin from "./pages/PlatformAdmin";
import ComingSoonProduct from "./pages/ComingSoonProduct";
import { avSortProduct, avShiftProduct } from "./data/avSortShift";
import PageMetadata from "./components/site/PageMetadata";
import BackToTop from "./components/site/BackToTop";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "auto" });
    else {
      const timer = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "auto", block: "start" }), 150);
      return () => window.clearTimeout(timer);
    }
  }, [pathname, hash]);
  return null;
};

export const AppContent = () => {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <Sonner />
      <ScrollToTop />
      <PageMetadata />
      <BackToTop />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/av-synthesis" element={<Synthesis />} />
        <Route path="/av-scan" element={<AVScan />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/scanar" element={<ScanAR />} />
        <Route path="/av-suite" element={<AVSuite />} />
        <Route path="/av-suite/av-ios" element={<Navigate to="/scanar#scanar-m" replace />} />
        <Route path="/av-suite/:productId" element={<AVSuite />} />
        <Route path="/av-slam" element={<AVSlam />} />
        <Route path="/technology" element={<Navigate to="/av-slam" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Navigate to="/av-suite" replace />} />
        <Route path="/av-pre-vdc" element={<Navigate to="/av-synthesis" replace />} />
        <Route path="/av-sort" element={<ComingSoonProduct product={avSortProduct} />} />
        <Route path="/av-shift" element={<ComingSoonProduct product={avShiftProduct} />} />
        <Route path="/admin" element={<PlatformAdmin />} />
        <Route path="/admin/history" element={<HistoryAdmin />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </QueryClientProvider>
  );
};

const App = () => (
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
);

export default App;