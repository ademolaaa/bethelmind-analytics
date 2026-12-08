import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useContent } from "../context/useContent";
import Seo from "@/components/Seo";
import { STORE_LINKS, unifiedProducts } from "@/data/productsCatalog";

export default function Pricing() {
  const { cmsMeta } = useContent();

  const pricingTiers = [
    {
      name: "Zyla Developer APIs",
      badge: "5 Live Endpoints",
      price: "$0 – $24.99+",
      cadence: "/month • 7-Day Free Trial",
      description:
        "Production REST APIs for B2B Lead Verification (#16027), URL-to-LLM Markdown (#16030), SSL/DNS Audit (#16028), SEO Redirects (#16029), and IP/RDAP Intel (#16031).",
      features: [
        "100 Free Requests / month on every API",
        "7-Day Free Trial on Zyla API Hub",
        "Sub-300ms JSON responses & cURL ready",
        "Basic ($24.99), Pro ($49.99), Enterprise tiers",
      ],
      ctaLabel: "Explore Zyla APIs",
      ctaUrl: "/?tab=apis#products-matrix",
      isExternal: false,
      highlight: false,
    },
    {
      name: "Enterprise & Digital Vaults",
      badge: "Most Popular",
      price: "$14 – $499",
      cadence: "or ₦35,000 – ₦650,000 one-time",
      description:
        "Instant-access commercial suites, CleanTech & Energy Engineering Vaults, Clinical Somatic 10-Book Suite, and Startup Launch Directories.",
      features: [
        "Gumroad Enterprise Automation Suite ($499)",
        "Selar CleanTech & Energy Vault (₦650,000)",
        "Selar Clinical Somatic 10-Book Suite (₦35,000)",
        "Payhip Startup Directories Pack ($14)",
      ],
      ctaLabel: "Open Selar Store",
      ctaUrl: STORE_LINKS.selarCreator,
      isExternal: true,
      highlight: true,
    },
    {
      name: "Custom Engineering & ESG",
      badge: "0% Escrow via Contra",
      price: "$65",
      cadence: "/hour or Fixed Milestone",
      description:
        "Custom Chrome extensions, AI/RAG pipelines, autonomous browser workflows, and ISO 9001:2015 / World Bank ESF CleanTech advisory.",
      features: [
        "0% Commission Escrow on Contra",
        "48-Hour Rapid Prototype Sprints",
        "Full Source Code & IP Ownership",
        "Lagos & Global Remote Delivery",
      ],
      ctaLabel: "Hire on Contra",
      ctaUrl: STORE_LINKS.contraProfile,
      isExternal: true,
      highlight: false,
    },
  ];

  const storefronts = unifiedProducts.filter((p) => p.category === "vaults");

  return (
    <div className="bg-[#030712] text-slate-50 min-h-screen">
      <Seo
        title={
          cmsMeta["/pricing"]?.title ??
          "Store & Pricing | Bethelmind Digital Solutions"
        }
        description={
          cmsMeta["/pricing"]?.description ??
          "Transparent pricing for Bethelmind Digital Solutions: Zyla APIs, Chrome Extensions, Selar & Gumroad Digital Vaults, and Contra Engineering Retainers."
        }
        canonicalPath="/pricing"
      />

      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A0F1D]/90 border border-white/10 text-xs font-mono uppercase tracking-[0.2em] text-[#F59E0B] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Store &amp; API Pricing</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight mb-5">
            Direct Checkout.{" "}
            <span className="text-[#00F2FE]">Zero Friction.</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Start free on Zyla API Hub, purchase verified digital vaults on
            Selar, Gumroad, or Payhip, or book custom engineering on Contra.
          </p>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-7">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col justify-between rounded-3xl p-8 backdrop-blur-xl border transition-all ${
                tier.highlight
                  ? "bg-[#0D1426]/90 border-[#F59E0B]/50 shadow-[0_0_50px_rgba(245,158,11,0.12)]"
                  : "bg-[#0A0F1D]/80 border-white/[0.08]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#00F2FE]">
                    {tier.badge}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-slate-50 mb-2">
                  {tier.name}
                </h2>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl sm:text-4xl font-display font-bold text-[#F59E0B]">
                    {tier.price}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {tier.cadence}
                  </span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  {tier.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {tier.isExternal ? (
                <a
                  href={tier.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-sm transition-all"
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <Link
                  to={tier.ctaUrl}
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-white/[0.06] hover:bg-[#F59E0B] hover:text-slate-950 border border-white/10 text-slate-100 font-bold text-sm transition-all"
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Verified Storefront Quick Links */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] mt-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-50 mb-8">
            Verified Digital Storefronts &amp; Kits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {storefronts.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between p-6 rounded-2xl bg-[#0A0F1D]/80 border border-white/[0.08]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#00F2FE] mb-2">
                    <span>{item.categoryLabel}</span>
                    <span className="text-[#F59E0B] font-bold">
                      {item.priceLabel}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-100 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mb-5">
                    {item.description}
                  </p>
                </div>
                {item.isExternal ? (
                  <a
                    href={item.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-[#F59E0B] hover:text-slate-950 text-xs font-bold text-slate-100 transition-all"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to={item.ctaUrl}
                    className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-[#F59E0B] hover:text-slate-950 text-xs font-bold text-slate-100 transition-all"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
