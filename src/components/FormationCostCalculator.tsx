import { useState } from "react";
import { Check, Phone, ShieldCheck, ArrowRight, HelpCircle, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackWhatsAppClick } from "@/lib/analytics";

interface ServiceItem {
  id: string;
  name: string;
  description: string;
  priceText: string;
  included?: boolean;
}

export const FormationCostCalculator = () => {
  const [jurisdiction, setJurisdiction] = useState<"uk" | "us">("uk");
  const [selectedItems, setSelectedItems] = useState<string[]>([
    "formation",
    "reg_address",
    "free_website",
  ]);

  const toggleItem = (id: string) => {
    if (id === "formation" || id === "free_website") return; // mandatory base items
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const ukServices: ServiceItem[] = [
    {
      id: "formation",
      name: "Companies House UK LTD Official E-Filing",
      description: "Official incorporation, digital Certificate of Incorporation, Memorandum & Articles of Association.",
      priceText: "Core Package",
      included: true,
    },
    {
      id: "reg_address",
      name: "London / UK Registered Office Address (1 Year)",
      description: "Statutory legal address for official government mail and complete director home privacy.",
      priceText: "Recommended",
    },
    {
      id: "wise_paypal",
      name: "Wise & PayPal Business Account Guidance",
      description: "Assisted preparation and documentation for multi-currency corporate banking & payment gateways.",
      priceText: "Popular Add-on",
    },
    {
      id: "id_verif",
      name: "1-Hour Companies House Director ID Verification",
      description: "Expedited personal code verification required for all active UK directors and PSCs.",
      priceText: "Priority Service",
    },
    {
      id: "free_website",
      name: "Free Custom Business Website Design",
      description: "Promotional bonus: responsive web presence crafted for your new business (domain purchased separately).",
      priceText: "FREE Bonus",
      included: true,
    },
  ];

  const usServices: ServiceItem[] = [
    {
      id: "formation",
      name: "US LLC Official State Filing (Wyoming/Delaware/Florida)",
      description: "State registration, official Certificate of Organization, and Registered Agent service.",
      priceText: "Core Package",
      included: true,
    },
    {
      id: "ein_tax",
      name: "IRS EIN (Federal Tax ID) without SSN",
      description: "Official federal employer identification number from the IRS required for US banking.",
      priceText: "Recommended",
    },
    {
      id: "wise_paypal",
      name: "US Business Banking (Wise & Mercury Guidance)",
      description: "Assisted account opening pack to receive USD payments and wire transfers globally.",
      priceText: "Popular Add-on",
    },
    {
      id: "boi_report",
      name: "FinCEN BOI (Beneficial Ownership) Filing",
      description: "Mandatory corporate transparency report required by US federal authorities.",
      priceText: "Compliance",
    },
    {
      id: "free_website",
      name: "Free Custom Business Website Design",
      description: "Promotional bonus: responsive web presence crafted for your new business (domain purchased separately).",
      priceText: "FREE Bonus",
      included: true,
    },
  ];

  const currentList = jurisdiction === "uk" ? ukServices : usServices;

  const buildWhatsAppMessage = () => {
    const listNames = currentList
      .filter((s) => selectedItems.includes(s.id))
      .map((s) => `• ${s.name}`)
      .join("%0A");

    const text = `Hello Formation Space Ltd! I want to order a custom package:%0A%0A*Jurisdiction:* ${
      jurisdiction === "uk" ? "UK Limited Company (LTD)" : "US LLC"
    }%0A%0A*Selected Services:*%0A${listNames}%0A%0APlease provide turnaround and confirm my Free Website offer.`;

    return `https://wa.me/923170062959?text=${text}`;
  };

  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-card/60 border-t border-border/70">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-semibold mb-4 uppercase tracking-widest">
            Custom Package Configurator
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            Build Your Tailored <span className="text-gradient">Formation Space Package</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Select your preferred jurisdiction and essential add-ons. Every package automatically qualifies for our <strong>Free Business Website</strong> offer!
          </p>
        </div>

        {/* Configurator Box */}
        <div className="max-w-4xl mx-auto rounded-3xl p-6 sm:p-10 bg-card border border-primary/30 shadow-2xl">
          {/* Jurisdiction Toggle */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex p-1.5 rounded-2xl bg-secondary border border-border/60">
              <button
                onClick={() => {
                  setJurisdiction("uk");
                  setSelectedItems(["formation", "reg_address", "free_website"]);
                }}
                className={`px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  jurisdiction === "uk"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                🇬🇧 UK Limited Company (LTD)
              </button>
              <button
                onClick={() => {
                  setJurisdiction("us");
                  setSelectedItems(["formation", "ein_tax", "free_website"]);
                }}
                className={`px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  jurisdiction === "us"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                🇺🇸 US LLC (Non-Resident)
              </button>
            </div>
          </div>

          {/* Service items checklist */}
          <div className="space-y-3.5 mb-8">
            {currentList.map((item) => {
              const isChecked = selectedItems.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`flex items-start justify-between gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                    isChecked
                      ? "bg-primary/10 border-primary/50 shadow-sm"
                      : "bg-secondary/40 border-border/50 hover:border-border"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-5 h-5 rounded-md mt-0.5 grid place-items-center border shrink-0 transition-all ${
                        isChecked
                          ? "bg-primary border-primary text-primary-foreground"
                          : "border-muted-foreground/40"
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground flex items-center gap-2">
                        <span>{item.name}</span>
                        {item.id === "free_website" && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                            <Gift className="w-3 h-3" /> FREE
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-primary shrink-0 whitespace-nowrap">
                    {item.priceText}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Summary & Instant WhatsApp Order */}
          <div className="pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                Configured Setup
              </div>
              <div className="text-lg font-bold text-foreground">
                {selectedItems.length} Services Selected • Free Website Included
              </div>
              <div className="text-xs text-muted-foreground">
                Direct WhatsApp confirmation with our formation desk
              </div>
            </div>

            <a
              href={buildWhatsAppMessage()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("cost_calculator_order")}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#06130a] font-bold text-sm sm:text-base transition-all shadow-xl hover:shadow-2xl w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 fill-current" />
              Order This Setup on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FormationCostCalculator;
