import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitLead } from "@/hooks/useQueries";
import {
  BarChart2,
  Bell,
  CheckCircle2,
  FileText,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Shield,
  TrendingUp,
  X,
  XCircle,
  Zap,
} from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = "+447348947718";
const MOBILE_NUMBER = "+447348947718";
const EMAIL = "info@snapteev.com";
const ADDRESS = "London, United Kingdom";

function scrollToContact() {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

const problems = [
  "Not getting enough high-value jobs",
  "Too many low-value repair leads",
  "Missing calls and losing potential customers",
  "Unpredictable flow of enquiries",
];

const solutions = [
  {
    id: "exclusive",
    icon: <Shield size={24} className="text-primary" />,
    title: "Exclusive Leads Only",
    desc: "Every enquiry we generate is sent to you and you only. No lead-sharing, no bidding against other roofers.",
  },
  {
    id: "replacements",
    icon: <TrendingUp size={24} className="text-primary" />,
    title: "Focus on Roof Replacements",
    desc: "We target high-ticket jobs (£5,000+). We're not here to send you repair call-outs.",
  },
  {
    id: "notifications",
    icon: <Bell size={24} className="text-primary" />,
    title: "Instant Lead Notifications",
    desc: "You're notified by SMS and phone the moment a new enquiry comes in. No leads going cold.",
  },
];

const services = [
  {
    id: "ads",
    icon: <BarChart2 size={22} className="text-primary" />,
    title: "Google Ads Setup & Management",
    points: [
      "Campaigns built specifically for roof replacements",
      "Targeted to your service area",
      "Continuously optimised for results",
    ],
  },
  {
    id: "landing",
    icon: <FileText size={22} className="text-primary" />,
    title: "High-Converting Landing Page",
    points: [
      "Purpose-built to turn visitors into enquiries",
      "Mobile-first, fast-loading design",
      "Clear calls-to-action throughout",
    ],
  },
  {
    id: "leads",
    icon: <Bell size={22} className="text-primary" />,
    title: "Lead Handling System",
    points: [
      "Instant SMS alerts when a lead comes in",
      "Automated call notifications",
      "So you never miss an opportunity",
    ],
  },
];

const stats = [
  {
    id: "value",
    stat: "£5,000+",
    label: "Average job value",
    sub: "One job pays your monthly costs",
  },
  {
    id: "exclusive",
    stat: "Exclusive",
    label: "Your leads only",
    sub: "Never shared with competitors",
  },
  {
    id: "sameday",
    stat: "Same Day",
    label: "Lead delivery",
    sub: "Notified the moment a lead arrives",
  },
];

const steps = [
  {
    id: "setup",
    step: "01",
    title: "We Set Up Your Campaign",
    desc: "We build your Google Ads campaign, landing page, and lead notification system. Typically live within a week.",
  },
  {
    id: "generate",
    step: "02",
    title: "We Generate Enquiries",
    desc: "Homeowners in your area searching for roof replacements find your page and submit their details.",
  },
  {
    id: "close",
    step: "03",
    title: "You Close More Jobs",
    desc: "You get notified instantly, call the lead back fast, and win more high-value roofing jobs.",
  },
];

const trustPoints = [
  {
    id: "uk",
    icon: <Shield size={22} className="text-primary" />,
    title: "UK-focused",
    desc: "We only work with UK roofing businesses. No generalist agency nonsense.",
  },
  {
    id: "shared",
    icon: <Zap size={22} className="text-primary" />,
    title: "No shared leads",
    desc: "Every enquiry is exclusive to you. We never sell the same lead twice.",
  },
  {
    id: "fluff",
    icon: <BarChart2 size={22} className="text-primary" />,
    title: "No fluff",
    desc: "We track jobs won, not vanity metrics like clicks or impressions.",
  },
  {
    id: "contracts",
    icon: <CheckCircle2 size={22} className="text-primary" />,
    title: "No long contracts",
    desc: "Start and stop as your business needs. No lock-in, no penalties.",
  },
];

const checkPoints = [
  { id: "free", text: "Free, no-obligation call" },
  { id: "assess", text: "We'll assess your area for demand" },
  { id: "expect", text: "Know exactly what to expect before you start" },
];

function LogoImage({ className }: { className?: string }) {
  return (
    <img
      src="/assets/uploads/WhatsApp_Image_2026-03-20_at_18.00.57-removebg-preview-1.png"
      alt="Snapteev Technologies"
      className={className}
    />
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    business: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const submitLead = useSubmitLead();

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.business.trim()) e.business = "Business name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    return e;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    setErrors({});
    try {
      await submitLead.mutateAsync(form);
      setSubmitted(true);
    } catch {
      setErrors({ submit: "Something went wrong. Please try again." });
    }
  }

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "How It Works", href: "#process" },
    { label: "Results", href: "#results" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* ===== NAVIGATION ===== */}
      <header
        className="sticky top-0 z-50 bg-white border-b border-border shadow-sm"
        data-ocid="nav.panel"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#hero" className="flex items-center shrink-0">
              <LogoImage className="h-12 w-auto object-contain" />
            </a>

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-6"
              data-ocid="nav.section"
            >
              {navLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
                  data-ocid="nav.link"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:block">
              <Button
                onClick={scrollToContact}
                className="rounded-full bg-primary hover:bg-primary/90 text-white font-semibold px-5 py-2 text-sm"
                data-ocid="nav.primary_button"
              >
                Book a Free Call
              </Button>
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              className="md:hidden text-foreground p-2"
              onClick={() => setMobileOpen((v) => !v)}
              data-ocid="nav.toggle"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-border px-4 pb-4 pt-2">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="block py-2 text-muted-foreground hover:text-foreground text-sm font-medium"
                onClick={() => setMobileOpen(false)}
                data-ocid="nav.link"
              >
                {l.label}
              </a>
            ))}
            <Button
              onClick={() => {
                setMobileOpen(false);
                scrollToContact();
              }}
              className="mt-3 w-full rounded-full bg-primary hover:bg-primary/90 text-white font-semibold"
              data-ocid="nav.primary_button"
            >
              Book a Free Call
            </Button>
          </div>
        )}
      </header>

      {/* ===== HERO ===== */}
      <section
        id="hero"
        className="bg-white py-16 md:py-24"
        data-ocid="hero.section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-xs font-semibold mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
                UK Roofing Lead Generation
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-[52px] font-extrabold text-foreground leading-tight mb-6">
                Get More High-Value Roofing Jobs{" "}
                <span className="text-primary">Consistently</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
                We help roofing companies generate exclusive roof replacement
                enquiries and ensure every lead is contacted instantly.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-5">
                <Button
                  onClick={scrollToContact}
                  className="rounded-full bg-primary hover:bg-primary/90 text-white font-semibold px-7 py-3 text-base h-auto"
                  data-ocid="hero.primary_button"
                >
                  Book a Quick Call
                </Button>
                <Button
                  onClick={scrollToContact}
                  variant="outline"
                  className="rounded-full border-border text-foreground hover:bg-muted font-semibold px-7 py-3 text-base h-auto"
                  data-ocid="hero.secondary_button"
                >
                  Get More Enquiries
                </Button>
              </div>
              <p className="text-muted-foreground text-sm">
                No long contracts. UK-based roofing companies only.
              </p>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
                <img
                  src="/assets/generated/hero-roofer.dim_800x600.jpg"
                  alt="Professional roofer working on a UK rooftop"
                  className="w-full h-[340px] md:h-[420px] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-xl px-4 py-3 border border-border flex items-center gap-3 shadow-md">
                  <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-foreground text-sm font-semibold">
                      New enquiry received
                    </p>
                    <p className="text-muted-foreground text-xs">
                      Full roof replacement — Leeds, UK
                    </p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-primary text-xs font-bold">
                      £6,200
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROBLEM SECTION ===== */}
      <section
        id="problem"
        className="bg-muted/50 py-16 md:py-20"
        data-ocid="problem.section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
                Sound familiar?
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight">
                Most roofing companies
                <span className="block">are stuck with the same problems.</span>
              </h2>
            </div>
            <div className="space-y-4">
              {problems.map((problem) => (
                <div
                  key={problem}
                  className="flex items-start gap-3 p-4 rounded-xl border border-border bg-white"
                >
                  <XCircle className="text-primary mt-0.5 shrink-0" size={20} />
                  <span className="text-foreground font-medium">{problem}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SOLUTION SECTION ===== */}
      <section
        id="solution"
        className="bg-white py-16 md:py-20"
        data-ocid="solution.section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Our approach
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">
              Here's What We Do Differently
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solutions.map((item) => (
              <div
                key={item.id}
                className="bg-muted/50 rounded-2xl p-7 border border-border"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section
        id="services"
        className="bg-muted/50 py-16 md:py-20"
        data-ocid="services.section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Services
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">
              What's Included
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto text-base">
              Everything you need to generate and handle roofing enquiries —
              handled for you.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((svc) => (
              <div
                key={svc.id}
                className="rounded-2xl border border-border bg-white p-7 hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  {svc.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-4">
                  {svc.title}
                </h3>
                <ul className="space-y-2">
                  {svc.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-primary mt-0.5 shrink-0"
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ROI / RESULTS SECTION ===== */}
      <section
        id="results"
        className="bg-primary/5 py-16 md:py-20"
        data-ocid="results.section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              ROI
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              One Job Pays for Everything
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed">
              A single roof replacement job (£5,000+) covers your monthly
              investment. We focus on real results — jobs won, not clicks or
              impressions.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {stats.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-border p-7 text-center shadow-sm"
              >
                <p className="text-4xl font-extrabold text-primary mb-2">
                  {item.stat}
                </p>
                <p className="text-foreground font-semibold mb-1">
                  {item.label}
                </p>
                <p className="text-muted-foreground text-sm">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROCESS SECTION ===== */}
      <section
        id="process"
        className="bg-white py-16 md:py-20"
        data-ocid="process.section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Simple process
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">
              How It Works
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              No long onboarding. No tech headaches. We handle the setup — you
              focus on the jobs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((item, idx) => (
              <div key={item.id} className="relative text-center md:text-left">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-5 md:mb-4">
                  <span className="text-xl font-extrabold text-primary">
                    {item.step}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-[calc(100%-8px)] w-full h-px border-t-2 border-dashed border-border" />
                )}
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRUST SECTION ===== */}
      <section
        id="trust"
        className="bg-muted/50 py-16 md:py-20"
        data-ocid="trust.section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Why us
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">
              Why Roofing Companies Work With Us
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trustPoints.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-border"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT / CTA SECTION ===== */}
      <section
        id="contact"
        className="bg-primary/5 py-16 md:py-20"
        data-ocid="contact.section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left pitch */}
            <div>
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-4">
                Get started
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-5 leading-tight">
                Ready to Get More Roofing Jobs?
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                Book a free 15-minute call. No commitment. We'll tell you
                exactly what we can do for your business — and whether we're the
                right fit.
              </p>
              <div className="space-y-4 mb-8">
                {checkPoints.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-primary" />
                    <span className="text-foreground text-sm">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Contact details */}
              <div className="space-y-4">
                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl bg-white border border-border group hover:border-primary/50 transition-colors shadow-sm"
                  data-ocid="contact.link"
                >
                  <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                    <MessageCircle size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">WhatsApp</p>
                    <p className="text-foreground font-semibold text-sm group-hover:text-primary transition-colors">
                      {WHATSAPP_NUMBER}
                    </p>
                  </div>
                </a>

                {/* Mobile */}
                <a
                  href={`tel:${MOBILE_NUMBER}`}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white border border-border group hover:border-primary/50 transition-colors shadow-sm"
                  data-ocid="contact.link"
                >
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">
                      Call us directly
                    </p>
                    <p className="text-foreground font-semibold text-sm group-hover:text-primary transition-colors">
                      {MOBILE_NUMBER}
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white border border-border group hover:border-primary/50 transition-colors shadow-sm"
                  data-ocid="contact.link"
                >
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Email us</p>
                    <p className="text-foreground font-semibold text-sm group-hover:text-primary transition-colors">
                      {EMAIL}
                    </p>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-center gap-3 p-4 rounded-xl bg-white border border-border shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Address</p>
                    <p className="text-foreground font-semibold text-sm">
                      {ADDRESS}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div
              className="bg-white rounded-2xl p-7 shadow-md border border-border"
              data-ocid="contact.card"
            >
              {submitted ? (
                <div
                  className="text-center py-10"
                  data-ocid="contact.success_state"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 size={32} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    Thanks! We'll be in touch within 24 hours.
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Check your phone — we'll aim to call you as soon as
                    possible.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  data-ocid="contact.modal"
                >
                  <div>
                    <h3 className="text-xl font-extrabold text-foreground mb-1">
                      Book Your Free Call
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Takes 30 seconds. No commitment.
                    </p>
                  </div>

                  <div>
                    <Label
                      htmlFor="name"
                      className="text-sm font-semibold text-foreground mb-1 block"
                    >
                      Full Name <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="e.g. John Smith"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="border-border"
                      data-ocid="contact.input"
                    />
                    {errors.name && (
                      <p
                        className="text-destructive text-xs mt-1"
                        data-ocid="contact.error_state"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="business"
                      className="text-sm font-semibold text-foreground mb-1 block"
                    >
                      Business Name <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="business"
                      placeholder="e.g. Smith Roofing Ltd"
                      value={form.business}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, business: e.target.value }))
                      }
                      className="border-border"
                      data-ocid="contact.input"
                    />
                    {errors.business && (
                      <p
                        className="text-destructive text-xs mt-1"
                        data-ocid="contact.error_state"
                      >
                        {errors.business}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="phone"
                      className="text-sm font-semibold text-foreground mb-1 block"
                    >
                      Phone Number <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="phone"
                      placeholder="e.g. 07700 900123"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="border-border"
                      data-ocid="contact.input"
                    />
                    {errors.phone && (
                      <p
                        className="text-destructive text-xs mt-1"
                        data-ocid="contact.error_state"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="message"
                      className="text-sm font-semibold text-foreground mb-1 block"
                    >
                      Message{" "}
                      <span className="text-muted-foreground font-normal">
                        (optional)
                      </span>
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us a bit about your business and area..."
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      className="border-border resize-none"
                      data-ocid="contact.textarea"
                    />
                  </div>

                  {errors.submit && (
                    <p
                      className="text-destructive text-sm"
                      data-ocid="contact.error_state"
                    >
                      {errors.submit}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={submitLead.isPending}
                    className="w-full rounded-full bg-primary hover:bg-primary/90 text-white font-bold py-3 text-base h-auto"
                    data-ocid="contact.submit_button"
                  >
                    {submitLead.isPending ? "Sending..." : "Get More Enquiries"}
                  </Button>

                  <p className="text-center text-muted-foreground text-xs">
                    100% Free. No obligation.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        className="bg-white border-t border-border py-12"
        data-ocid="footer.section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            <div className="md:col-span-2">
              <a href="#hero" className="flex items-center mb-4">
                <LogoImage className="h-11 w-auto object-contain" />
              </a>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Generating exclusive roofing enquiries for UK roofing
                businesses. Real jobs, not vanity metrics.
              </p>
              <div className="mt-5 space-y-2">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  <MessageCircle size={14} className="text-[#25D366]" />
                  {WHATSAPP_NUMBER}
                </a>
                <a
                  href={`tel:${MOBILE_NUMBER}`}
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  <Phone size={14} className="text-primary" />
                  {MOBILE_NUMBER}
                </a>
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <MapPin size={14} className="text-primary" />
                  {ADDRESS}
                </div>
              </div>
            </div>
            <div>
              <p className="text-foreground font-semibold text-sm mb-4">
                Services
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#services"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    Google Ads Management
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    Landing Page Setup
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    Lead Handling System
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-foreground font-semibold text-sm mb-4">
                Company
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#process"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#results"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    Results
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-muted-foreground text-xs">
              © {new Date().getFullYear()} Snapteev Technologies. All rights
              reserved.
            </p>
            <p className="text-muted-foreground/60 text-xs">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
