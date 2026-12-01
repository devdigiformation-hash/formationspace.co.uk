import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Building2, 
  ShieldCheck, 
  Globe2, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  CreditCard, 
  Laptop, 
  Sparkles,
  Phone,
  Clock,
  Layers
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/formation-space-logo.png";
import { trackWhatsAppClick } from "@/lib/analytics";

interface TabOption {
  id: string;
  badge: string;
  title: string;
  jurisdiction: string;
  turnaround: string;
  features: string[];
  ctaLink: string;
  ctaText: string;
  popular?: boolean;
}

const serviceTabs: TabOption[] = [
  {
    id: "uk-ltd",
    badge: "Most Popular",
    title: "UK Limited Company Formation",
    jurisdiction: "United Kingdom (Companies House)",
    turnaround: "24–48 Hours",
    features: [
      "Companies House official e-filing & registration",
      "Certificate of Incorporation + Memorandum & Articles",
      "UK Registered Office Address options available",
      "Director privacy & HMRC UTR guidance included",
      "Qualifies for Free Business Website design package",
    ],
    ctaLink: "/uk-services/uk-ltd-formation",
    ctaText: "Start UK Formation",
    popular: true,
  },
  {
    id: "us-llc",
    badge: "Non-Resident Friendly",
    title: "US LLC Formation & State Filing",
    jurisdiction: "Wyoming • Delaware • New Mexico • Florida",
    turnaround: "2–5 Business Days",
    features: [
      "Registered Agent & official state certificate",
      "IRS EIN (Federal Tax ID) without US SSN requirement",
      "Operating Agreement & banking resolution",
      "FinCEN BOI (Beneficial Ownership) compliance filing",
      "Qualifies for Free Business Website design package",
    ],
    ctaLink: "/usa-services/us-llc-formation",
    ctaText: "Form US LLC",
  },
  {
    id: "banking",
    badge: "Financial Engine",
    title: "Wise & PayPal Business Account Setup",
    jurisdiction: "Global Multi-Currency Solutions",
    turnaround: "Assisted Guidance",
    features: [
      "Assistance for Wise multi-currency business banking",
      "PayPal corporate account setup & merchant verification",
      "Stripe payment gateway compliance readiness",
      "Complete documentation pack preparation",
      "Qualifies for Free Business Website design package",
    ],
    ctaLink: "/banks-payment-solutions",
    ctaText: "Explore Banking Solutions",
  },
  {
    id: "fastify",
    badge: "Speed Delivery",
    title: "Fastify Business Accelerator",
    jurisdiction: "Expedited Corporate Setup",
    turnaround: "Same-Day Priority",
    features: [
      "Fast-track priority filing & documentation",
      "Rapid corporate verification processing",
      "Companies House ID verification priority queue",
      "Dedicated account manager on WhatsApp",
      "Qualifies for Free Business Website design package",
    ],
    ctaLink: "/uk-services/fastify",
    ctaText: "Get Fastify Support",
  },
];

