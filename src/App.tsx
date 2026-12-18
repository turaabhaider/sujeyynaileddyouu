import { useState, useEffect, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  Heart,
  Check,
  Info,
} from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/sujeyynaileddyou_/";
const THREADS_URL = "https://www.threads.com/@sujeyynaileddyou_";

const CherryEmblem = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 10c1.2-3.8 3.6-6.2 7-7" />
    <path d="M12 10C10.5 7 8.4 5.2 6 4.5" />
    <circle cx="8" cy="16.5" r="3.8" fill="currentColor" fillOpacity="0.16" />
    <circle cx="16" cy="17.5" r="3.8" fill="currentColor" fillOpacity="0.16" />
  </svg>
);

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const ThreadsIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 12a7 7 0 1 0-7 7c2.4 0 4.3-1.1 5.1-2.6" />
    <path d="M15.5 12a3.5 3.5 0 1 0-3.5 3.5c1.8 0 3.5-1.1 3.5-2.8V9.8" />
  </svg>
);

type GalleryItem = {
  id: string;
  title: string;
  style: string;
  image: string;
  tall?: boolean;
};

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Nail Gallery", href: "#gallery" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Book Now", href: "#booking" },
];

const SERVICES = [
  {
    num: "01",
    title: "CLASSIC NAILS",
    desc: "A clean and timeless look for everyday beauty.",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
  },
  {
    num: "02",
    title: "FRENCH TIPS",
    desc: "Elegant nail designs with a modern twist.",
    image:
      "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85",
  },
  {
    num: "03",
    title: "CREATIVE NAIL ART",
    desc: "Expressive details, patterns, and personalized designs.",
    image:
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=85",
  },
  {
    num: "04",
    title: "CHROME & GLOSS",
    desc: "Shiny, eye-catching finishes with a polished aesthetic.",
    image:
      "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=85",
  },
  {
    num: "05",
    title: "CUSTOM NAIL SETS",
    desc: "Personalized nail looks inspired by your style.",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85",
  },
  {
    num: "06",
    title: "SEASONAL DESIGNS",
    desc: "Creative looks inspired by current trends and special occasions.",
    image:
      "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85",
  },
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "n1",
    title: "Glossy Cherry Set",
    style: "Cherry-Red Nails",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
    tall: true,
  },
  {
    id: "n2",
    title: "Soft Blush Almond",
    style: "Pink & Nude",
    image:
      "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "n3",
    title: "Sculpted French Line",
    style: "French Tips",
    image:
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=85",
    tall: true,
  },
  {
    id: "n4",
    title: "Mirror Pearl Shine",
    style: "Chrome Nail Art",
    image:
      "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "n5",
    title: "Micro Shimmer Accent",
    style: "Glitter Details",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "n6",
    title: "Petal & Dimensional Art",
    style: "Floral & 3D-Inspired",
    image:
      "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85",
    tall: true,
  },
];

const FEATURED_OBSESSIONS = [
  {
    title: "Cherry Bomb",
    desc: "High-shine crimson tones with bold editorial attitude.",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Pretty in Pink",
    desc: "Soft blush hues and delicate feminine polish.",
    image:
      "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Gloss Affair",
    desc: "Glass-like finishes crafted for effortless reflection.",
    image:
      "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "French Crush",
    desc: "Crisp tip geometry reimagined for modern sets.",
    image:
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=85",
  },
];

const SOCIAL_STRIP = [
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=700&q=80",
];

type BookingForm = {
  fullName: string;
  instagram: string;
  preferredDate: string;
  desiredDesign: string;
  notes: string;
};

