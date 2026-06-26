import { BrandLogo } from "@/components/ui/BrandLogo";

const compliance = ["ISO 27001", "GDPR", "DPDP", "PIPL", "Aadhaar, PAN, UAN"];

export function TrustBar() {
  return (
    <section
      className="border-b border-white/10 bg-black py-5 md:py-6"
      aria-label="Compliance and security"
    >
      <div className="wrap flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs font-semibold tracking-wide text-white/90 uppercase">
          Enterprise grade, compliance ready
        </p>
        <p className="text-xs text-white/55">{compliance.join(" · ")}</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="section-dark border-t border-white/10 py-12">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <BrandLogo brand="welocity" className="h-6" tone="dark" />
          <span className="text-white/40">×</span>
          <BrandLogo brand="wework" className="h-4" tone="dark" />
        </div>

        <p className="text-xs text-ink-muted">
          © 2026 Welocity, in partnership with WeWork India
        </p>

        <div className="flex flex-wrap gap-6 text-sm">
          <a
            href="#"
            className="text-ink-muted transition-colors duration-200 hover:text-white"
          >
            Programme T&Cs
          </a>
          <a
            href="https://welocity.ai/privacy-policy"
            className="text-ink-muted transition-colors duration-200 hover:text-white"
          >
            Privacy
          </a>
          <a
            href="mailto:partners@welocity.ai"
            className="text-ink-muted transition-colors duration-200 hover:text-white"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
