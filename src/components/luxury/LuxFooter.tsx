import { Link } from "react-router-dom";
import { ArrowUpRight, Linkedin, BookOpen, FileCode2, ShieldCheck } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { STORE_LINKS } from "@/data/productsCatalog";

export default function LuxFooter() {
  return (
    <footer className="relative bg-[#030712] border-t border-white/[0.08] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block mb-5">
              <BrandLogo />
            </Link>
            <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed mb-6">
              Cross-sector engineering studio building Chrome Extensions, AI/RAG
              Developer APIs on Zyla, B2B Lead Intelligence, Autonomous Browser
              Workflows, and Enterprise ESG/CleanTech Data Systems.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={STORE_LINKS.linkedinProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-semibold text-slate-200 hover:text-[#F59E0B] hover:border-[#F59E0B]/40 transition-all"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-semibold text-slate-200 hover:text-[#00F2FE] hover:border-[#00F2FE]/40 transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>360+ Guides</span>
              </Link>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300 hover:text-[#00F2FE] hover:border-[#00F2FE]/40 transition-all"
              >
                <FileCode2 className="w-4 h-4" />
                <span>llms.txt</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-sm uppercase tracking-widest text-slate-200 mb-4">
                Platform
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link to="/solutions" className="hover:text-[#F59E0B] transition-colors">
                    Cross-Sector Solutions
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="hover:text-[#F59E0B] transition-colors">
                    Store & Pricing
                  </Link>
                </li>
                <li>
                  <Link to="/products/lagos-shortlet-control-kit" className="hover:text-[#F59E0B] transition-colors">
                    Lagos Shortlet Kit
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-[#F59E0B] transition-colors">
                    Authority Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-sm uppercase tracking-widest text-slate-200 mb-4">
                Storefronts
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <a
                    href={STORE_LINKS.selarCreator}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#F59E0B] transition-colors"
                  >
                    <span>Selar Creator Store</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={STORE_LINKS.gumroadEnterprise}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#F59E0B] transition-colors"
                  >
                    <span>Gumroad ($499 Suite)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={STORE_LINKS.payhipDirectories}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#F59E0B] transition-colors"
                  >
                    <span>Payhip ($14 Pack)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={STORE_LINKS.contraProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#00F2FE] transition-colors"
                  >
                    <span>Contra (0% Escrow)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-sm uppercase tracking-widest text-slate-200 mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link to="/about" className="hover:text-[#F59E0B] transition-colors">
                    About Studio
                  </Link>
                </li>
                <li>
                  <Link to="/booking" className="hover:text-[#F59E0B] transition-colors">
                    Book Advisory
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#F59E0B] transition-colors">
                    Contact Desk
                  </Link>
                </li>
                <li>
                  <a
                    href="/llms-full.txt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#00F2FE] transition-colors font-mono text-xs"
                  >
                    /llms-full.txt
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Bethelmind Digital Solutions. All rights
            reserved.
          </p>
          <div className="flex items-center gap-2 font-mono text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>ISO 9001:2015 • PMBOK • World Bank ESF Aligned</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
