export default function Home() {
  return (
    <div className="min-h-screen bg-[#070B14] text-slate-50 px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <div className="w-fit mx-auto mb-4 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/35 text-emerald-300 text-xs font-extrabold tracking-wide uppercase">
          Official Portal • Lagos &amp; Nationwide Services
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-center leading-tight mb-3">
          Welcome to <span className="text-emerald-400">Bethelmind</span>
        </h1>
        <p className="text-center text-slate-400 max-w-2xl mx-auto mb-10 text-base">
          Choose the service desk you need below — business software &amp; academic analytics via{" "}
          <strong className="text-slate-100">Bethelmind Digital Solutions</strong>, or fresh Lagos food trays &amp; oven-dried catfish via{" "}
          <strong className="text-slate-100">Bethelmind Food &amp; Catering Service</strong>.
        </p>

        <section className="mb-10">
          <div className="flex flex-wrap justify-between items-baseline gap-2 pb-2 mb-4 border-b border-white/10">
            <h2 className="text-lg font-extrabold text-emerald-400">⚡ Bethelmind Digital Solutions</h2>
            <span className="text-xs text-slate-400">
              CAC Certified Nigerian Enterprise (Reg: 9912717) • Moniepoint: 6805375225
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="/software-lagos"
              className="flex flex-col justify-between rounded-2xl bg-slate-900 border border-white/10 border-t-4 border-t-emerald-500 p-5 hover:border-white/25 transition"
            >
              <div>
                <span className="inline-block text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 mb-3">
                  Business Software &amp; AI
                </span>
                <h3 className="text-xl font-bold mb-2">24/7 WhatsApp Closer, POS &amp; Turnkey Websites</h3>
                <p className="text-sm text-slate-400 mb-5">
                  Automate Lagos WhatsApp orders, stop POS stock leakage, and deploy your official business website in 48 hours with ₦0 monthly fees.
                </p>
              </div>
              <span className="block w-full text-center font-extrabold text-sm py-3 rounded-xl bg-emerald-500 text-slate-950">
                Configure &amp; Deploy Software →
              </span>
            </a>

            <a
              href="/academic-support"
              className="flex flex-col justify-between rounded-2xl bg-slate-900 border border-white/10 border-t-4 border-t-emerald-500 p-5 hover:border-white/25 transition"
            >
              <div>
                <span className="inline-block text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 mb-3">
                  Research &amp; Data Desk
                </span>
                <h3 className="text-xl font-bold mb-2">Turnitin Check, Chapter 4 SPSS &amp; Project Support</h3>
                <p className="text-sm text-slate-400 mb-5">
                  1-Hour non-repository Turnitin similarity &amp; AI report (₦5,000), 48h SPSS/R/Python analysis, and BSc/MSc research mentoring.
                </p>
              </div>
              <span className="block w-full text-center font-extrabold text-sm py-3 rounded-xl bg-emerald-500 text-slate-950">
                Open Academic Support →
              </span>
            </a>
          </div>
        </section>

        <section>
          <div className="flex flex-wrap justify-between items-baseline gap-2 pb-2 mb-4 border-b border-white/10">
            <h2 className="text-lg font-extrabold text-amber-400">🍽️ Bethelmind Food &amp; Catering Service</h2>
            <span className="text-xs text-slate-400">
              Same-Day Lagos Delivery • 70% Deposit / 30% On Delivery • WhatsApp: 09026138101
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="/food-lagos"
              className="flex flex-col justify-between rounded-2xl bg-slate-900 border border-white/10 border-t-4 border-t-amber-500 p-5 hover:border-white/25 transition"
            >
              <div>
                <span className="inline-block text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 mb-3">
                  Express Kitchen
                </span>
                <h3 className="text-xl font-bold mb-2">Lagos Food Trays, Small Chops &amp; Catering</h3>
                <p className="text-sm text-slate-400 mb-5">
                  Hot smokey Jollof trays, small chops event packs, and corporate office lunch boxes. Build your custom order with instant 70/30 split.
                </p>
              </div>
              <span className="block w-full text-center font-extrabold text-sm py-3 rounded-xl bg-amber-500 text-slate-950">
                Order Food Trays →
              </span>
            </a>

            <a
              href="/catfish-lagos"
              className="flex flex-col justify-between rounded-2xl bg-slate-900 border border-white/10 border-t-4 border-t-amber-500 p-5 hover:border-white/25 transition"
            >
              <div>
                <span className="inline-block text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 mb-3">
                  Pantry &amp; Diaspora Export
                </span>
                <h3 className="text-xl font-bold mb-2">100% Sand-Free Oven-Dried Catfish</h3>
                <p className="text-sm text-slate-400 mb-5">
                  Degutted, triple-washed, gently spiced, and vacuum-sealed for 30+ day shelf life. Same-day Lagos dispatch &amp; UK/US travel packs.
                </p>
              </div>
              <span className="block w-full text-center font-extrabold text-sm py-3 rounded-xl bg-amber-500 text-slate-950">
                Order Oven-Dried Catfish →
              </span>
            </a>
          </div>
        </section>

        <footer className="mt-12 pt-5 border-t border-white/10 text-center text-xs text-slate-400">
          © 2026 <strong className="text-white">Bethelmind Digital Solutions</strong> (CAC Reg: 9912717) &amp;{" "}
          <strong className="text-white">Bethelmind Food &amp; Catering Service</strong>
        </footer>
      </div>
    </div>
  );
}
