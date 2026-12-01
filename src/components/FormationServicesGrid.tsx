import { Link } from "react-router-dom";
import { 
  Building2, 
  Zap, 
  CreditCard, 
  Landmark, 
  FileCheck2, 
  ReceiptText, 
  ArrowRight, 
  Check, 
  ShieldCheck,
  Laptop
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Building2,
    badge: "Core Service",
    title: "LLC & LTD Formation",
    description: "End-to-end company formation for UK Limited companies and USA LLCs. Includes official registry e-filing, certified articles, registered office address, and statutory documents.",
    bullets: [
      "Companies House UK LTD e-registration in 24–48 hours",
      "USA LLC state filing across Wyoming, Delaware & Florida",
      "Articles of Organization & Certificate of Incorporation",
      "Full compliance for non-residents and global founders",
    ],
    link: "/uk-services/uk-ltd-formation",
    linkText: "Start Formation",
    tag: "UK & USA",
  },
  {
    icon: Zap,
    badge: "Accelerated",
    title: "Fastify Business Solutions",
    description: "Expedited operational setups and express corporate documentation. Designed for fast-moving founders who need quick legal readiness and streamlined filings.",
    bullets: [
      "Priority queue for document filing & validation",
      "Accelerated corporate compliance workflows",
      "Rapid ID verification & Companies House personal code",
      "Direct dedicated account executive support",
    ],
    link: "/uk-services/fastify",
    linkText: "Explore Fastify",
    tag: "Express",
  },
  {
    icon: CreditCard,
    badge: "Global Banking",
    title: "Wise Business Bank Account",
    description: "Comprehensive assistance to open and verify your international Wise Business multi-currency accounts, receive payments in 40+ currencies, and access global debit cards.",
    bullets: [
      "Assisted application prep for non-resident owners",
      "Multi-currency accounts with UK, US & EU local details",
      "Zero hidden FX fees and transparent currency conversions",
      "Debit cards for corporate expense management",
    ],
    link: "/banks-payment-solutions/wise",
    linkText: "Wise Account Setup",
    tag: "Multi-Currency",
  },
  {
    icon: Landmark,
    badge: "Merchant Gateway",
    title: "PayPal Business Account",
    description: "Guidance for setting up and verifying verified PayPal Business accounts for your UK LTD or US LLC, enabling seamless client checkouts and marketplace payouts.",
    bullets: [
      "Step-by-step account configuration assistance",
      "Integration guidance for Shopify, WooCommerce & websites",
      "Compliance document readiness for smooth verification",
      "International customer checkout support",
    ],
    link: "/banks-payment-solutions/paypal",
    linkText: "PayPal Solutions",
    tag: "Global Payments",
  },
  {
    icon: FileCheck2,
    badge: "Regulatory Filing",
    title: "Companies House Services",
    description: "Full spectrum of statutory UK corporate filings, including 1-Hour Director ID verification personal codes, annual confirmation statements (CS01), and company changes.",
    bullets: [
      "Companies House 1-Hour Director ID Verification",
      "Confirmation Statement (CS01) annual submission",
      "Registered Office & Director Service Address service",
      "Company name, director, or PSC official updates",
    ],
    link: "/uk-services/ltd-id-verification",
    linkText: "Companies House Filings",
    tag: "Statutory UK",
  },
  {
    icon: ReceiptText,
    badge: "U.S. Federal",
    title: "IRS U.S. TAX & EIN / ITIN",
    description: "Official United States federal tax services. We assist non-residents with EIN (Employer Identification Number) acquisition without SSN, ITIN, and annual IRS return compliance.",
    bullets: [
      "IRS EIN acquisition without requiring a US Social Security Number",
      "ITIN (Individual Taxpayer Identification Number) guidance",
      "Annual LLC tax filing assistance (Forms 5472 & 1120)",
      "FinCEN BOI (Beneficial Ownership) compliance submission",
    ],
    link: "/usa-services/ein-number",
    linkText: "IRS Tax Assistance",
    tag: "IRS Compliance",
  },
];

export const FormationServicesGrid = () => {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-semibold mb-4 uppercase tracking-widest">
            Complete Suite of Solutions
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            Specialized Corporate &amp; <span className="text-gradient">Financial Services</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Everything your enterprise requires to incorporate, bank, and stay compliant in the world's most reputable commercial jurisdictions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="group relative rounded-3xl p-7 sm:p-8 bg-card border border-border/70 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Top tags */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/25">
                      {s.badge}
                    </span>
                    <span className="text-[11px] font-semibold text-muted-foreground/80 px-2 py-0.5 rounded-md bg-secondary">
                      {s.tag}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="w-14 h-14 rounded-2xl bg-secondary/80 border border-border/80 grid place-items-center mb-5 group-hover:scale-105 group-hover:border-primary/40 transition-all">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
                    {s.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                    {s.description}
                  </p>

                  {/* Bullets */}
                  <div className="space-y-2 pt-4 border-t border-border/50 mb-6">
                    {s.bullets.map((b, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-foreground/85">
                        <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Button asChild variant="hero" size="sm" className="w-full rounded-xl text-xs font-semibold py-5">
                    <Link to={s.link}>
                      {s.linkText} <ArrowRight className="w-4 h-4 ml-1.5" />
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

export default FormationServicesGrid;
