import { ArrowUpRight, Cpu, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { STORE_LINKS } from "@/data/productsCatalog";
import { useContent } from "../context/useContent";

export default function About() {
  const { cmsMeta } = useContent();

  const pillars = [
    {
      icon: Cpu,
      title: "Developer APIs & Chrome Extensions",
      description:
        "We ship production developer tools on Zyla API Hub and the Chrome Web Store — from 5-layer B2B email verification to token-efficient URL-to-LLM Markdown conversion.",
    },
    {
      icon: Globe2,
      title: "Autonomous B2B & Browser Workflows",
      description:
        "We design resilient AI/RAG pipelines, automated lead intelligence engines, and zero-touch multi-channel outreach infrastructure for global and Nigerian teams.",
    },
    {
      icon: ShieldCheck,
      title: "CleanTech, ESG & Enterprise Governance",
      description:
        "Our Lagos advisory desk delivers ISO 9001:2015, PMBOK, and World Bank ESF-aligned project governance, energy feasibility vaults, and ESG data telemetry.",
    },
  ];

  return (
    <div className="bg-[#030712] text-slate-50 min-h-screen">
      <Seo
        title={
          cmsMeta["/about"]?.title ??
          "About | Bethelmind Digital Solutions"
        }
        description={
          cmsMeta["/about"]?.description ??
          "Bethelmind Digital Solutions is a cross-sector engineering studio building Chrome Extensions, AI/RAG Developer APIs, B2B Lead Intelligence, and Enterprise ESG/CleanTech Data Systems."
        }
        canonicalPath="/about"
      />

      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A0F1D]/90 border border-white/10 text-xs font-mono uppercase tracking-[0.2em] text-[#00F2FE] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>About Bethelmind Digital Solutions</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight leading-tight mb-6">
            Cross-Sector Engineering for{" "}
            <span className="text-[#F59E0B]">AI, B2B &amp; CleanTech</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300/90 leading-relaxed max-w-3xl">
            <strong>Bethelmind Digital Solutions</strong> (formerly{" "}
            <em>Bethelmind Analytics</em>) is a cross-sector engineering studio
            building Chrome Extensions, AI/RAG Developer APIs on Zyla, B2B Lead
            Intelligence, Autonomous Browser Workflows, and Enterprise
            ESG/CleanTech Data Systems for global and Nigerian buyers.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="p-7 rounded-2xl bg-[#0A0F1D]/80 border border-white/[0.08]"
              >
                <div className="w-11 h-11 rounded-xl bg-[#00F2FE]/10 border border-[#00F2FE]/25 flex items-center justify-center text-[#00F2FE] mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-slate-50 mb-3">
                  {p.title}
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl p-8 sm:p-12 bg-[#0D1426]/80 border border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-50 mb-2">
              Work with Bethelmind Digital Solutions
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-xl">
              Connect on LinkedIn, explore our 360+ GEO-optimized engineering
              playbooks, or start a 0%-escrow engagement on Contra.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={STORE_LINKS.linkedinProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-sm font-semibold text-slate-100"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={STORE_LINKS.contraProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-sm"
            >
              <span>Hire on Contra</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00F2FE]/10 border border-[#00F2FE]/30 text-[#00F2FE] text-sm font-semibold"
            >
              <span>Read Blog</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
