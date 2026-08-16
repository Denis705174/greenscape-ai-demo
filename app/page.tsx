import { ArrowRight, Leaf, Phone } from "lucide-react";

const CITY_NAME = "Austin";
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1558904541-efa843a96f09?q=80&w=2000&auto=format&fit=crop";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
] as const;

export default function Home() {
  return (
    <div className="relative min-h-screen font-sans">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#"
            className="flex items-center gap-2 text-white transition-opacity hover:opacity-90"
          >
            <Leaf
              className="h-6 w-6 text-emerald-400"
              aria-hidden="true"
              strokeWidth={2.25}
            />
            <span className="text-lg font-semibold tracking-tight">
              GreenScape Pro
            </span>
          </a>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-white/85 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="tel:+15125550123"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Now
          </a>
        </nav>
      </header>

      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
          role="img"
          aria-label="Lush landscaped backyard with manicured lawn and garden beds"
        />
        <div className="absolute inset-0 bg-black/50" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pb-16 pt-24 text-center sm:px-6">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Transform Your Yard Into a Masterpiece
          </h1>

          <h2 className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-gray-200 sm:text-lg md:text-xl">
            Premium Landscaping &amp; Hardscaping Services in {CITY_NAME}. Get a
            free quote in 2 minutes.
          </h2>

          <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <a
              href="#estimate"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-900/30 transition-colors hover:bg-emerald-700 sm:w-auto"
            >
              Get a Free Estimate
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>

            <a
              href="#portfolio"
              className="inline-flex w-full items-center justify-center rounded-full border border-white px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-black sm:w-auto"
            >
              View Our Work
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
