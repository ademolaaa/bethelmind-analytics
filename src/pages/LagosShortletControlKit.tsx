import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ShieldCheck,
  FileSpreadsheet,
  FileText,
  AlertTriangle,
  ArrowRight,
  MessageCircle,
  ChevronDown,
  Lock,
  Smartphone,
  BarChart3,
} from "lucide-react";
import { useContent } from "@/context/useContent";
import { trackEvent } from "@/lib/analytics";
import { trackMetaEvent, trackLead } from "@/lib/metaPixel";
import { getWhatsAppUrls, normalizeWhatsAppPhone } from "@/lib/whatsapp";

const SELAR_CHECKOUT_URL = import.meta.env.VITE_SELAR_SHORTLET_KIT_URL as string | undefined;

const NINE_TABS = [
  { name: "1. DASHBOARD", desc: "Auto-updating Naira KPIs, Property & Month filters, Occupancy & Caution Liability." },
  { name: "2. BOOKINGS", desc: "Auto-calculates nights, booking totals, collected cash & red-flagged unpaid balances." },
  { name: "3. CAUTION_FEES", desc: "Tracks deposits, damage evidence, approved deductions, refunds & remaining liability." },
  { name: "4. EXPENSES", desc: "15 Nigerian cost categories: diesel, EKEDC/IKEDC, cleaning, repairs, internet & commissions." },
  { name: "5. CLEANING_MAINT", desc: "Housekeeping assignments, laundry turnaround, fault reporting & repair costs." },
  { name: "6. INVENTORY_ASSETS", desc: "Apartment furniture, appliances & bedding baseline to back up damage claims." },
  { name: "7. MONTHLY_REPORT", desc: "Owner-ready monthly P&L, revenue by property, expense share & caution position." },
  { name: "8. SETTINGS", desc: "Editable property names (1 to 15+ units) and standardized dropdown lists." },
  { name: "9. START_HERE", desc: "Color-coded instructions, backup steps & mobile Google Sheets guidance." },
];

const DELIVERABLES = [
  "Master Microsoft Excel Workbook (.xlsx) with protected formulas & charts",
  "Google Sheets-Compatible Workbook (.xlsx) for Android, iPhone & Drive",
  "Google Sheets & Mobile Setup Guide (PDF)",
  "Getting Started & Onboarding Guide (PDF)",
  "Shortlet Daily Operations Checklist (PDF)",
  "Guest Check-In & Check-Out Checklist (PDF)",
  "Property Cleaning & Turnover Checklist (PDF)",
  "Caution-Fee & Damage Inspection Form (PDF)",
  "Monthly Shortlet Financial Review Guide (PDF)",
  "Shortlet Expense Classification Guide (PDF)",
];

const FAQS = [
  {
    q: "Do I need advanced Excel knowledge?",
    a: "No. All formulas are pre-built and protected in the Excel version so you cannot accidentally delete them. You only type or select dropdowns in the light-blue input cells.",
  },
  {
    q: "Can I use it on my phone?",
    a: "Yes. We include a dedicated Google Sheets-compatible workbook and a step-by-step PDF showing how to open and update it in the free Google Sheets app on Android or iPhone.",
  },
  {
    q: "Can I manage multiple apartments?",
    a: "Yes. Out of the box, the SETTINGS tab supports up to 15 properties, and the Dashboard and Monthly Report let you filter by individual apartment or view all units combined.",
  },
  {
    q: "Does it work with Google Sheets?",
    a: "Yes. It uses universal SUMIFS, COUNTIFS, and TEXT formulas designed to import cleanly into Google Sheets without Excel-only formula errors.",
  },
  {
    q: "Can I customise expense categories?",
    a: "Yes. All 15 Nigerian shortlet expense categories (including Diesel/Fuel, Electricity, Cleaning, Repairs, and Agent Commissions) can be edited in the SETTINGS tab.",
  },
  {
    q: "Does it calculate guest caution-fee refunds?",
    a: "Yes. The CAUTION_FEES register tracks Caution Charged, Approved Damage Deductions, Refunds Paid, and Remaining Caution Liability—keeping deposits strictly separate from business revenue.",
  },
  {
    q: "Is this an accounting software replacement?",
    a: "No. This is an operational and financial management toolkit for day-to-day shortlet control and owner reporting. It is not a certified tax-filing or statutory accounting software replacement.",
  },
  {
    q: "How do I receive my files?",
    a: "Once your ₦12,500 payment is verified on Selar, you receive instant access to download the complete ZIP package containing both workbooks and all 8 PDF guides.",
  },
];

