import { Link } from "react-router-dom";
import { Award, Building2, ShieldCheck, ArrowRight, Zap, CheckCircle2, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/formation-space-logo.png";
import { trackWhatsAppClick } from "@/lib/analytics";

const highlights = [
  { icon: Building2, value: "UK & US", label: "Corporate Formations & E-Filing" },
  { icon: ShieldCheck, value: "100%", label: "Direct Regulatory Compliance" },
  { icon: Award, value: "Global", label: "Business Banking & Payment Gateways" },
];

const DigiAbout = () => (
  <section className="ivory-surface py-14 md:py-16 relative overflow-hidden bg-[#F6EFE6] text-[#2A170B] border-y border-[#E2D4C3]">
    <div className="absolute top-1/3 -left-32 w-[420px] h-[420px] rounded-full bg-[#8C4517]/10 blur-3xl pointer-events-none" />

    <div className="container mx-auto px-4 relative z-10">
      <div className="grid lg:grid-cols-[auto,1fr] gap-12 lg:gap-16 lg:items-center max-w-6xl mx-auto">
        {/* Brand emblem showcase — transparent brown logo directly on warm champagne canvas */}
        <div className="flex flex-col items-center lg:items-start">
          <div className="relative mx-auto lg:mx-0 flex flex-col items-center lg:items-start group">
            <img
              src={logo}
              alt="Formation Space Ltd — Build • Grow • Transform"
              className="w-72 sm:w-80 md:w-88 h-auto object-contain transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              width={350}
              height={240}
            />
            {/* Official service badge placed cleanly below logo so emblem & tagline remain unobstructed */}
            <div className="mt-5 bg-white/95 rounded-2xl px-4 py-3 shadow-sm border border-[#DECBB6] inline-block">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#8C4517]" />
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[#8C4517] font-bold">
                    Official Service
                  </div>
                  <div className="text-xs font-semibold text-[#2A170B]">Build • Grow • Transform</div>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="hidden lg:grid grid-cols-1 gap-3 w-full mt-10">
            {highlights.map((s) => (
              <div key={s.label} className="bg-white/80 backdrop-blur-sm border border-[#DFD1BF] shadow-sm rounded-xl p-4 flex items-center gap-3">
                <s.icon className="w-5 h-5 text-[#8C4517] flex-shrink-0" />
                <div>
                  <div className="text-xl font-bold text-[#8C4517] leading-none">{s.value}</div>
                  <div className="text-[11px] uppercase tracking-wider text-[#5E4A3A] mt-1 leading-snug">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8C4517]/10 border border-[#8C4517]/25 text-[#8C4517] text-xs font-semibold mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>Formation Space Ltd</span>
          </div>

          <h2 data-reveal="rise" className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12] mb-4 text-[#2A170B]">
            Empowering Global Businesses to <em className="not-italic text-[#8C4517]">Build, Grow &amp; Transform</em>
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-[#3B2618] mb-6">
            <strong>Formation Space Ltd</strong> is a dedicated corporate formation and business growth partner, delivering fast, reliable, and end-to-end company registration and banking assistance for founders worldwide.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8 text-left">
            <div className="p-4 rounded-xl bg-white/80 border border-[#DFD1BF] shadow-sm">
              <div className="flex items-center gap-2 font-semibold text-[#2A170B] mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#8C4517]" />
                UK Ltd &amp; US LLC Formation
              </div>
              <p className="text-xs text-[#5E4A3A] leading-relaxed">
                Direct registration with Companies House &amp; state filing, registered office address, and full legal documentation.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/80 border border-[#DFD1BF] shadow-sm">
              <div className="flex items-center gap-2 font-semibold text-[#2A170B] mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#8C4517]" />
                Wise &amp; PayPal Assistance
              </div>
              <p className="text-xs text-[#5E4A3A] leading-relaxed">
                Step-by-step guidance for setting up international business banking accounts and multi-currency merchant payment solutions.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/80 border border-[#DFD1BF] shadow-sm">
              <div className="flex items-center gap-2 font-semibold text-[#2A170B] mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#8C4517]" />
                Fastify &amp; Digital Growth
              </div>
              <p className="text-xs text-[#5E4A3A] leading-relaxed">
                Accelerated business setup and bespoke digital presence solutions designed to launch your brand online.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/80 border border-[#DFD1BF] shadow-sm">
              <div className="flex items-center gap-2 font-semibold text-[#2A170B] mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#8C4517]" />
                Companies House &amp; IRS Tax
              </div>
              <p className="text-xs text-[#5E4A3A] leading-relaxed">
                HMRC UTR codes, authentication codes, confirmation statements, EIN and ITIN guidance.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <Button asChild size="lg" className="rounded-full bg-[#2A170B] hover:bg-[#432512] text-[#FAF5EF] shadow-md">
              <Link to="/uk-services/uk-ltd-formation">
                Start Your Formation <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
            <a
              href="https://wa.me/923170062959"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("about_cta")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#06130a] font-semibold transition-all shadow-md"
            >
              WhatsApp Us: 03170062959
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default DigiAbout;
