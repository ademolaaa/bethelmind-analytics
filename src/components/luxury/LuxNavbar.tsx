import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import BrandLogo from "@/components/BrandLogo";

export default function LuxNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  const scrollToMatrix = (tab?: string) => {
    setIsOpen(false);
    if (location.pathname !== "/") {
      navigate(tab ? `/?tab=${tab}#products-matrix` : "/#products-matrix");
      return;
    }
    if (tab) {
      window.dispatchEvent(new CustomEvent("bethelmind:select-matrix-tab", { detail: tab }));
    }
    const el = document.getElementById("products-matrix");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { name: "Extensions", action: () => scrollToMatrix("extensions") },
    { name: "Zyla APIs", action: () => scrollToMatrix("apis") },
    { name: "Automation & ESG", path: "/solutions" },
    { name: "Store", path: "/pricing" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-500 ease-in-out",
          scrolled ? "pt-2.5" : "pt-4"
        )}
      >
        <div
          className={cn(
            "relative flex items-center justify-between transition-all duration-500",
            scrolled
              ? "w-full max-w-6xl rounded-full py-2.5 px-6 sm:px-8 bg-[#0A0F1D]/85 backdrop-blur-xl border border-white/[0.1] shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
              : "w-full max-w-7xl rounded-2xl bg-[#030712]/60 backdrop-blur-md border border-white/[0.06] py-3.5 px-5 sm:px-6"
          )}
        >
          <Link to="/" className="relative z-10 flex items-center gap-2 group">
            <BrandLogo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {navItems.map((item) =>
              item.path ? (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "text-xs font-semibold uppercase tracking-widest transition-colors duration-200 hover:text-[#F59E0B] relative py-2",
                    location.pathname === item.path ? "text-[#F59E0B]" : "text-slate-300"
                  )}
                >
                  {item.name}
                </Link>
              ) : (
                <button
                  key={item.name}
                  onClick={item.action}
                  className="text-xs font-semibold uppercase tracking-widest text-slate-300 hover:text-[#00F2FE] transition-colors duration-200 py-2"
                >
                  {item.name}
                </button>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => scrollToMatrix("all")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_24px_rgba(245,158,11,0.3)]"
            >
              <span>Explore Tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative z-10 p-2 rounded-xl bg-white/[0.05] border border-white/10 text-slate-200 hover:text-[#F59E0B] transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#030712]/95 backdrop-blur-2xl pt-24 px-6 pb-8 flex flex-col justify-between"
          >
            <nav className="flex flex-col gap-3">
              {navItems.map((item) =>
                item.path ? (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.06] text-base font-semibold text-slate-100 hover:border-[#F59E0B]/40"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <button
                    key={item.name}
                    onClick={item.action}
                    className="text-left px-4 py-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.06] text-base font-semibold text-slate-100 hover:border-[#00F2FE]/40"
                  >
                    {item.name}
                  </button>
                )
              )}
            </nav>

            <div className="space-y-3">
              <button
                onClick={() => scrollToMatrix("all")}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#F59E0B] text-slate-950 font-bold text-sm uppercase tracking-wider"
              >
                <span>Explore Tools</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/about"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center py-3 text-sm text-slate-400 hover:text-white"
              >
                About Bethelmind Digital Solutions
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