export default function LagosShortletControlKit() {
  const { content } = useContent();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const phoneDigits = normalizeWhatsAppPhone(content?.brand?.whatsappPhone || "2348123456789");
  const waMessage =
    "Hello Bethelmind, I want to get the Lagos Shortlet Operations, Expense & Caution-Fee Control Kit (₦12,500). Please share the verified Selar checkout link.";
  const waUrls = getWhatsAppUrls({ phoneDigits, text: waMessage });

  useEffect(() => {
    document.title = "Lagos Shortlet Operations, Expense & Caution-Fee Control Kit (₦12,500) | Bethelmind";
    trackEvent("landing_view", { product: "lagos-shortlet-control-kit", price_ngn: 12500 });
    trackMetaEvent("ViewContent", {
      content_name: "Lagos Shortlet Operations, Expense & Caution-Fee Control Kit",
      content_type: "product",
      value: 12500,
      currency: "NGN",
    });
  }, []);

  const handlePrimaryCheckout = (location: string) => {
    trackEvent("booking_click", { product: "lagos-shortlet-control-kit", cta_location: location });
    trackMetaEvent("InitiateCheckout", {
      content_name: "Lagos Shortlet Operations, Expense & Caution-Fee Control Kit",
      value: 12500,
      currency: "NGN",
    });
    if (SELAR_CHECKOUT_URL) {
      try {
        const target = new URL(SELAR_CHECKOUT_URL);
        const currentParams = new URLSearchParams(window.location.search);
        ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"].forEach((k) => {
          const val = currentParams.get(k);
          if (val && !target.searchParams.has(k)) target.searchParams.set(k, val);
        });
        window.open(target.toString(), "_blank", "noopener,noreferrer");
      } catch {
        window.open(SELAR_CHECKOUT_URL, "_blank", "noopener,noreferrer");
      }
      return;
    }
    setCheckoutNotice(true);
  };

  const handleWhatsAppClick = (location: string) => {
    trackEvent("whatsapp_click", { product: "lagos-shortlet-control-kit", cta_location: location });
    trackLead({ content_name: "Lagos Shortlet Control Kit WhatsApp", value: 12500, currency: "NGN" });
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans">
      {/* SECTION 1: HERO */}
      <section className="relative border-b border-slate-800 bg-gradient-to-b from-[#102A43] via-slate-950 to-slate-950 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-950/80 border border-teal-700/60 px-3.5 py-1 text-xs font-semibold tracking-wide text-teal-300 uppercase">
              <FileSpreadsheet className="w-3.5 h-3.5" /> Built for Lagos Shortlet Operators
            </span>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Stop Losing Track of Your Shortlet Money. Manage Every Booking, Expense and Guest Caution Fee in One Simple System.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              A practical Excel and Google Sheets management toolkit designed for Lagos shortlet owners and property managers who want better control over their bookings, operating expenses, guest deposits and property operations.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
              <button
                type="button"
                onClick={() => handlePrimaryCheckout("hero")}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-4 text-base transition shadow-lg cursor-pointer"
              >
                Get the Complete Shortlet Control Kit — ₦12,500
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#whats-inside"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 hover:bg-slate-800 text-slate-100 font-semibold px-6 py-4 text-base transition"
              >
                See What Is Inside
              </a>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-teal-400" /> Excel + Google Sheets Included</span>
              <span className="inline-flex items-center gap-1.5"><Smartphone className="w-4 h-4 text-teal-400" /> Works on Laptop &amp; Mobile</span>
              <span className="inline-flex items-center gap-1.5"><Lock className="w-4 h-4 text-teal-400" /> One-Time ₦12,500 Payment</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-2xl">
              <img
                src="/images/shortlet-kit/01_Dashboard_Mockup.png"
                alt="Bethelmind Lagos Shortlet Control Kit Executive Financial Dashboard Preview"
                className="w-full h-auto object-cover"
                loading="eager"
              />
            </div>
            <p className="text-center text-xs text-slate-400">
              Actual preview from the 9-tab workbook (showing Lagos Nov–Dec 2026 demonstration figures).
            </p>
          </div>
        </div>
      </section>

      {/* Checkout Notice Panel if VITE_SELAR_SHORTLET_KIT_URL is not yet configured */}
      {checkoutNotice && (
        <div className="max-w-6xl mx-auto mt-6" role="dialog" aria-modal="false">
          <div className="max-w-lg rounded-xl bg-slate-900 border-2 border-emerald-500/70 p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white">Complete Your Order via Selar / WhatsApp</h3>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Instant checkout is handled via our verified Selar store. Click below to request the live ₦12,500 Selar checkout link on WhatsApp and receive immediate confirmation once paid.
            </p>
            <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
              <a
                href={waUrls.universal}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppClick("checkout_modal")}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-3 text-sm"
              >
                <MessageCircle className="w-4 h-4" /> Get Selar Link on WhatsApp (₦12,500)
              </a>
              <button
                type="button"
                onClick={() => setCheckoutNotice(false)}
                className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: THE CUSTOMER PROBLEM */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">
            Why Many Lagos Shortlets Stay Booked — Yet Still Lose Money
          </h2>
          <p className="mt-3 text-slate-400 text-center max-w-2xl mx-auto">
            Managing apartments in Lekki, VI, Ikoyi, or Ikeja via WhatsApp chats and paper notes creates silent profit leaks every single month:
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Untracked Diesel & EKEDC/IKEDC Bills", text: "Frequent generator refills and prepaid meter top-ups eat into margins without being tied to each apartment." },
              { title: "Forgotten Cleaning & Repair Costs", text: "Turnover laundry, AC gas refills, and plumbing callouts get paid in cash and missed at month-end." },
              { title: "Unpaid Guest Balances", text: "Partial transfers and extended stays slip through the cracks when check-in/out records live in chat threads." },
              { title: "Poor Caution-Fee Records", text: "Mixing refundable ₦50,000–₦100,000 caution deposits with rent makes cash look higher than real profit." },
              { title: "Unclear Unit Performance", text: "If you run 2+ apartments, you cannot tell which unit is actually profitable after utilities and commissions." },
              { title: "Messy Month-End Owner Reports", text: "Co-hosts and managers spend hours scrambling for receipts when owners ask for monthly numbers." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
                <AlertTriangle className="w-5 h-5 text-amber-400 mb-2.5" />
                <h3 className="font-bold text-white text-base">{item.title}</h3>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: THE SOLUTION (9-TAB WORKBOOK) */}
      <section id="whats-inside" className="py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              One Connected 9-Tab Operating System
            </h2>
            <p className="mt-3 text-slate-400">
              Enter your bookings, caution fees, and expenses once in the blue input cells—your Dashboard and Monthly Report update automatically.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NINE_TABS.map((tab) => (
              <div key={tab.name} className="rounded-xl border border-slate-800 bg-slate-950 p-5">
                <div className="flex items-center gap-2 text-teal-400 font-bold text-sm">
                  <BarChart3 className="w-4 h-4" /> {tab.name}
                </div>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{tab.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: THE CAUTION-FEE DIFFERENCE */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80">
        <div className="max-w-5xl mx-auto grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-400">The Caution-Fee Difference</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
              Never Mistake Refundable Guest Deposits for Business Profit
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              Our dedicated <code className="text-teal-300">CAUTION_FEES</code> ledger strictly separates refundable security deposits from your booking income and tracks documented deductions, refunds, and outstanding liabilities.
            </p>
            <div className="mt-5 rounded-xl border border-teal-800/60 bg-teal-950/30 p-5 space-y-2 text-sm">
              <p className="font-bold text-teal-300">Worked Example (Fictional Demo Data):</p>
              <p className="text-slate-200">• Guest Booking Charge: <strong>₦150,000</strong> (Recorded as Booking Revenue)</p>
              <p className="text-slate-200">• Caution Fee Collected: <strong>₦50,000</strong> (Recorded as Liability, NOT Revenue)</p>
              <p className="text-slate-200">• Documented Checkout Damage Deduction: <strong>₦10,000</strong></p>
              <p className="text-slate-200">• Net Refund Paid to Guest: <strong>₦40,000</strong></p>
              <p className="text-teal-300 font-semibold pt-1">→ Remaining Caution Liability: ₦0 | Booking Revenue stays ₦150,000</p>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Note: Proper documentation supports fair deductions, though no spreadsheet can guarantee physical recovery of damages.
            </p>
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900 shadow-xl">
            <img
              src="/images/shortlet-kit/02_Caution_Fee_Register_Mockup.png"
              alt="Bethelmind Caution-Fee and Guest Accountability Register Mockup"
              className="w-full h-auto object-cover"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* SECTION 5 & 6: DELIVERABLES + WHO SHOULD BUY */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80 bg-slate-900/30">
        <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-white">What You Receive Inside the Kit</h2>
            <ul className="mt-5 space-y-2.5">
              {DELIVERABLES.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <FileText className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl overflow-hidden border border-slate-700">
              <img
                src="/images/shortlet-kit/03_Complete_Bundle_Mockup.png"
                alt="Complete Bethelmind Shortlet Control Kit Bundle Contents"
                className="w-full h-auto object-cover"
                loading="eager"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
              <h2 className="text-2xl font-bold text-white">Who Should Buy This?</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>• <strong>Shortlet Apartment Owners</strong> managing 1 to 15+ units in Lagos or across Nigeria.</li>
                <li>• <strong>Co-Hosts &amp; Property Managers</strong> who need clean monthly owner reports.</li>
                <li>• <strong>Airbnb, Booking.com &amp; Direct-WhatsApp Hosts</strong> tired of notebooks and disconnected spreadsheets.</li>
              </ul>
            </div>

            {/* SECTION 7: PRICING */}
            <div className="rounded-xl border-2 border-teal-500 bg-slate-950 p-6 shadow-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400">One-Time Investment</span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-white">₦12,500</span>
                <span className="text-sm text-slate-400">No monthly subscription</span>
              </div>
              <p className="mt-3 text-sm text-slate-300">
                <strong>Know What Your Shortlet Earns, What It Spends, and What You Owe Your Guests.</strong> Includes the Excel workbook, Google Sheets-compatible version, all 8 operational PDF guides, and instant digital download via Selar.
              </p>
              <button
                type="button"
                onClick={() => handlePrimaryCheckout("pricing_card")}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-3.5 text-base transition cursor-pointer"
              >
                Get the Complete Shortlet Control Kit — ₦12,500
              </button>
              <p className="mt-3 text-xs text-slate-400 text-center">
                Final inclusive price (₦12,500; seller absorbs Selar transaction fee). Defective or corrupted files are replaced or refunded under Nigerian FCCPA rules. WhatsApp enquiries are used solely for order support in line with NDPA 2023.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: HOW IT WORKS */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center">How It Works</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "1", title: "Purchase Securely", text: "Pay ₦12,500 once via Selar (card, bank transfer, or USSD)." },
              { step: "2", title: "Download Toolkit", text: "Download the verified ZIP bundle immediately after payment." },
              { step: "3", title: "Open Excel or Sheets", text: "Use on your laptop in Excel or import to Google Sheets on mobile." },
              { step: "4", title: "Add Properties", text: "Enter your apartment names in SETTINGS and start tracking." },
            ].map((s) => (
              <div key={s.step} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
                <span className="inline-flex w-7 h-7 items-center justify-center rounded-full bg-teal-500 text-slate-950 font-bold text-sm">
                  {s.step}
                </span>
                <h3 className="mt-3 font-bold text-white">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: FAQ */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">Frequently Asked Questions</h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((item, idx) => (
              <div key={item.q} className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-white text-sm sm:text-base cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? "rotate-180" : ""}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-4 text-sm text-slate-300 leading-relaxed">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-t from-[#102A43] to-slate-950 text-center">
        <div className="max-w-2xl mx-auto">
          <ShieldCheck className="w-10 h-10 text-teal-400 mx-auto mb-3" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Take Control of Your Shortlet Operations Today.
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Stop guessing your monthly profit or risking caution-fee disputes. Start using a structured, Naira-native operating kit built for Lagos hosts.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3.5">
            <button
              type="button"
              onClick={() => handlePrimaryCheckout("final_cta")}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-7 py-4 text-base transition cursor-pointer"
            >
              Buy the Complete Kit — ₦12,500
            </button>
            <a
              href={waUrls.universal}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWhatsAppClick("final_cta_wa")}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-4 text-base transition"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" /> Ask a Question on WhatsApp
            </a>
          </div>
          <p className="mt-5 text-xs text-slate-500">
            Disclaimer: Operational &amp; financial management toolkit for internal tracking; not a substitute for certified accounting or legal advice.
          </p>
        </div>
      </section>
    </div>
  );
}
