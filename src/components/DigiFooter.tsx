import { Link, useLocation } from "react-router-dom";
import { Mail, Clock, Phone, Sparkles } from "lucide-react";
import logo from "@/assets/formation-space-logo.png";
import { trackWhatsAppClick } from "@/lib/analytics";

// WhatsApp icon
const WhatsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
  </svg>
);

const DigiFooter = () => {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  const hideCtas = pathname !== "/";

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Formation Space Ltd",
    legalName: "Formation Space Ltd",
    url: "https://www.formationspace.com.uk",
    logo: "https://www.formationspace.com.uk/formation-space-logo.png",
    email: "formationspaceltd@gmail.com",
    telephone: "03170062959",
    priceRange: "££",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "22:00",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "formationspaceltd@gmail.com",
        telephone: "03170062959",
        availableLanguage: ["English", "Urdu", "Hindi"],
      },
    ],
  };

  return (
    <footer className="border-t border-border bg-[#1B120C] text-[#FAF5EF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* Top CTA strip */}
      {!hideCtas && (
      <div className="border-b border-border/60 bg-gradient-to-r from-primary/15 via-accent/10 to-transparent">
        <div className="container mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Launch Your Business With Formation Space Ltd
            </h3>
            <p className="opacity-80 mt-1 text-sm md:text-base text-foreground/80">
              Build • Grow • Transform — UK & US company formation, Fastify, and business banking assistance.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/923170062959"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("footer_cta")}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#06130a] font-semibold shadow-md hover:shadow-lg transition-all"
            >
              <WhatsAppIcon className="w-4 h-4" /> WhatsApp: 03170062959
            </a>
            <a
              href="mailto:formationspaceltd@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary/20 hover:bg-primary/30 border border-primary/40 text-foreground font-semibold transition-all"
            >
              <Mail className="w-4 h-4 text-primary" /> Email Us
            </a>
          </div>
        </div>
      </div>
      )}

      {/* Main grid + bottom bar on warm ivory surface so transparent brown logo blends cleanly */}
      <div className="ivory-surface bg-[#F5EDE2] text-[#2A170B] border-t border-[#DFD1BF]">
      <div className="container mx-auto px-4 py-10 sm:py-14 grid gap-8 sm:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 items-stretch">
        {/* Brand */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left sm:col-span-2 lg:col-span-1 h-full">
          <Link to="/" className="inline-block mb-4" aria-label="Formation Space Ltd home">
            <img
              src={logo}
              alt="Formation Space Ltd — Build • Grow • Transform"
              width="200"
              height="70"
              className="h-16 sm:h-20 w-auto object-contain"
            />
          </Link>
          <div className="text-xs text-[#5E4A3A] mb-4">
            <span className="font-semibold text-[#2A170B] text-sm">Formation Space Ltd</span><br />
            <span className="text-[#8C4517] font-medium">Build • Grow • Transform</span><br />
            Global Corporate Setup &amp; Business Services
          </div>
          <div className="text-xs text-[#5E4A3A] space-y-1">
            <p>Official Website: www.formationspace.com.uk</p>
            <p>Direct Support: 03170062959</p>
          </div>
        </div>

        {/* Corporate Formation */}
        <div>
          <div className="text-xs uppercase tracking-[0.18em] font-semibold mb-4 text-[#8C4517]">
            Company Formation
          </div>
          <ul className="space-y-2 text-sm text-[#3B2618]">
            <li><Link to="/uk-services/uk-ltd-formation" className="hover:text-[#8C4517] transition">UK LTD Formation</Link></li>
            <li><Link to="/usa-services/us-llc-formation" className="hover:text-[#8C4517] transition">USA LLC Formation</Link></li>
            <li><Link to="/id-verification" className="hover:text-[#8C4517] transition">Companies House ID Verification</Link></li>
            <li><Link to="/uk-services/registered-office-address" className="hover:text-[#8C4517] transition">Registered Office Address</Link></li>
            <li><Link to="/uk-services/utr-codes" className="hover:text-[#8C4517] transition">HMRC UTR Number</Link></li>
            <li><Link to="/uk-services" className="hover:text-[#8C4517] transition">All UK Services</Link></li>
          </ul>
        </div>

        {/* Banking & Compliance */}
        <div>
          <div className="text-xs uppercase tracking-[0.18em] font-semibold mb-4 text-[#8C4517]">
            Banking &amp; Tax
          </div>
          <ul className="space-y-2 text-sm text-[#3B2618]">
            <li><Link to="/banks-payment-solutions/wise" className="hover:text-[#8C4517] transition">Wise Bank Account</Link></li>
            <li><Link to="/banks-payment-solutions/paypal" className="hover:text-[#8C4517] transition">PayPal Account Setup</Link></li>
            <li><Link to="/banks-payment-solutions/stripe" className="hover:text-[#8C4517] transition">Stripe Payment Gateway</Link></li>
            <li><Link to="/usa-services/ein-number" className="hover:text-[#8C4517] transition">IRS EIN Number</Link></li>
            <li><Link to="/usa-services/annual-tax-filing" className="hover:text-[#8C4517] transition">IRS U.S. Tax Assistance</Link></li>
            <li><Link to="/banks-payment-solutions" className="hover:text-[#8C4517] transition">All Banking Solutions</Link></li>
          </ul>
        </div>

        {/* Digital & Tech */}
        <div>
          <div className="text-xs uppercase tracking-[0.18em] font-semibold mb-4 text-[#8C4517]">
            Digital &amp; Growth
          </div>
          <ul className="space-y-2 text-sm text-[#3B2618]">
            <li><Link to="/web-development" className="hover:text-[#8C4517] transition">Web Development</Link></li>
            <li><Link to="/software-development" className="hover:text-[#8C4517] transition">Software &amp; AI Systems</Link></li>
            <li><Link to="/packages" className="hover:text-[#8C4517] transition">Packages &amp; Pricing</Link></li>
            <li><Link to="/about" className="hover:text-[#8C4517] transition">About Formation Space</Link></li>
            <li><Link to="/faq" className="hover:text-[#8C4517] transition">Frequently Asked Questions</Link></li>
            <li><Link to="/contact" className="hover:text-[#8C4517] transition">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <div className="text-xs uppercase tracking-[0.18em] font-semibold mb-4 text-[#8C4517]">
            Contact Us
          </div>
          <ul className="space-y-3 text-sm text-[#3B2618]">
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-[#8C4517] mt-0.5 flex-shrink-0" />
              <a href="mailto:formationspaceltd@gmail.com" className="hover:text-[#8C4517] transition break-all">
                formationspaceltd@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#8C4517] mt-0.5 flex-shrink-0" />
              <a href="tel:03170062959" className="hover:text-[#8C4517] transition">
                03170062959
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <WhatsAppIcon className="w-4 h-4 text-[#16803C] mt-0.5 flex-shrink-0" />
              <a
                href="https://wa.me/923170062959"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("footer_contact_list")}
                className="hover:text-[#8C4517] transition"
              >
                WhatsApp: 03170062959
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#8C4517] mt-0.5 flex-shrink-0" />
              <span>
                Mon – Sat: 9:00 AM – 10:00 PM<br />
                Online Support Available
              </span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#DFD1BF]">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#5E4A3A]">
          <span>© {year} Formation Space Ltd. All rights reserved.</span>
          <span>Official Platform: <a href="https://www.formationspace.com.uk" className="text-[#8C4517] hover:underline font-medium">www.formationspace.com.uk</a> · Build • Grow • Transform</span>
        </div>
      </div>
      </div>
    </footer>
  );
};

export default DigiFooter;