export const FormationHero = () => {
  const [activeTab, setActiveTab] = useState<string>("uk-ltd");
  const selected = serviceTabs.find((t) => t.id === activeTab) || serviceTabs[0];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-background">
      {/* Luxurious ambient mesh lighting */}
      <div 
        aria-hidden 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.35)_0%,hsl(var(--accent)/0.15)_35%,transparent_70%)] blur-3xl" 
      />
      <div 
        aria-hidden 
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/20 blur-[100px] pointer-events-none" 
      />
      <div 
        aria-hidden 
        className="absolute top-1/2 -right-32 w-[480px] h-[480px] rounded-full bg-accent/15 blur-[120px] pointer-events-none" 
      />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        {/* Promotional Banner Callout */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full bg-gradient-to-r from-primary/25 via-accent/20 to-primary/25 border border-primary/40 shadow-sm backdrop-blur-md animate-fade-up">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-foreground flex items-center gap-1.5">
              <span>🎁 Special Launch Offer:</span>
              <span className="text-primary font-bold">Get a FREE Website with Any Service!</span>
              <span className="text-[11px] opacity-75 hidden md:inline">(Domain purchased separately)</span>
            </span>
          </div>
        </div>

        {/* Two-Column Grid: Narrative Left, Interactive Console Right */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Brand Statement & Authority */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-secondary/80 border border-border/80 text-primary text-xs font-semibold mb-4 tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              Formation Space Ltd • Corporate Headquarters
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.08] mb-6">
              The Dedicated Space to{" "}
              <span className="bg-gradient-to-r from-[#D4A373] via-[#E6B980] to-[#C88A58] bg-clip-text text-transparent">
                Build, Grow &amp; Transform
              </span>{" "}
              Your Global Company.
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
              Fast, fully-managed UK LTD &amp; US LLC company formation, Fastify accelerated setups, verified Wise &amp; PayPal business account assistance, and ongoing Companies House &amp; IRS compliance — backed by personal human support.
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 py-4 mb-8 border-y border-border/60 max-w-xl mx-auto lg:mx-0 text-left">
              <div>
                <div className="text-2xl font-bold text-foreground">24–48h</div>
                <div className="text-xs text-muted-foreground mt-0.5">Average Turnaround</div>
              </div>
              <div className="border-l border-border/60 pl-4">
                <div className="text-2xl font-bold text-foreground">100%</div>
                <div className="text-xs text-muted-foreground mt-0.5">Direct Compliance</div>
              </div>
              <div className="border-l border-border/60 pl-4">
                <div className="text-2xl font-bold text-primary font-semibold">Free Site</div>
                <div className="text-xs text-muted-foreground mt-0.5">With Any Order</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <Button asChild variant="hero" size="lg" className="rounded-full w-full sm:w-auto px-8 py-6 text-base font-semibold shadow-xl">
                <Link to="/uk-services/uk-ltd-formation">
                  Start UK LTD Formation <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <a
                href="https://wa.me/923170062959?text=Hello%20Formation%20Space%20Ltd%2C%20I%20am%20ready%20to%20order%20a%20service%20and%20claim%20my%20Free%20Website%20offer."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("hero_whatsapp_direct")}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#06130a] font-semibold text-base transition-all shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                <Phone className="w-4 h-4 fill-current" />
                WhatsApp: 03170062959
              </a>
            </div>

            {/* Trust Points */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-primary" /> Companies House Direct
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-primary" /> IRS EIN &amp; ITIN
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-primary" /> Wise &amp; PayPal Readiness
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-primary" /> No Hidden Fees
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Formation Space Launch Console */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl p-6 sm:p-8 bg-card/90 border border-primary/30 shadow-2xl backdrop-blur-xl">
              {/* Tab Selector Header */}
              <div className="flex items-center justify-between gap-1 p-1 bg-secondary/80 rounded-2xl mb-6 overflow-x-auto">
                {serviceTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                      activeTab === tab.id
                        ? "bg-primary text-primary-foreground shadow-md scale-[1.02]"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.id === "uk-ltd" && "🇬🇧 UK LTD"}
                    {tab.id === "us-llc" && "🇺🇸 US LLC"}
                    {tab.id === "banking" && "💳 Banking"}
                    {tab.id === "fastify" && "⚡ Fastify"}
                  </button>
                ))}
              </div>

              {/* Console Body */}
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
                    <Sparkles className="w-3 h-3" />
                    {selected.badge}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    Speed: <strong className="text-foreground">{selected.turnaround}</strong>
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                    {selected.title}
                  </h3>
                  <p className="text-xs text-primary font-medium mt-1">
                    Jurisdiction: {selected.jurisdiction}
                  </p>
                </div>

                {/* Features list */}
                <div className="space-y-2.5 pt-2 border-t border-border/50">
                  {selected.features.map((f, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground/90">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                {/* Special Promotional Callout inside console */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-primary/15 via-accent/10 to-primary/10 border border-primary/30 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/20 text-primary grid place-items-center shrink-0">
                    <Laptop className="w-5 h-5" />
                  </div>
                  <div className="text-xs">
                    <div className="font-semibold text-foreground">Free Business Website Included</div>
                    <div className="text-[11px] text-muted-foreground">Get a custom website design free with this order!</div>
                  </div>
                </div>

                {/* CTA Action */}
                <div className="pt-2">
                  <Button asChild variant="hero" size="lg" className="w-full rounded-2xl font-semibold py-6 shadow-lg">
                    <Link to={selected.ctaLink}>
                      {selected.ctaText} <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FormationHero;
