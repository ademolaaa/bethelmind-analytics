import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import Seo from "@/components/Seo";
import ProductApiMatrix from "@/components/ProductApiMatrix";
import { crossSectorPillars, STORE_LINKS } from "@/data/productsCatalog";
import { useContent } from "@/context/useContent";

export default function SolutionsIndex() {
  const { cmsMeta } = useContent();
  const meta = cmsMeta["/solutions"];

  return (
    <div className="bg-[#030712] text-slate-50 selection:bg-[#F59E0B]/30 min-h-screen">
      <Seo
        title={
          meta?.title ??
          "Solutions, Extensions & Zyla APIs | Bethelmind Digital Solutions"
        }
        description={
          meta?.description ??
          "Explore Bethelmind Digital Solutions: Chrome Extensions, 5 Live Zyla APIs, AI/RAG Engineering, CleanTech & ESG Advisory, and Nigerian SME Automation."
        }
        canonicalPath="/solutions"
      />

      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[480px] h-[480px] bg-[#00F2FE]/10 rounded-full blur-[160px]" />
          <div className="absolute bottom-0 left-1/4 w-[480px] h-[480px] bg-[#F59E0B]/10 rounded-full blur-[160px]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A0F1D]/90 border border-white/10 text-xs font-mono uppercase tracking-[0.2em] text-[#00F2FE] mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Cross-Sector Engineering Hub</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight mb-6">
              Solutions Engineered for{" "}
              <span className="text-[#F59E0B]">Global &amp; Lagos Scale</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              From 5 live developer APIs on Zyla and Chrome extensions to
              ISO-aligned CleanTech/ESG governance and Nigerian SME automation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cross-Sector Pillars Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {crossSectorPillars.map((pillar) => (
            <div
              key={pillar.id}
              className="flex flex-col justify-between rounded-2xl p-7 bg-[#0D1426]/80 backdrop-blur-xl border border-white/[0.08] hover:border-[#F59E0B]/40 transition-all"
            >
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#00F2FE] mb-3">
                  {pillar.sector}
                </div>
                <h2 className="text-xl font-bold text-slate-50 mb-3">
                  {pillar.title}
                </h2>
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
      </section>

      {/* Unified Product & API Matrix */}
      <ProductApiMatrix />

      {/* Direct Advisory CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-50 mb-4">
            Need a Custom RAG Pipeline, Chrome Extension, or ESG System?
          </h2>
          <p className="text-slate-400 mb-8">
            Engage Bethelmind Digital Solutions with 0% commission escrow on
            Contra or schedule a direct architecture session.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={STORE_LINKS.contraProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-sm"
            >
              <span>Book on Contra ($65/hr)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-100 font-semibold text-sm"
            >
              <span>Schedule Strategy Call</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
