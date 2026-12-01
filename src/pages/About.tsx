import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { useSeo } from "@/lib/seo";
import {
  Building2,
  ShieldCheck,
  Award,
  Globe,
  Code2,
  Cpu,
  Boxes,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Laptop,
  CreditCard,
  Layers,
  Phone,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/formation-space-logo.png";

const pillars = [
  {
    icon: Building2,
    title: "UK Limited Company Formation",
    href: "/uk-services/uk-ltd-formation",
    desc: "Companies House filing for UK residents and international entrepreneurs with registered office address, director privacy, and HMRC UTR number.",
  },
  {
    icon: ShieldCheck,
    title: "US LLC Formation & State Filing",
    href: "/usa-services/us-llc-formation",
    desc: "State filing across Wyoming, Delaware, New Mexico & Florida, IRS EIN obtaining, and mandatory FinCEN BOI compliance reporting.",
  },
  {
    icon: CreditCard,
    title: "Wise & PayPal Business Account Guidance",
    href: "/banks-payment-solutions",
    desc: "End-to-end guidance for business banking setup, multi-currency accounts, and merchant payment gateways including Wise, PayPal, and Stripe.",
  },
  {
    icon: Sparkles,
    title: "Fastify Business Services",
    href: "/uk-services/fastify",
    desc: "Expedited operational setups and business infrastructure solutions designed to get your corporate presence up and running rapidly.",
  },
  {
    icon: Laptop,
    title: "Modern Web & Digital Solutions",
    href: "/web-development",
    desc: "Professional business website development to showcase your brand, acquire international clients, and build digital authority.",
  },
  {
    icon: Layers,
    title: "Companies House & IRS Tax Filings",
    href: "/uk-compliance",
    desc: "Ongoing corporate compliance, confirmation statement filings, authentication codes, and IRS U.S. tax preparation assistance.",
  },
];

const values = [
  { title: "Build", desc: "Solid legal foundation through accredited corporate registration in the UK and USA." },
  { title: "Grow", desc: "Seamless financial infrastructure with verified business banking and payment processing." },
  { title: "Transform", desc: "Long-term compliance, digital reach, and professional support that scales with your ambition." },
];

export const About = () => {
  useSeo({
    title: "About Us | Formation Space Ltd — Build • Grow • Transform",
    description:
      "Learn about Formation Space Ltd — specialist provider of UK LTD & US LLC company formations, Fastify services, Wise & PayPal business banking guidance, and corporate compliance.",
    path: "/about",
  });

  return (
    <Layout>
      <div className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Hero Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Official Brand Story</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              About <span className="text-gradient">Formation Space Ltd</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              We empower founders and entrepreneurs across the globe to establish, operate, and scale legitimate corporate entities with confidence.
            </p>
          </div>

          {/* Logo Showcase & Mission */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20 p-8 sm:p-12 rounded-3xl glass border border-primary/20">
            <div className="flex justify-center">
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-white/20 max-w-md w-full">
                <img
                  src={logo}
                  alt="Formation Space Ltd — Build • Grow • Transform"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Our Mission: <span className="text-gradient">Build • Grow • Transform</span>
              </h2>
              <p className="text-foreground/90 leading-relaxed mb-4">
                Formation Space Ltd was created to eliminate the friction, complexity, and bureaucratic obstacles that international founders face when incorporating businesses in the UK and USA.
              </p>
              <p className="text-foreground/80 leading-relaxed mb-6">
                From securing Companies House approval and HMRC UTR numbers to assisting with Wise and PayPal business accounts, our focus is delivering reliable, transparent, and responsive service every step of the way.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:03170062959"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  <Phone className="w-4 h-4" /> Phone / WhatsApp: 03170062959
                </a>
                <a
                  href="mailto:formationspaceltd@gmail.com"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  <Mail className="w-4 h-4" /> formationspaceltd@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">Our Guiding Pillars</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {values.map((v) => (
                <div key={v.title} className="p-6 rounded-2xl bg-card border border-border/60 hover:border-primary/40 transition">
                  <div className="text-2xl font-bold text-gradient mb-2">{v.title}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pillars of Service */}
          <div className="mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">Comprehensive Corporate Solutions</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pillars.map((p) => {
                const IconComp = p.icon;
                return (
                  <div key={p.title} className="p-6 rounded-2xl glass border border-border/50 hover:border-primary/40 transition flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 grid place-items-center mb-4">
                        <IconComp className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-bold mb-2">{p.title}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                    </div>
                    <Link to={p.href} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mt-auto">
                      Learn More <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Box */}
          <div className="text-center p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-primary/15 to-card border border-primary/30">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-sm sm:text-base">
              Speak with our formation specialists today via WhatsApp or email to get your UK LTD or US LLC launched quickly.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild variant="hero" size="lg" className="rounded-full">
                <Link to="/uk-services/uk-ltd-formation">
                  Start UK Formation <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
              <a
                href="https://wa.me/923170062959"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#06130a] font-semibold transition"
              >
                Chat on WhatsApp: 03170062959
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
