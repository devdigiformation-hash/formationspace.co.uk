import { Link } from "react-router-dom";
import { Building2, TrendingUp, Sparkles, ArrowRight, ShieldCheck, CreditCard, Laptop, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const pillars = [
  {
    step: "01",
    tagline: "PHASE ONE",
    title: "BUILD",
    subtitle: "Solid Legal Corporate Foundation",
    description: "Incorporate with full legal legitimacy. We handle Companies House filings, state registrations, registered office addresses, and official identification codes.",
    icon: Building2,
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    border: "hover:border-amber-500/50",
    badgeColor: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    services: [
      "UK Limited Company (LTD) Formation",
      "US Limited Liability Company (LLC) Filing",
      "Companies House ID Verification (1-Hour personal code)",
      "Registered Office & Director Service Address",
      "HMRC UTR & IRS EIN / ITIN Acquisition",
    ],
    link: "/uk-services/uk-ltd-formation",
    linkText: "Explore Formations",
  },
  {
    step: "02",
    tagline: "PHASE TWO",
    title: "GROW",
    subtitle: "Verified Global Banking & Payment Infrastructure",
    description: "Connect your new business to global commerce. We guide you through multi-currency business banking and merchant accounts to receive client payments worldwide.",
    icon: CreditCard,
    gradient: "from-primary/25 via-primary/10 to-transparent",
    border: "hover:border-primary/50",
    badgeColor: "bg-primary/20 text-primary border-primary/30",
    services: [
      "Wise Business Multi-Currency Account Assistance",
      "PayPal Corporate Merchant Gateway Setup",
      "Stripe Account Compliance Preparation",
      "UK & US Domestic Bank Verification Guidance",
      "International IBAN & Debit Card Integration",
    ],
    link: "/banks-payment-solutions",
    linkText: "Explore Banking",
  },
  {
    step: "03",
    tagline: "PHASE THREE",
    title: "TRANSFORM",
    subtitle: "Digital Authority, Fastify & Ongoing Compliance",
    description: "Scale your enterprise into a recognized international brand. Benefit from our Fastify rapid services, annual corporate filings, and a custom business website.",
    icon: Sparkles,
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    border: "hover:border-emerald-500/50",
    badgeColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    services: [
      "Fastify Accelerated Business Setup Services",
      "Free Custom Business Website (Special Promo Included)",
      "Companies House Confirmation Statements & Filing",
      "IRS U.S. Annual Tax Returns & FinCEN BOI Reports",
      "Dedicated WhatsApp Support & Lifetime Compliance Advisory",
    ],
    link: "/web-development",
    linkText: "Explore Digital Solutions",
  },
];

export const FormationPillars = () => {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-card/40 border-y border-border/60">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-semibold mb-4 uppercase tracking-widest">
            The Formation Space Framework
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-5">
            How We Turn Ideas Into <span className="text-gradient">Thriving Global Enterprises</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Our three-phase lifecycle covers everything an entrepreneur needs: from incorporation and banking to digital presence and compliance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className={`group relative rounded-3xl p-8 bg-card border border-border/70 ${p.border} transition-all duration-300 hover:-translate-y-1.5 shadow-xl flex flex-col justify-between overflow-hidden`}
              >
                {/* Background soft ambient tint */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} 
                />

                <div className="relative z-10">
                  {/* Top Bar with Step & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className={`text-[11px] font-bold tracking-widest px-3 py-1 rounded-full border ${p.badgeColor}`}>
                      {p.tagline} • STAGE {p.step}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-secondary/80 border border-border grid place-items-center group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-2">
                    {p.title}
                  </h3>
                  <div className="text-xs font-semibold text-primary mb-4">
                    {p.subtitle}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {p.description}
                  </p>

                  {/* Service list items */}
                  <div className="space-y-2.5 pt-4 border-t border-border/60 mb-8">
                    {p.services.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground/90">
                        <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 pt-2">
                  <Button asChild variant="hero" size="sm" className="w-full rounded-xl text-xs font-semibold">
                    <Link to={p.link}>
                      {p.linkText} <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FormationPillars;