const INITIAL_BOOKING: BookingForm = {
  fullName: "",
  instagram: "",
  preferredDate: "",
  desiredDesign: "",
  notes: "",
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const [form, setForm] = useState<BookingForm>(INITIAL_BOOKING);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingForm, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || lightbox ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, lightbox]);

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof BookingForm, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!form.instagram.trim()) next.instagram = "Please include your Instagram handle.";
    if (!form.preferredDate.trim()) next.preferredDate = "Please pick a preferred date.";
    if (!form.desiredDesign.trim()) next.desiredDesign = "Tell us the nail look you want.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-cream text-ink font-sans">
      {/* 3. Navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-cream/95 backdrop-blur-md border-b border-blush shadow-sm"
            : "bg-pinklight/85 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          <a href="#home" className="leading-none group">
            <span className="font-serif text-xl sm:text-2xl tracking-[0.14em] font-semibold text-burgundy flex items-center gap-1.5">
              SUJEYY
              <motion.span
                animate={{ y: [0, -2.5, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex text-cherry"
              >
                <CherryEmblem className="w-5 h-5" />
              </motion.span>
            </span>
            <span className="text-[10px] tracking-[0.26em] uppercase text-cherry block mt-0.5">
              NAILED YOU
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] text-ink/85 hover:text-cherry transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sujeyy Nailed You on Instagram"
              className="p-2 text-burgundy hover:text-cherry transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href="#booking"
              className="inline-flex items-center gap-2 bg-cherry text-white text-xs uppercase tracking-[0.18em] px-5 py-3 rounded-full hover:bg-burgundy transition-colors shadow-sm"
            >
              BOOK APPOINTMENT
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2 text-burgundy"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-burgundy text-cream flex flex-col justify-between px-8 py-10"
          >
            <div className="flex items-center justify-between">
              <div className="leading-none">
                <span className="font-serif text-2xl tracking-[0.16em] flex items-center gap-1.5">
                  SUJEYY <CherryEmblem className="w-5 h-5 text-blush" />
                </span>
                <span className="text-[10px] tracking-[0.26em] uppercase text-blush">
                  NAILED YOU
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 text-blush hover:text-white"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-4xl hover:text-blush transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="space-y-3 border-t border-white/15 pt-6 text-sm text-blush">
              <p className="text-xs uppercase tracking-[0.2em]">
                Houston, TX 77015 · $15 Deposit Required
              </p>
              <div className="flex items-center gap-5 text-cream">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="underline">
                  Instagram
                </a>
                <a href={THREADS_URL} target="_blank" rel="noopener noreferrer" className="underline">
                  Threads
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* 4. Hero Section */}
        <section id="home" className="relative overflow-hidden bg-pinklight/65 border-b border-blush">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 py-14 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-burgundy font-medium bg-white/80 px-4 py-1.5 rounded-full border border-blush">
                <CherryEmblem className="w-4 h-4 text-cherry" />
                HOUSTON, TEXAS · NAIL ART STUDIO
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.8rem] leading-[1.01] text-ink font-normal">
                NAILS THAT
                <br />
                SPEAK FOR
                <br />
                <span className="italic text-cherry">THEMSELVES.</span>
              </h1>

              <p className="text-base sm:text-lg text-ink/80 max-w-lg leading-relaxed">
                Your next favorite set starts here. Express your style through beautiful nail art,
                creative details, and personalized designs.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2 bg-cherry text-white px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-burgundy transition-colors shadow-sm"
                >
                  BOOK YOUR APPOINTMENT
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-2 bg-white text-burgundy border border-cherry/30 px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-blush/60 transition-colors"
                >
                  EXPLORE NAIL ART
                </a>
              </div>

              <div className="pt-4 text-xs uppercase tracking-[0.24em] text-burgundy/85 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>77015 · HOUSTON, TX</span>
                <span>·</span>
                <span>NOW ACCEPTING NEW CLIENTS</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:col-span-6 relative"
            >
              <div className="absolute -inset-4 bg-blush rounded-[2.25rem] -rotate-2 -z-10" />
              <div className="overflow-hidden rounded-[2rem] aspect-[4/5] shadow-2xl shadow-burgundy/10 bg-white border border-white">
                <img
                  src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=85"
                  alt="Glossy cherry-red and pink editorial nail art"
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 left-6 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-lg border border-blush flex items-center gap-2.5"
              >
                <CherryEmblem className="w-5 h-5 text-cherry" />
                <span className="font-serif italic text-sm text-burgundy">
                  $15 Deposit Required · DM @sujeyynaileddyou_
                </span>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* 5. Introduction Section */}
        <section className="py-24 lg:py-32 bg-cream">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-6 relative">
              <div className="overflow-hidden rounded-3xl aspect-[4/5] bg-blush shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1100&q=85"
                  alt="Editorial nail set close-up"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block w-48 aspect-square rounded-2xl overflow-hidden border-8 border-cream shadow-xl -mt-28 ml-auto mr-4 relative z-10 bg-white">
                <img
                  src="https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=700&q=80"
                  alt="Glossy nail finish detail"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.26em] text-cherry font-semibold">
                WELCOME TO SUJEYY NAILED YOU
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl leading-[1.06] font-normal">
                Your Nails. Your Vibe.{" "}
                <span className="italic text-cherry">Your Signature.</span>
              </h2>
              <p className="text-base sm:text-lg text-ink/80 leading-relaxed">
                Welcome to Sujeyy Nailed You, where nail art becomes a form of self-expression.
                Whether you love timeless elegance or bold creative designs, every appointment is an
                opportunity to show off your personal style.
              </p>
              <p className="font-serif italic text-xl sm:text-2xl text-burgundy border-l-2 border-cherry pl-5">
                GOOD NAILS. GOOD MOOD. GREAT ENERGY.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Nail Services Section */}
        <section id="services" className="py-24 lg:py-32 bg-white border-y border-blush">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.26em] text-cherry font-semibold">
                  Suggested Categories
                </p>
                <h2 className="font-serif text-4xl sm:text-6xl font-normal">THE NAIL MENU</h2>
                <p className="text-ink/75 text-base sm:text-lg">Find your next favorite set.</p>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-cherry text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-burgundy transition-colors self-start md:self-auto"
              >
                ASK ABOUT AVAILABLE SERVICES
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {SERVICES.map((srv) => (
                <article
                  key={srv.num}
                  className="group bg-cream rounded-3xl border border-blush overflow-hidden flex flex-col hover:shadow-xl hover:shadow-burgundy/10 transition-all"
                >
                  <div className="overflow-hidden aspect-[4/3] bg-pinklight">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-7 flex flex-col flex-1 space-y-3">
                    <span className="font-serif italic text-xl text-cherry">{srv.num}</span>
                    <h3 className="font-serif text-2xl text-ink">{srv.title}</h3>
                    <p className="text-sm text-ink/75 leading-relaxed flex-1">{srv.desc}</p>
                    <a
                      href="#booking"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-burgundy font-medium pt-2 hover:text-cherry"
                    >
                      View details <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Signature Nail Art Gallery */}
        <section id="gallery" className="py-24 lg:py-32 bg-pinklight/60">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.26em] text-cherry font-semibold">
                  Little details. Big statement.
                </p>
                <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                  THE ART OF BEING NAILED.
                </h2>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-burgundy text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-cherry transition-colors self-start md:self-auto"
              >
                <InstagramIcon className="w-4 h-4" />
                SEE MORE NAIL ART
              </a>
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {GALLERY_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightbox(item)}
                  className={`group relative block w-full overflow-hidden rounded-3xl bg-white shadow-sm ${
                    item.tall ? "aspect-[4/5]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-burgundy/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6 text-white">
                    <div className="text-left">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-blush">
                        {item.style}
                      </p>
                      <p className="font-serif text-2xl">{item.title}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Featured Designs */}
        <section className="py-24 lg:py-32 bg-cream">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10">
            <div className="text-center max-w-xl mx-auto mb-14 space-y-2">
              <p className="text-xs uppercase tracking-[0.26em] text-cherry font-semibold">
                Editorial Labels
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                CURRENT NAIL OBSESSION.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {FEATURED_OBSESSIONS.map((design) => (
                <article
                  key={design.title}
                  className="group bg-white rounded-3xl border border-blush overflow-hidden flex flex-col"
                >
                  <div className="overflow-hidden aspect-[4/5] bg-pinklight">
                    <img
                      src={design.image}
                      alt={design.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1 space-y-2.5">
                    <h3 className="font-serif text-2xl text-burgundy">{design.title}</h3>
                    <p className="text-sm text-ink/75 leading-relaxed flex-1">{design.desc}</p>
                    <a
                      href="#gallery"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-cherry font-medium pt-2"
                    >
                      Explore design <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Why Clients Should Choose Sujeyy */}
        <section className="py-20 bg-blush/55 border-y border-blush">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                num: "01",
                title: "PERSONAL EXPRESSION",
                text: "Your nails should reflect your personality and individual style.",
              },
              {
                icon: CherryEmblem,
                num: "02",
                title: "CREATIVE DETAILS",
                text: "Beautiful nail inspiration brought together through thoughtful design.",
              },
              {
                icon: Heart,
                num: "03",
                title: "NEW CLIENT FRIENDLY",
                text: "New clients are always welcome. Get in touch to discuss your next set.",
              },
            ].map((block) => (
              <div
                key={block.num}
                className="bg-cream rounded-3xl p-8 border border-white shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between text-cherry">
                  <block.icon className="w-6 h-6" />
                  <span className="font-serif italic text-2xl text-burgundy">{block.num}</span>
                </div>
                <h3 className="font-serif text-2xl text-ink">{block.title}</h3>
                <p className="text-sm text-ink/75 leading-relaxed">{block.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 10. Meet the Nail Tech */}
        <section id="about" className="py-24 lg:py-32 bg-cream">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7 overflow-hidden rounded-3xl aspect-[3/4] bg-blush shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85"
                  alt="Lifestyle nail art studio portrait"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-5 overflow-hidden rounded-3xl aspect-[4/5] bg-pinklight shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=800&q=85"
                  alt="Nail workstation and polish details"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.26em] text-cherry font-semibold">
                THE GIRL BEHIND THE NAILS
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                Meet Your New Nail <span className="italic text-cherry">Bestie.</span>
              </h2>
              <p className="text-base sm:text-lg text-ink/80 leading-relaxed">
                Hi, I&apos;m Sujeyy! I&apos;m the nail technician behind Sujeyy Nailed You,
                creating a space for self-expression, beautiful nail inspiration, and personalized
                nail experiences in Houston, Texas.
              </p>
              <a
                href="#booking"
                className="inline-flex items-center gap-2 bg-cherry text-white px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-burgundy transition-colors"
              >
                LET&apos;S GET YOU BOOKED
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* 11. How to Book */}
        <section className="py-24 bg-white border-y border-blush">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 space-y-14">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <p className="text-xs uppercase tracking-[0.26em] text-cherry font-semibold">
                Simple DM Booking
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                YOUR NEXT SET STARTS HERE.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "EXPLORE",
                  desc: "Browse nail designs and find inspiration for your next appointment.",
                },
                {
                  step: "02",
                  title: "GET IN TOUCH",
                  desc: "Contact Sujeyy through Instagram to discuss appointment availability and service details.",
                },
                {
                  step: "03",
                  title: "SECURE YOUR SPOT",
                  desc: "Confirm your appointment and submit the required $15 deposit according to the booking instructions.",
                },
              ].map((s) => (
                <div key={s.step} className="bg-cream rounded-3xl p-8 border border-blush space-y-3">
                  <span className="font-serif italic text-3xl text-cherry">{s.step}</span>
                  <h3 className="text-xs uppercase tracking-[0.24em] font-semibold text-burgundy">
                    {s.title}
                  </h3>
                  <p className="text-sm text-ink/75 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-pinklight border border-cherry/30 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-3.5">
                <Info className="w-5 h-5 text-cherry shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] font-bold text-burgundy">
                    $15 DEPOSIT REQUIRED
                  </p>
                  <p className="text-sm text-ink/80 mt-1">
                    A $15 deposit is required to secure your appointment. Contact Sujeyy for
                    booking details.
                  </p>
                </div>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-cherry text-white px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-burgundy transition-colors shrink-0"
              >
                <InstagramIcon className="w-4 h-4" />
                BOOK THROUGH INSTAGRAM
              </a>
            </div>
          </div>
        </section>

        {/* 12. New Clients Section */}
        <section className="py-20 lg:py-24 bg-burgundy text-cream overflow-hidden">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-blush text-xs uppercase tracking-[0.26em]">
                <CherryEmblem className="w-4 h-4" />
                Houston, TX 77015
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.02] uppercase">
                NEW HERE? WE&apos;D LOVE TO HAVE YOU.
              </h2>
              <p className="text-base sm:text-lg text-cream/85 max-w-xl leading-relaxed">
                Ready for a fresh set? New clients are welcome. Let&apos;s find a nail look that
                feels completely you.
              </p>
              <a
                href="#booking"
                className="inline-flex items-center gap-2 bg-cream text-burgundy px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-medium hover:bg-blush transition-colors"
              >
                LET&apos;S GET STARTED
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-5 overflow-hidden rounded-3xl aspect-[4/3] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1000&q=85"
                alt="Fresh manicured set"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* 13. Instagram Social Section */}
        <section className="py-24 bg-cream">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h2 className="font-serif text-4xl sm:text-5xl font-normal">
                  NAILED IT. NOW LET&apos;S SHOW IT OFF.
                </h2>
                <p className="text-ink/75 max-w-lg">
                  Follow along for nail inspiration, fresh designs, and a closer look at the work.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-cherry text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-burgundy transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  FOLLOW @SUJEYYNAILEDDYOU_
                </a>
                <a
                  href={THREADS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-burgundy text-burgundy px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-blush transition-colors"
                >
                  <ThreadsIcon className="w-4 h-4" />
                  Threads
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {SOCIAL_STRIP.map((src, idx) => (
                <a
                  key={idx}
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group aspect-square overflow-hidden rounded-2xl bg-blush"
                >
                  <img
                    src={src}
                    alt={`Nail inspiration ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 14. Contact & Booking Section */}
        <section id="booking" className="py-24 lg:py-32 bg-pinklight/70 border-t border-blush">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-[0.26em] text-cherry font-semibold">
                Appointments
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal">
                LET&apos;S MAKE YOUR NEXT SET UNFORGETTABLE.
              </h2>
              <p className="text-base text-ink/80 leading-relaxed">
                Have a nail design in mind? Reach out and let&apos;s talk about your next
                appointment.
              </p>

              <div className="bg-white rounded-3xl border border-blush p-6 space-y-2 text-sm shadow-sm">
                <p className="font-serif text-2xl text-burgundy">SUJEYY NAILED YOU</p>
                <p>Location: Houston, TX 77015</p>
                <p>
                  Booking:{" "}
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-cherry font-medium"
                  >
                    Instagram DM (@sujeyynaileddyou_)
                  </a>
                </p>
                <p className="text-burgundy font-semibold pt-1">Deposit: $15 required</p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl border border-blush p-8 sm:p-10 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto rounded-full bg-pinklight flex items-center justify-center text-cherry">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-3xl text-burgundy">
                    Request Preview Recorded
                  </h3>
                  <p className="text-sm text-ink/80 max-w-md mx-auto leading-relaxed">
                    No backend is connected, so this does not confirm a real appointment. To book
                    your spot ($15 deposit required), DM{" "}
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-cherry font-medium"
                    >
                      @sujeyynaileddyou_
                    </a>{" "}
                    on Instagram.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(INITIAL_BOOKING);
                    }}
                    className="text-xs uppercase tracking-[0.2em] border border-cherry text-cherry px-6 py-3 rounded-full"
                  >
                    Reset Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} noValidate className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full bg-cream border border-blush rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cherry"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-cherry mt-1">{errors.fullName}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Instagram Username *
                      </label>
                      <input
                        type="text"
                        value={form.instagram}
                        onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                        placeholder="@yourhandle"
                        className="w-full bg-cream border border-blush rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cherry"
                      />
                      {errors.instagram && (
                        <p className="text-xs text-cherry mt-1">{errors.instagram}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Preferred Appointment Date *
                      </label>
                      <input
                        type="date"
                        value={form.preferredDate}
                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                        className="w-full bg-cream border border-blush rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cherry"
                      />
                      {errors.preferredDate && (
                        <p className="text-xs text-cherry mt-1">{errors.preferredDate}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Desired Nail Design *
                      </label>
                      <input
                        type="text"
                        value={form.desiredDesign}
                        onChange={(e) => setForm({ ...form, desiredDesign: e.target.value })}
                        placeholder="Cherry set, French tips, chrome..."
                        className="w-full bg-cream border border-blush rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cherry"
                      />
                      {errors.desiredDesign && (
                        <p className="text-xs text-cherry mt-1">{errors.desiredDesign}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                      Additional Notes
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full bg-cream border border-blush rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cherry"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-cherry text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-medium hover:bg-burgundy transition-colors"
                  >
                    REQUEST AN APPOINTMENT
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* 15. Footer */}
      <footer className="bg-burgundy text-cream/90 pt-16 pb-10">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl tracking-[0.14em] text-white">
                SUJEYY NAILED YOU
              </span>
              <CherryEmblem className="w-5 h-5 text-blush" />
            </div>
            <p className="font-serif italic text-blush text-lg">
              &ldquo;Your nails, your style, your moment.&rdquo;
            </p>
            <p className="text-sm text-cream/80">Houston, TX 77015</p>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <p className="text-xs uppercase tracking-[0.24em] text-blush mb-3">Navigation</p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-blush">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <p className="text-xs uppercase tracking-[0.24em] text-blush">Social</p>
            <div className="flex flex-col gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-blush"
              >
                <InstagramIcon className="w-4 h-4" />
                Instagram
              </a>
              <a
                href={THREADS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-blush"
              >
                <ThreadsIcon className="w-4 h-4" />
                Threads
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-[1380px] mx-auto px-6 md:px-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-cream/75">
          <p>© 2026 Sujeyy Nailed You. All Rights Reserved.</p>
          <p className="text-blush">STAY CUTE. STAY GLOSSY. STAY NAILED.</p>
        </div>
      </footer>

      {/* Gallery Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[70] bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-cream text-ink max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="aspect-[4/3] bg-pinklight">
                <img
                  src={lightbox.image}
                  alt={lightbox.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-cherry">
                    {lightbox.style}
                  </p>
                  <h3 className="font-serif text-3xl text-burgundy">{lightbox.title}</h3>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cherry text-white px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em]"
                  >
                    DM to Book
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label="Close lightbox"
                    className="p-2 text-ink/70 hover:text-ink"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}