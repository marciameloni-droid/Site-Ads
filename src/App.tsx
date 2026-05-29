/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import RoiCalculator from "./components/RoiCalculator";
import CourseReferral from "./components/CourseReferral";
import EliteCourse from "./components/EliteCourse";
import BriefingForm from "./components/BriefingForm";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import { ArrowDown, Flame } from "lucide-react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "curso">("home");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (
        hash === "#curso-elite" ||
        hash === "#checkpoints-info" ||
        hash === "#membros-pdfs" ||
        hash === "#urgencia-calculo"
      ) {
        setCurrentPage("curso");
      } else {
        // Hash corresponds to standard landing page sections or is empty
        setCurrentPage("home");
      }
    };

    // Evaluate on initialization
    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateToHomeHash = (hashValue: string) => {
    setCurrentPage("home");
    window.location.hash = hashValue;
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white flex flex-col font-sans selection:bg-sky-500/30 selection:text-white">
      {/* Absolute Ambient Background Layers */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 right-0 h-[800px] bg-gradient-to-b from-blue-950/15 via-slate-950/0 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-[400px] bg-gradient-to-t from-slate-950/50 to-transparent" />
      </div>

      {/* Navigation Header with state indicators */}
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Content Layout */}
      <main className="flex-grow relative z-10 pt-20">
        {currentPage === "home" ? (
          <>
            {/* Hero Banner Intro Section */}
            <Hero />

            {/* Section divider with premium glowing badge */}
            <div className="max-w-7xl mx-auto px-4 flex justify-center py-4 relative z-20">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-900/90 border border-white/5 backdrop-blur shadow-md">
                <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
                <span className="text-xs text-slate-300 font-semibold tracking-wide">
                  Estratégias de Tráfego Orientadas a Vendas Reais
                </span>
                <ArrowDown className="w-3.5 h-3.5 text-slate-500" />
              </div>
            </div>

            {/* Section: Dynamic Cases / Portfolio segmented by niche */}
            <Portfolio />

            {/* Section: Packages & Service Scope */}
            <Services />

            {/* Section: Interactive ROI Conversion Growth Calculator */}
            <RoiCalculator />

            {/* Section: Elite Course Training Referral Banner (Discreet) */}
            <CourseReferral
              onLearnMore={() => {
                setCurrentPage("curso");
                window.location.hash = "#curso-elite";
              }}
            />

            {/* Section: Lead Diagnostics Form leveraging Server Gemini API */}
            <BriefingForm />

            {/* Section: Dynamic FAQ objections */}
            <FAQ />
          </>
        ) : (
          <div className="animate-fade-in">
            {/* Section: Parallel Dedicated Course Experience */}
            <EliteCourse
              onGoBack={() => {
                setCurrentPage("home");
                window.location.hash = "#";
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </div>
        )}
      </main>

      {/* Footer handles copyright & state resets */}
      <Footer />
    </div>
  );
}
