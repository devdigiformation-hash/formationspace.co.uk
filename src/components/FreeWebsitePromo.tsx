import { Gift, CheckCircle2, ArrowRight, Laptop, Sparkles, Phone, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackWhatsAppClick } from "@/lib/analytics";

export const FreeWebsitePromo = () => {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-background via-card/70 to-background">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="relative rounded-3xl p-8 sm:p-12 md:p-16 bg-gradient-to-br from-primary/20 via-card to-secondary/80 border-2 border-primary/40 shadow-2xl overflow-hidden">
          {/* Subtle gold decorative glow */}
          <div 
            aria-hidden 
            className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary/25 blur-3xl pointer-events-none" 
          />
          <div 
            aria-hidden 
            className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-accent/20 blur-3xl pointer-events-none" 
          />

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Column: Offer Details */}
            <div className="lg:col-span-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-5">
                <Gift className="w-4 h-4 text-amber-400" />
                Special Promotional Offer
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight leading-tight mb-4">
                Get a <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent underline decoration-amber-400/50">FREE Business Website</span> With Any Service!
              </h2>

              <p className="text-base sm:text-lg text-foreground/90 leading-relaxed mb-6 max-w-2xl">
                Order any company formation, banking assistance, or compliance package with <strong>Formation Space Ltd</strong>, and our professional development team will design and deliver a responsive corporate website completely free of cost.
              </p>

              {/* Conditions & Inclusions */}
              <div className="grid sm:grid-cols-2 gap-3.5 mb-8 text-left max-w-2xl">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-foreground/90">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Mobile-responsive, modern design</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-foreground/90">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Speed-optimized &amp; SEO-ready structure</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-foreground/90">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Lead generation &amp; WhatsApp click integration</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-foreground/90">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Domain purchased separately by client</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <a
                  href="https://wa.me/923170062959?text=Hello%20Formation%20Space%20Ltd%2C%20I%20want%20to%20order%20a%20service%20and%20claim%20the%20FREE%20Website%20offer."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("free_website_promo_cta")}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#06130a] font-bold text-base transition-all shadow-xl hover:scale-[1.02] w-full sm:w-auto"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  Claim Free Website on WhatsApp
                </a>
                <span className="text-xs text-muted-foreground">
                  Questions? Call/WhatsApp: <strong>03170062959</strong>
                </span>
              </div>
            </div>

            {/* Right Column: Visual Gift Card Badge */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative p-6 sm:p-8 rounded-3xl bg-secondary/80 border border-primary/40 shadow-2xl text-center max-w-xs w-full backdrop-blur-md">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 grid place-items-center mx-auto mb-4 border border-amber-500/30">
                  <Laptop className="w-8 h-8" />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
                  Value Package
                </div>
                <div className="text-2xl font-black text-foreground mb-2">
                  100% Free
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  Complimentary professional web design crafted specifically to launch your brand online with high credibility.
                </p>
                <div className="text-[11px] font-semibold text-amber-400/90 py-1.5 px-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                  * Domain must be purchased separately
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeWebsitePromo;
