import { useState } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Index from "./pages/Index";
import Fields from "./pages/Fields";
import Analytics from "./pages/Analytics";
import Sensors from "./pages/Sensors";
import NotFound from "./pages/NotFound";
import { AIAssistant } from "./components/AIAssistant";
import { AgriculturalData } from "./lib/decisionEngine";

const queryClient = new QueryClient();

const App = () => {
  const [data, setData] = useState<AgriculturalData>({
    soilMoisture: 45,
    temperature: 25,
    humidity: 55,
    rainfall: 5,
    sunlight: 8,
  });

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AIAssistant currentData={data} />
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Index data={data} setData={setData} />} />
            <Route path="/fields" element={<Fields />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/sensors" element={<Sensors />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
