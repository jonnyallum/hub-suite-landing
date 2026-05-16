import { HubLogo, HubBadge, ThemeToggle } from "../../brand/react";
import { LayoutDashboard, Bell, Smartphone, FileBarChart } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Nav */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <HubLogo product="suite" variant="lockup" size={36} />
        <nav className="hidden gap-7 text-sm font-medium text-muted md:flex">
          <a className="transition hover:text-fg" href="#hubs">Hubs</a>
          <a className="transition hover:text-fg" href="#features">Features</a>
          <a className="transition hover:text-fg" href="#testimonials">Testimonials</a>
          <a className="transition hover:text-fg" href="#contact">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="https://fm-control-hub.jonnyai.co.uk/login"
            className="hidden rounded-pill border border-card px-4 py-2 text-sm font-semibold transition hover:bg-card sm:inline-flex"
          >
            Log in
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h1 className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            Operational oversight of <span className="text-gradient">statutory compliance</span> and risk across all your sites.
          </h1>
          <p className="mb-8 max-w-xl text-lg text-muted">
            Streamline compliance, care, and facility management with the JonnyAI HubSuite — three connected hubs, one operating system, every framework accounted for.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#hubs"
              className="inline-flex items-center rounded-pill bg-brand-gradient px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:opacity-95"
            >
              Get Started
            </a>
            <a
              href="#features"
              className="inline-flex items-center rounded-pill border border-card px-6 py-3 text-sm font-semibold text-fg transition hover:bg-card"
            >
              See features
            </a>
          </div>
        </div>
        <div className="relative flex justify-center">
          <img src="/hero.svg" alt="" className="w-full max-w-[520px]" />
        </div>
      </section>

      {/* Tri-card */}
      <section id="hubs" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <HubBadge product="compliance" href="https://compliance-hub.jonnyai.co.uk/login" />
          <HubBadge product="care"       href="https://care-hub.jonnyai.co.uk/login" />
          <HubBadge product="fm"         href="https://fm-control-hub.jonnyai.co.uk/login" />
        </div>
      </section>

      {/* Key features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-extrabold md:text-4xl">Key Features</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={<LayoutDashboard size={26} />} title="Centralized Dashboard" body="One operational view across every site, framework, and team." />
          <FeatureCard icon={<Bell size={26} />}            title="Automated Alerts"     body="Defect, incident, and overdue triggers routed to the right hands." />
          <FeatureCard icon={<Smartphone size={26} />}      title="Mobile Access"        body="PWA-ready — works on every estate phone, online and offline." />
          <FeatureCard icon={<FileBarChart size={26} />}    title="Custom Reporting"     body="AMP, FCI, SLA, reliability — packs ready for audit on demand." />
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-10 text-3xl font-extrabold md:text-4xl">Testimonials</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Testimonial
            quote="Moving from spreadsheets to HubSuite cut our audit prep from three weeks to two days."
            author="Operations Director"
            role="UK estates group, 22 sites"
          />
          <Testimonial
            quote="The dark mode + brand consistency across all three hubs makes onboarding new managers genuinely simple."
            author="Compliance Lead"
            role="Heritage tourism operator"
          />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">Contact us</h2>
            <p className="mb-6 text-muted">Tell us about your estate and we'll route you to the right Hub.</p>
            <p className="text-sm text-muted">
              <a href="mailto:hello@jonnyai.co.uk" className="underline hover:text-fg">hello@jonnyai.co.uk</a>
            </p>
          </div>
          <form className="grid gap-3 rounded-xl border border-card bg-card/40 p-6 shadow-elev">
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="rounded-md border border-card bg-bg px-3 py-2.5 text-sm placeholder:text-muted focus:border-accent focus:outline-none" placeholder="Name" />
              <input className="rounded-md border border-card bg-bg px-3 py-2.5 text-sm placeholder:text-muted focus:border-accent focus:outline-none" placeholder="Email" type="email" />
            </div>
            <textarea className="min-h-[7rem] rounded-md border border-card bg-bg px-3 py-2.5 text-sm placeholder:text-muted focus:border-accent focus:outline-none" placeholder="Message — sites, frameworks, anything..." />
            <button type="button" className="mt-1 self-start rounded-pill bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95">
              Send message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-card/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-muted md:flex-row">
          <div>© {new Date().getFullYear()} JonnyAI HubSuite. All rights reserved.</div>
          <div className="flex gap-5">
            <a className="hover:text-fg" href="https://jonnyai.co.uk">jonnyai.co.uk</a>
            <a className="hover:text-fg" href="#hubs">Hubs</a>
            <a className="hover:text-fg" href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-xl border border-card bg-card/40 p-5 shadow-elev transition hover:border-accent">
      <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-md bg-bg text-accent">{icon}</div>
      <div className="mb-1 font-bold">{title}</div>
      <p className="text-sm text-muted">{body}</p>
    </div>
  );
}

function Testimonial({ quote, author, role }: { quote: string; author: string; role: string }) {
  return (
    <blockquote className="rounded-xl border-l-4 border-accent bg-card/40 p-6 shadow-elev">
      <p className="mb-4 text-fg">"{quote}"</p>
      <footer className="text-sm text-muted">
        <span className="font-semibold text-fg">{author}</span> · {role}
      </footer>
    </blockquote>
  );
}
