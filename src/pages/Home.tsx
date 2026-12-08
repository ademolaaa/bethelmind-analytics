import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Chrome,
  Cpu,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import Seo from "@/components/Seo";
import ProductApiMatrix, { MatrixFilter } from "@/components/ProductApiMatrix";
import registry from "@/data/consolidated_products_registry.json";
import { crossSectorPillars, STORE_LINKS } from "@/data/productsCatalog";
import { useContent } from "@/context/useContent";

export default function Home() {
  const { cmsMeta } = useContent();
  const location = useLocation();
  const [matrixTab, setMatrixTab] = useState<MatrixFilter>("all");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabParam = params.get("tab") as MatrixFilter | null;
    if (
      tabParam &&
      ["all", "extensions", "apis", "vaults", "consulting"].includes(tabParam)
    ) {
      setMatrixTab(tabParam);
    }

    const handleTabEvent = (e: Event) => {
      const customEvent = e as CustomEvent<MatrixFilter>;
      if (customEvent.detail) {
        setMatrixTab(customEvent.detail);
      }
    };
    window.addEventListener("bethelmind:select-matrix-tab", handleTabEvent);
    return () => {
      window.removeEventListener("bethelmind:select-matrix-tab", handleTabEvent);
    };
  }, [location.search]);

  const jumpToMatrix = (tab: MatrixFilter) => {
    setMatrixTab(tab);
    const el = document.getElementById("products-matrix");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#030712] text-slate-50 selection:bg-[#F59E0B]/30 selection:text-white overflow-x-hidden">
      <Seo
        title={
          cmsMeta["/"]?.title ??
          "Bethelmind Digital Solutions | Chrome Extensions, AI/RAG APIs & B2B Automation"
        }
        description={
          cmsMeta["/"]?.description ??
          "Cross-sector engineering studio building Chrome Extensions, AI/RAG Developer APIs on Zyla, B2B Lead Intelligence, Autonomous Browser Workflows, and Enterprise ESG/CleanTech Data Systems."
        }
        canonicalPath="/"
      />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Glows & Grid */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] bg-[#00F2FE]/10 rounded-full blur-[160px]" />
          <div className="absolute top-20 right-1/5 w-[480px] h-[480px] bg-[#F59E0B]/10 rounded-full blur-[160px]" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A0F1D]/90 border border-white/[0.1] text-xs font-mono uppercase tracking-[0.2em] text-[#00F2FE] mb-8 shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Bethelmind Digital Solutions • Global & Lagos Studio</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-[1.06] text-slate-50 mb-7"
            >
              Cross-Sector Chrome Extensions,{" "}
              <span className="bg-gradient-to-r from-[#F59E0B] via-[#FDE68A] to-[#F59E0B] bg-clip-text text-transparent">
                AI/RAG APIs
              </span>{" "}
              & B2B Automation Systems.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-lg sm:text-xl text-slate-300/90 max-w-3xl mx-auto leading-relaxed font-normal mb-10"
            >
              Built by{" "}
              <strong className="text-white font-semibold">
                Bethelmind Digital Solutions
              </strong>{" "}
              — verify B2B leads in 1 click, convert live URLs to clean LLM
              Markdown, audit SSL/SEO, and deploy autonomous workflows.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <a
                href={registry.b2b_lead_verifier.chrome_web_store_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-sm sm:text-base transition-all shadow-[0_0_32px_rgba(245,158,11,0.35)]"
              >
                <Chrome className="w-5 h-5" />
                <span>Try B2B Lead Verifier</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => jumpToMatrix("apis")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#0A0F1D]/90 hover:bg-white/[0.08] border border-[#00F2FE]/30 text-slate-50 font-semibold text-sm sm:text-base transition-all backdrop-blur-xl"
              >
                <Cpu className="w-5 h-5 text-[#00F2FE]" />
                <span>Explore 5 Live Zyla APIs</span>
                <ArrowRight className="w-4 h-4 text-[#00F2FE]" />
              </button>
            </motion.div>

            {/* Trust Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-6 py-4 rounded-2xl bg-[#0A0F1D]/70 border border-white/[0.08] backdrop-blur-xl text-xs sm:text-sm font-mono text-slate-300"
            >
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                5 Live APIs on Zyla
              </span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00F2FE]" />
                5-Layer SMTP Verification (&lt;1% Bounce)
              </span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 hover:text-[#F59E0B] transition-colors"
              >
                <Layers className="w-4 h-4 text-[#F59E0B]" />
                360+ Authority Guides
              </Link>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <a
                href={STORE_LINKS.contraProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#00F2FE] transition-colors"
              >
                <Zap className="w-4 h-4 text-emerald-400" />
                0% Escrow via Contra
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PRODUCT & API MATRIX */}
      <ProductApiMatrix activeTab={matrixTab} onTabChange={setMatrixTab} />

      {/* CROSS-SECTOR SOLUTIONS GRID */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#050914] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/25 text-[#F59E0B] text-xs font-mono uppercase tracking-widest mb-4">
                <Globe2 className="w-3.5 h-3.5" />
                <span>Cross-Sector Engineering</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-50 tracking-tight">
                Five Specialized Pillars.{" "}
                <span className="text-[#00F2FE]">One Engineering Studio.</span>
              </h2>
            </div>

            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F59E0B] hover:text-[#fbbf24] transition-colors"
            >
              <span>View Full Solutions Hub</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {crossSectorPillars.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col justify-between rounded-2xl p-7 bg-[#0D1426]/75 backdrop-blur-xl border border-white/[0.08] hover:border-[#00F2FE]/35 transition-all duration-300"
              >
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[#00F2FE] mb-3">
                    {pillar.sector}
                  </div>
                  <h3 className="text-xl font-bold text-slate-50 mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-5">
                    {pillar.description}
                  </p>
                  <div className="space-y-2 mb-6">
                    {pillar.tools.map((tool) => (
                      <div
                        key={tool}
                        className="flex items-center gap-2 text-xs font-mono text-slate-300"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{tool}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {pillar.isExternal ? (
                  <a
                    href={pillar.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-[#F59E0B] hover:text-slate-950 border border-white/10 text-sm font-semibold text-slate-100 transition-all"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to={pillar.ctaUrl}
                    className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-[#F59E0B] hover:text-slate-950 border border-white/10 text-sm font-semibold text-slate-100 transition-all"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CONVERSION & AUTHORITY BANNER */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#030712] border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto rounded-3xl p-8 sm:p-14 bg-gradient-to-br from-[#0A0F1D] via-[#0D1426] to-[#030712] border border-white/[0.1] shadow-2xl text-center relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#F59E0B]/15 rounded-full blur-[120px] pointer-events-none" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-slate-300 mb-6">
              <Terminal className="w-3.5 h-3.5 text-[#00F2FE]" />
              <span>Ready to Deploy or Custom-Build?</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-50 tracking-tight mb-5">
              Ship Faster with Verified APIs, Extensions &amp; Turnkey Vaults
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-9 leading-relaxed">
              Start with our 7-day free Zyla API trials, install the B2B Lead
              Verifier on Chrome, or hire Bethelmind Digital Solutions directly
              via 0%-commission Contra escrow.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={STORE_LINKS.contraProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-sm transition-all shadow-[0_0_28px_rgba(245,158,11,0.3)]"
              >
                <span>Hire on Contra ($65/hr • 0% Escrow)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={STORE_LINKS.selarCreator}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-100 font-semibold text-sm transition-all"
              >
                <span>Browse Selar Creator Store</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
