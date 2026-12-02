export default function Home() {
  return (
    <div className="min-h-screen bg-[#050811] text-slate-50 antialiased selection:bg-emerald-500/30">
      {/* Subtle radial glow backdrop */}
      <div
        className="pointer-events-none fixed inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(16,185,129,0.18), transparent 60%), radial-gradient(ellipse 60% 40% at 85% 30%, rgba(245,158,11,0.10), transparent 60%)",
        }}
      />

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#050811]/85 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <a href="/" className="flex items-center gap-2.5">
            <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 text-slate-950 font-black flex items-center justify-center text-sm shadow-lg shadow-emerald-500/20">
              B
            </span>
            <div>
              <div className="text-sm font-extrabold tracking-tight text-white leading-none">
                Bethelmind Digital Solutions
              </div>
              <div className="text-[11px] text-emerald-400 font-semibold mt-0.5">
                Parent Company • CAC Reg: 9912717
              </div>
            </div>
          </a>

          <nav className="flex items-center gap-4 text-xs sm:text-sm font-semibold text-slate-300">
            <a href="#digital-division" className="hover:text-emerald-400 transition">
              Digital &amp; AI
            </a>
            <a href="#subsidiaries" className="hover:text-amber-400 transition">
              Food &amp; Fish Subsidiaries
            </a>
            <a
              href="https://wa.me/2348022791227?text=Hello%20Bethelmind%20Digital%20Solutions%2C%20I%20would%20like%20to%20speak%20with%20your%20desk."
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-emerald-500 text-slate-950 font-extrabold hover:bg-emerald-400 transition"
            >
              Chat Desk →
            </a>
          </nav>
        </div>
      </header>

      <main className="relative max-w-6xl mx-auto px-4 pt-10 pb-20">
        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold tracking-wide uppercase mb-5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Bethelmind Digital Solutions Group • Lagos &amp; Nationwide
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.12] mb-4">
            Enterprise <span className="text-emerald-400">Digital Automation</span> &amp;{" "}
            <span className="text-amber-400">Trusted Lagos Commerce</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-7">
            <strong className="text-white">Bethelmind Digital Solutions</strong> is the parent technology &amp; analytics
            company — powering 48-hour business software, 24/7 WhatsApp sales closers, and academic research, alongside
            our flagship <strong className="text-amber-300">Food &amp; Oven-Dried Catfish subsidiaries</strong>.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <a
              href="/software-lagos"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-slate-950 font-extrabold text-sm sm:text-base shadow-xl shadow-emerald-500/25 hover:brightness-110 transition"
            >
              ⚡ Deploy Business Software (48h) →
            </a>
            <a
              href="/food-lagos"
              className="px-6 py-3.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-extrabold text-sm sm:text-base hover:bg-amber-500/25 transition"
            >
              🍽️ Order Food Trays &amp; Catfish →
            </a>
          </div>

          {/* Trust Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-left">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="text-xs font-extrabold text-emerald-400">CAC CERTIFIED</div>
              <div className="text-xs text-slate-300 mt-0.5">Registered Enterprise (9912717)</div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="text-xs font-extrabold text-emerald-400">₦0 MONTHLY FEES</div>
              <div className="text-xs text-slate-300 mt-0.5">50% Deposit • 50% On Approval</div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="text-xs font-extrabold text-amber-400">SAME-DAY LAGOS</div>
              <div className="text-xs text-slate-300 mt-0.5">70/30 Kitchen &amp; Catfish Split</div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="text-xs font-extrabold text-sky-400">VERIFIED BANK</div>
              <div className="text-xs text-slate-300 mt-0.5">Moniepoint: 6805375225</div>
            </div>
          </div>
        </section>

        {/* PARENT COMPANY DIVISION */}
        <section id="digital-division" className="mb-14 scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-5 border-b border-emerald-500/25">
            <div>
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 mb-1.5">
                Parent Company • Core Technology &amp; Research
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Bethelmind Digital Solutions
              </h2>
            </div>
            <div className="text-xs text-slate-400">
              WhatsApp Closer Desk: <strong className="text-slate-200">0802 279 1227</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <a
              href="/software-lagos"
              className="group relative flex flex-col justify-between rounded-2xl bg-gradient-to-b from-slate-900 to-[#0B1220] border border-emerald-500/30 p-6 hover:border-emerald-400 hover:-translate-y-0.5 transition shadow-xl shadow-black/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300">
                    48-Hour Turnkey Deployment
                  </span>
                  <span className="text-xs font-bold text-emerald-400">From ₦80,000</span>
                </div>
                <h3 className="text-xl font-extrabold text-white mb-2 group-hover:text-emerald-300 transition">
                  24/7 AI WhatsApp Closer, POS &amp; Business Websites
                </h3>
                <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                  Stop losing night &amp; weekend buyers. Configure your business package, lock your 50/50 milestone
                  slot, and get a live working preview before paying your balance.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300 mb-6">
                  <li>✓ Instant 3s WhatsApp catalog &amp; Moniepoint/Paystack link replies</li>
                  <li>✓ POS &amp; multi-branch anti-theft stock ledger</li>
                  <li>✓ Seamless custom `.com` domain &amp; source handover</li>
                </ul>
              </div>
              <span className="block w-full text-center font-extrabold text-sm py-3.5 rounded-xl bg-emerald-500 text-slate-950 group-hover:bg-emerald-400 transition">
                Configure &amp; Deploy Software →
              </span>
            </a>

            <a
              href="/academic-support"
              className="group relative flex flex-col justify-between rounded-2xl bg-gradient-to-b from-slate-900 to-[#0B1220] border border-sky-500/30 p-6 hover:border-sky-400 hover:-translate-y-0.5 transition shadow-xl shadow-black/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-300">
                    Research &amp; Data Analytics Desk
                  </span>
                  <span className="text-xs font-bold text-sky-400">From ₦5,000</span>
                </div>
                <h3 className="text-xl font-extrabold text-white mb-2 group-hover:text-sky-300 transition">
                  1-Hour Turnitin Check, Chapter 4 SPSS &amp; Mentoring
                </h3>
                <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                  Fast, 100% confidential non-repository Turnitin similarity &amp; AI reports, SPSS/R/Python statistical
                  analysis, and final-year BSc/MSc defense preparation.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300 mb-6">
                  <li>✓ Official non-repository Turnitin PDF in 1 hour (zero database trace)</li>
                  <li>✓ Complete Chapter 4 APA tables, ANOVA, Regression &amp; defense guide</li>
                  <li>✓ Pay-per-chapter milestone flexibility</li>
                </ul>
              </div>
              <span className="block w-full text-center font-extrabold text-sm py-3.5 rounded-xl bg-sky-400 text-slate-950 group-hover:bg-sky-300 transition">
                Get Academic Support →
              </span>
            </a>
          </div>
        </section>

        {/* SUBSIDIARIES DIVISION */}
        <section id="subsidiaries" className="mb-14 scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-5 border-b border-amber-500/25">
            <div>
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 mb-1.5">
                Subsidiaries of Bethelmind Digital Solutions
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Bethelmind Food &amp; Catering Service
              </h2>
            </div>
            <div className="text-xs text-slate-400">
              Kitchen &amp; Fish WhatsApp: <strong className="text-amber-300">0902 613 8101</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <a
              href="/food-lagos"
              className="group relative flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#1E120A] to-[#120A05] border border-amber-500/30 p-6 hover:border-amber-400 hover:-translate-y-0.5 transition shadow-xl shadow-black/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300">
                    Subsidiary • Express Lagos Kitchen
                  </span>
                  <span className="text-xs font-bold text-amber-400">70% / 30% Split</span>
                </div>
                <h3 className="text-xl font-extrabold text-white mb-2 group-hover:text-amber-300 transition">
                  Lagos Food Trays, Small Chops &amp; Corporate Catering
                </h3>
                <p className="text-sm text-stone-300 mb-4 leading-relaxed">
                  Hot party smokey Jollof trays, small chops event packs, and office lunch boxes. Build your custom
                  order, see your instant 70/30 split, and lock same-day delivery.
                </p>
                <ul className="space-y-1.5 text-xs text-stone-300 mb-6">
                  <li>✓ Interactive multi-tray &amp; protein add-on builder</li>
                  <li>✓ 70% deposit locks your kitchen slot • 30% on delivery</li>
                  <li>✓ Lekki, VI, Ikoyi, Ikeja, Yaba, Surulere &amp; Ajah</li>
                </ul>
              </div>
              <span className="block w-full text-center font-extrabold text-sm py-3.5 rounded-xl bg-amber-500 text-slate-950 group-hover:bg-amber-400 transition">
                Build Food Tray Order →
              </span>
            </a>

            <a
              href="/catfish-lagos"
              className="group relative flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#101D26] to-[#081016] border border-amber-500/30 p-6 hover:border-amber-400 hover:-translate-y-0.5 transition shadow-xl shadow-black/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300">
                    Subsidiary • Pantry &amp; Export
                  </span>
                  <span className="text-xs font-bold text-amber-400">From ₦16,000</span>
                </div>
                <h3 className="text-xl font-extrabold text-white mb-2 group-hover:text-amber-300 transition">
                  100% Sand-Free Hygienic Oven-Dried Catfish
                </h3>
                <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                  Properly degutted, triple-washed with salt &amp; lemon, gently spiced, and vacuum-sealed for 30+ day
                  shelf life. Ready for Lagos kitchens and UK/US/Canada travel.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300 mb-6">
                  <li>✓ 100% sand-free &amp; zero charcoal smoke smell</li>
                  <li>✓ Vacuum-sealed export packs + Kilishi &amp; Crayfish add-ons</li>
                  <li>✓ 70% deposit • 30% on Lagos delivery</li>
                </ul>
              </div>
              <span className="block w-full text-center font-extrabold text-sm py-3.5 rounded-xl bg-amber-500 text-slate-950 group-hover:bg-amber-400 transition">
                Order Oven-Dried Catfish →
              </span>
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-white/10 text-center text-xs text-slate-400 space-y-1.5">
          <div>
            <strong className="text-white">Bethelmind Digital Solutions</strong> (Parent Company • CAC Reg: 9912717)
          </div>
          <div>
            Subsidiaries: <strong className="text-amber-300">Bethelmind Food &amp; Catering Service</strong> (Food Trays
            &amp; Oven-Dried Catfish) • Corporate Settlement: Moniepoint <strong className="text-white">6805375225</strong>
          </div>
          <div className="pt-1 text-slate-500">© 2026 Bethelmind Digital Solutions. All rights reserved.</div>
        </footer>
      </main>
    </div>
  );
}
