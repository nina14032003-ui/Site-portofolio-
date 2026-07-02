import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Linkedin,
  Dribbble,
  Calendar,
  TrendingUp,
  TrendingDown,
  Check,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Reveal-on-scroll hook                                              */
/* ------------------------------------------------------------------ */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Geometric signature avatar                                         */
/* ------------------------------------------------------------------ */
function GeometricAvatar({ size = 88 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className="rounded-2xl"
      role="img"
      aria-label="Portrait stylisé d'Aïssata Diallo, illustration géométrique"
    >
      <rect width="120" height="120" rx="20" fill="#0F172A" />
      <circle cx="60" cy="48" r="22" fill="#2563EB" opacity="0.9" />
      <path d="M60 74c-19 0-32 12-32 30v16h64v-16c0-18-13-30-32-30z" fill="#1E293B" />
      <circle cx="60" cy="48" r="22" fill="none" stroke="#93C5FD" strokeWidth="1.5" opacity="0.6" />
      <rect x="14" y="14" width="10" height="10" rx="2" fill="#2563EB" opacity="0.5" />
      <rect x="96" y="96" width="10" height="10" rx="2" fill="#2563EB" opacity="0.5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Mini metric bar — signature element for case studies               */
/* ------------------------------------------------------------------ */
function MetricBar({ label, value, positive = true, target }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className="flex-1">
      <div className="flex items-baseline gap-1.5 mb-2">
        {positive ? (
          <TrendingUp size={16} className="text-[#2563EB]" strokeWidth={2.5} />
        ) : (
          <TrendingDown size={16} className="text-[#2563EB]" strokeWidth={2.5} />
        )}
        <span className="text-2xl font-semibold tracking-tight text-slate-900">{value}</span>
      </div>
      <p className="text-xs text-slate-500 mb-2 leading-snug">{label}</p>
      <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#2563EB] rounded-full transition-all duration-1000 ease-out"
          style={{ width: visible ? `${target}%` : "0%" }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Data                                                                */
/* ------------------------------------------------------------------ */
const CLIENT_LOGOS = ["Flowbase", "Ledgerly", "Meridian Pay", "Northstar", "Vaultwise", "Parallel HR"];

const CASE_STUDIES = [
  {
    id: "ledgerly",
    client: "Ledgerly",
    tag: "Fintech B2B · Series A",
    title: "Refonte du parcours de reconciliation comptable",
    context:
      "Ledgerly automatise les notes de frais pour les PME. Après une levée en Series A, l'équipe voulait accélérer l'activation des nouveaux comptes avant le lancement commercial.",
    problem:
      "Le tunnel d'inscription comptait 9 étapes et un vocabulaire comptable jargonneux. 61% des inscrits abandonnaient avant de connecter leur compte bancaire.",
    process:
      "12 entretiens utilisateurs, tri de cartes sur la terminologie, wireframes basse fidélité testés en 3 itérations, puis prototype haute fidélité validé en A/B test sur 4 semaines.",
    metrics: [
      { label: "Conversion inscription → compte actif", value: "+34%", target: 68 },
      { label: "Tickets support liés à l'onboarding", value: "−28%", target: 40, positive: false },
    ],
  },
  {
    id: "meridian",
    client: "Meridian Pay",
    tag: "Paiements transfrontaliers · Series B",
    title: "Redesign du checkout multi-devises",
    context:
      "Meridian Pay traite des paiements B2B transfrontaliers pour des marketplaces. Le checkout affichait un taux d'abandon supérieur à la moyenne du secteur.",
    problem:
      "62% des transactions initiées n'aboutissaient pas, principalement à cause d'une conversion de devise peu lisible et d'un manque de confiance au moment du paiement final.",
    process:
      "Audit du funnel avec l'équipe data, refonte de la hiérarchie d'information (montant, frais, délai affichés en un coup d'œil), ajout de repères de confiance, tests utilisateurs modérés à distance.",
    metrics: [
      { label: "Taux de complétion du checkout", value: "+19 pts", target: 76 },
      { label: "Délai jusqu'au premier paiement", value: "−41%", target: 55, positive: false },
    ],
  },
  {
    id: "northstar",
    client: "Northstar Analytics",
    tag: "SaaS data · Series B",
    title: "Onboarding et activation du dashboard financier",
    context:
      "Northstar propose un dashboard analytique pour équipes finance. Beaucoup d'utilisateurs créaient un compte mais n'atteignaient jamais leur premier rapport.",
    problem:
      "Le produit exposait toute sa complexité dès la première connexion. Le taux d'activation à 7 jours plafonnait à 22%, freinant la conversion vers les plans payants.",
    process:
      "Cartographie du parcours d'activation, conception d'un onboarding progressif avec objectifs guidés, système de design pour uniformiser 40+ écrans, tests d'utilisabilité en 2 vagues.",
    metrics: [
      { label: "Taux d'activation à 7 jours", value: "22% → 51%", target: 82 },
      { label: "Churn mensuel sur cohortes récentes", value: "−12%", target: 45, positive: false },
    ],
  },
  {
    id: "vaultwise",
    client: "Vaultwise",
    tag: "Treasury management · Series C",
    title: "Système de permissions multi-entités",
    context:
      "Vaultwise gère la trésorerie de groupes multi-filiales. Les clients enterprise géraient jusqu'à 40 entités juridiques avec des droits d'accès différents.",
    problem:
      "L'interface de gestion des permissions nécessitait en moyenne 6 minutes pour une simple modification d'accès, générant des erreurs coûteuses et une forte dépendance au support.",
    process:
      "Audit d'architecture de l'information avec les équipes techniques et compliance, création d'un design system dédié aux tableaux de permissions complexes, prototypage et validation avec 8 clients pilotes.",
    metrics: [
      { label: "Temps moyen pour modifier un accès", value: "−35%", target: 60, positive: false },
      { label: "Score NPS (utilisateurs enterprise)", value: "+22 pts", target: 70 },
    ],
  },
];

const PROCESS_STEPS = [
  {
    n: "01",
    title: "Discovery",
    duration: "1–2 semaines",
    desc: "Entretiens avec vos utilisateurs et parties prenantes, audit de l'existant, cadrage des objectifs business mesurables.",
  },
  {
    n: "02",
    title: "Design",
    duration: "2–4 semaines",
    desc: "Wireframes, prototypes haute fidélité, itérations rapides basées sur vos retours et ceux d'utilisateurs test.",
  },
  {
    n: "03",
    title: "Test",
    duration: "1–2 semaines",
    desc: "Tests d'utilisabilité modérés, A/B tests si le trafic le permet, ajustements avant le développement.",
  },
  {
    n: "04",
    title: "Handoff",
    duration: "1 semaine",
    desc: "Spécifications détaillées, design system documenté, accompagnement de l'équipe technique jusqu'au déploiement.",
  },
];

const TESTIMONIALS = [
  {
    name: "Julien Roussel",
    role: "CEO",
    company: "Ledgerly",
    quote:
      "Aïssata a compris nos enjeux business dès la première session. Le résultat n'était pas juste plus joli, il a directement fait bouger notre taux d'activation.",
    initials: "JR",
  },
  {
    name: "Sophie Kaminski",
    role: "CTO",
    company: "Meridian Pay",
    quote:
      "Rare de trouver une designer capable de challenger la roadmap produit avec des arguments data. Nos devs ont adoré la clarté des specs livrées.",
    initials: "SK",
  },
  {
    name: "Marc Chen",
    role: "Head of Product",
    company: "Northstar Analytics",
    quote:
      "Le meilleur ROI qu'on ait eu sur une mission freelance. Livraison dans les temps, communication directe, et des chiffres à l'appui.",
    initials: "MC",
  },
];

const NAV_LINKS = [
  { href: "#travaux", label: "Études de cas" },
  { href: "#process", label: "Process" },
  { href: "#temoignages", label: "Témoignages" },
  { href: "#apropos", label: "À propos" },
  { href: "#contact", label: "Contact" },
];

const BUDGET_OPTIONS = ["5 000€ – 8 000€", "8 000€ – 12 000€", "12 000€ – 15 000€", "15 000€ et plus"];

/* ------------------------------------------------------------------ */
/*  Case study card                                                    */
/* ------------------------------------------------------------------ */
function CaseStudyCard({ study }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden hover:shadow-lg hover:shadow-slate-200/60 transition-shadow duration-300">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full text-left p-6 sm:p-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#2563EB] uppercase tracking-wide mb-2">{study.tag}</p>
            <h3 className="text-xl font-semibold text-slate-900 tracking-tight leading-snug">
              {study.title}
            </h3>
            <p className="text-sm text-slate-500 mt-1">{study.client}</p>
          </div>
          <div
            className={`shrink-0 w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center transition-transform duration-300 ${
              open ? "rotate-45 bg-slate-900 border-slate-900" : ""
            }`}
          >
            <ArrowUpRight size={16} className={open ? "text-white" : "text-slate-500"} strokeWidth={2} />
          </div>
        </div>

        <div className="flex gap-6 mt-6">
          {study.metrics.map((m, i) => (
            <MetricBar key={i} {...m} />
          ))}
        </div>
      </button>

      <div
        className={`grid transition-all duration-500 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 sm:px-7 pb-7 pt-1 border-t border-slate-100 space-y-5">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Contexte</p>
              <p className="text-sm text-slate-600 leading-relaxed">{study.context}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Problème</p>
              <p className="text-sm text-slate-600 leading-relaxed">{study.problem}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Process</p>
              <p className="text-sm text-slate-600 leading-relaxed">{study.process}</p>
              <div className="flex gap-1.5 mt-3">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-1.5 flex-1 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-[#2563EB]" style={{ width: open ? "100%" : "0%" }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact form                                                       */
/* ------------------------------------------------------------------ */
function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", budget: BUDGET_OPTIONS[0], message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = useCallback((key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
  }, []);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Merci d'indiquer votre nom.";
    if (!form.email.trim()) {
      next.email = "Merci d'indiquer votre email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Format d'email invalide.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Décrivez votre projet en quelques mots (10 caractères min.).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="border border-slate-200 rounded-2xl p-8 text-center bg-slate-50">
        <div className="w-12 h-12 rounded-full bg-[#2563EB] flex items-center justify-center mx-auto mb-4">
          <Check size={22} className="text-white" strokeWidth={2.5} />
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Message envoyé</h3>
        <p className="text-sm text-slate-500 max-w-sm mx-auto">
          Merci {form.name.split(" ")[0]}, je reviens vers vous sous 24h ouvrées. Pour aller plus vite,
          réservez directement un créneau via Calendly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
            Nom
          </label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={update("name")}
            className={`w-full rounded-xl border px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
              errors.name ? "border-red-300" : "border-slate-200"
            }`}
            placeholder="Jeanne Dupont"
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
            Email professionnel
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={update("email")}
            className={`w-full rounded-xl border px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
              errors.email ? "border-red-300" : "border-slate-200"
            }`}
            placeholder="jeanne@startup.com"
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="block text-sm font-medium text-slate-700 mb-1.5">
          Budget estimé de la mission
        </label>
        <select
          id="budget"
          value={form.budget}
          onChange={update("budget")}
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          {BUDGET_OPTIONS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">
          Décrivez votre projet
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={update("message")}
          className={`w-full rounded-xl border px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] resize-none ${
            errors.message ? "border-red-300" : "border-slate-200"
          }`}
          placeholder="Contexte, objectifs, délai souhaité..."
        />
        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 text-white text-sm font-medium px-6 py-3 rounded-xl hover:bg-[#2563EB] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
      >
        Envoyer le message
        <ArrowRight size={16} />
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/*  Main page                                                           */
/* ------------------------------------------------------------------ */
export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased" style={{ fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif" }}>
      <title>Aïssata Diallo — Design UX/UI pour SaaS &amp; fintech B2B</title>
      <meta
        name="description"
        content="Designer UX/UI freelance senior spécialisée SaaS et fintech B2B. 6 ans d'expérience, 40+ projets, clients de la Series A à C. Basée à Lyon."
      />

      {/* NAV */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/90 backdrop-blur-md border-b border-slate-100" : "bg-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="font-semibold tracking-tight text-slate-900">
            Aïssata Diallo
          </a>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="text-sm font-medium bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-[#2563EB] transition-colors"
            >
              Réserver un appel
            </a>
          </div>
          <button
            className="md:hidden p-2 -mr-2 text-slate-700"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={closeMenu}
                className="block text-sm text-slate-700 py-1"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className="block text-center text-sm font-medium bg-slate-900 text-white px-4 py-2.5 rounded-lg mt-2"
            >
              Réserver un appel
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative pt-36 pb-24 px-6 sm:px-8 overflow-hidden">
          <div
            className="absolute inset-0 -z-10 opacity-[0.35]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "linear-gradient(to bottom, black, transparent)",
              WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
            }}
          />
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 border border-slate-200 rounded-full px-3 py-1.5 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                Disponible pour missions dès septembre 2026
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05] text-slate-900">
                Des interfaces B2B qui transforment vos utilisateurs en clients payants
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                Je conçois les produits SaaS et fintech de startups en croissance. Design UX/UI orienté
                résultats mesurables : activation, conversion, rétention.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-medium px-6 py-3.5 rounded-xl hover:bg-[#2563EB] transition-colors duration-200"
                >
                  <Calendar size={16} />
                  Réserver un appel
                </a>
                <a
                  href="#travaux"
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 px-6 py-3.5 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors duration-200"
                >
                  Voir les études de cas
                  <ArrowRight size={16} />
                </a>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <p className="mt-8 text-sm text-slate-400">
                6 ans d'expérience · 40+ projets livrés · clients Series A à C
              </p>
            </Reveal>
          </div>
        </section>

        {/* LOGOS */}
        <section className="px-6 sm:px-8 pb-20">
          <Reveal>
            <div className="max-w-5xl mx-auto">
              <p className="text-center text-xs font-medium text-slate-400 uppercase tracking-wider mb-8">
                Ils m'ont fait confiance
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
                {CLIENT_LOGOS.map((name) => (
                  <span
                    key={name}
                    className="text-lg font-semibold tracking-tight text-slate-300 hover:text-slate-500 transition-colors cursor-default select-none"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* CASE STUDIES */}
        <section id="travaux" className="px-6 sm:px-8 py-20 bg-slate-50 scroll-mt-16">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="max-w-2xl mb-14">
                <p className="text-xs font-semibold text-[#2563EB] uppercase tracking-wide mb-3">Études de cas</p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                  Quatre projets, quatre résultats mesurés
                </h2>
              </div>
            </Reveal>
            <div className="grid gap-5">
              {CASE_STUDIES.map((s, i) => (
                <Reveal key={s.id} delay={i * 80}>
                  <CaseStudyCard study={s} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="px-6 sm:px-8 py-20 scroll-mt-16">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="max-w-2xl mb-14">
                <p className="text-xs font-semibold text-[#2563EB] uppercase tracking-wide mb-3">Méthode</p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                  Un process pensé pour les cycles de développement produit
                </h2>
              </div>
            </Reveal>
            <div className="grid md:grid-cols-4 gap-8 md:gap-6 relative">
              <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-slate-200" />
              {PROCESS_STEPS.map((step, i) => (
                <Reveal key={step.n} delay={i * 100}>
                  <div className="relative">
                    <div className="relative z-10 w-12 h-12 rounded-full bg-white border-2 border-slate-900 flex items-center justify-center text-sm font-semibold text-slate-900 mb-5">
                      {step.n}
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mb-1">{step.title}</h3>
                    <p className="text-xs text-[#2563EB] font-medium mb-2.5">{step.duration}</p>
                    <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="temoignages" className="px-6 sm:px-8 py-20 bg-slate-50 scroll-mt-16">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="max-w-2xl mb-14">
                <p className="text-xs font-semibold text-[#2563EB] uppercase tracking-wide mb-3">Témoignages</p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                  Ce qu'en disent les équipes produit
                </h2>
              </div>
            </Reveal>
            <div className="grid md:grid-cols-3 gap-5">
              {TESTIMONIALS.map((t, i) => (
                <Reveal key={t.name} delay={i * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 h-full flex flex-col">
                    <p className="text-sm text-slate-600 leading-relaxed flex-1">"{t.quote}"</p>
                    <div className="flex items-center gap-3 mt-6 pt-5 border-t border-slate-100">
                      <div className="w-10 h-10 rounded-full bg-slate-900 text-white text-xs font-semibold flex items-center justify-center shrink-0">
                        {t.initials}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{t.name}</p>
                        <p className="text-xs text-slate-500">
                          {t.role}, {t.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="apropos" className="px-6 sm:px-8 py-20 scroll-mt-16">
          <div className="max-w-5xl mx-auto grid md:grid-cols-[auto_1fr] gap-10 items-start">
            <Reveal>
              <GeometricAvatar size={110} />
            </Reveal>
            <Reveal delay={80}>
              <div>
                <p className="text-xs font-semibold text-[#2563EB] uppercase tracking-wide mb-3">À propos</p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 mb-6">
                  Designer produit, ancienne développeuse, toujours orientée business
                </h2>
                <div className="space-y-4 text-slate-600 leading-relaxed max-w-2xl">
                  <p>
                    J'ai commencé ma carrière côté développement front-end dans une fintech lyonnaise, avant
                    de basculer vers le design produit il y a 6 ans. Cette double casquette m'aide à livrer
                    des interfaces que les équipes techniques peuvent implémenter sans allers-retours
                    inutiles.
                  </p>
                  <p>
                    Depuis, j'ai accompagné plus de 40 startups SaaS et fintech, de la Series A à la Series C,
                    sur des sujets d'activation, de conversion et de simplification d'interfaces complexes.
                  </p>
                  <p>
                    Ma conviction : le design n'est pas une couche esthétique ajoutée à la fin, c'est un
                    levier business qui se mesure. Chaque mission démarre par une hypothèse chiffrée et se
                    termine par un résultat vérifiable.
                  </p>
                </div>
                <div className="flex gap-3 mt-8">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg px-4 py-2 hover:border-slate-300 transition-colors"
                  >
                    <Linkedin size={16} />
                    LinkedIn
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg px-4 py-2 hover:border-slate-300 transition-colors"
                  >
                    <Dribbble size={16} />
                    Dribbble
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="px-6 sm:px-8 py-20 bg-slate-50 scroll-mt-16">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-12">
            <Reveal>
              <div>
                <p className="text-xs font-semibold text-[#2563EB] uppercase tracking-wide mb-3">Contact</p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 mb-5">
                  Parlons de votre projet
                </h2>
                <p className="text-slate-600 leading-relaxed mb-8 max-w-md">
                  Je prends en général 1 à 2 nouvelles missions par trimestre. Pour les projets urgents ou
                  pour échanger directement, réservez un appel de 30 minutes.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-medium px-6 py-3.5 rounded-xl hover:bg-[#2563EB] transition-colors duration-200"
                >
                  <Calendar size={16} />
                  Ouvrir mon Calendly
                </a>
                <div className="flex items-center gap-4 mt-10 pt-8 border-t border-slate-200">
                  <a href="#" className="text-slate-400 hover:text-slate-700 transition-colors" aria-label="LinkedIn">
                    <Linkedin size={20} />
                  </a>
                  <a href="#" className="text-slate-400 hover:text-slate-700 transition-colors" aria-label="Dribbble">
                    <Dribbble size={20} />
                  </a>
                  <span className="text-sm text-slate-400 ml-2">Lyon, France · réponse sous 24h</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="px-6 sm:px-8 py-8 border-t border-slate-100">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <span>© 2026 Aïssata Diallo. Tous droits réservés.</span>
          <span>Design UX/UI freelance · Lyon</span>
        </div>
      </footer>
    </div>
  );
}
