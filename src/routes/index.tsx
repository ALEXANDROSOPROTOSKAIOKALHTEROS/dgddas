import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Mail,
  MessageCircle,
  MapPin,
  BedDouble,
  Waves,
  Leaf,
  Bath,
  Wine,
  Trees,
  Sun,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import aerial from "@/assets/villa/aerial.jpeg";
import livingPool from "@/assets/villa/living-pool.jpeg";
import lounge from "@/assets/villa/lounge.jpeg";
import billiard from "@/assets/villa/billiard.jpeg";
import kitchen from "@/assets/villa/kitchen.jpeg";
import poolAerial from "@/assets/villa/pool-aerial.jpeg";
import exteriorDay from "@/assets/villa/exterior-day.jpeg";
import champagne from "@/assets/villa/champagne.jpeg";
import exteriorDusk from "@/assets/villa/exterior-dusk.jpeg";
import poolsideView from "@/assets/villa/poolside-view.jpeg";
import bathroom from "@/assets/villa/bathroom.jpeg";
import seaView from "@/assets/villa/sea-view.jpeg";
import loungeBilliard from "@/assets/villa/lounge-billiard.jpeg";
import bedroom from "@/assets/villa/bedroom.jpeg";
import bedroomTv from "@/assets/villa/bedroom-tv.jpeg";
import kitchenClassic from "@/assets/villa/kitchen-classic.jpeg";

const SITE_URL = "https://vouliagmeni-villa-escape.lovable.app";
const OG_IMAGE = `${SITE_URL}${aerial}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Luxury Villa Vouliagmeni — Private Seaside Retreat in Athens" },
      {
        name: "description",
        content:
          "A six-bedroom luxury villa with private pool in Vouliagmeni, Athens. Privacy, elegance and the Athenian Riviera — moments from the sea.",
      },
      { property: "og:title", content: "Luxury Villa Vouliagmeni — Athens" },
      { property: "og:description", content: "Six-bedroom seaside villa with private pool on the Athenian Riviera." },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:url", content: SITE_URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: "Luxury Villa Vouliagmeni",
          description:
            "Six-bedroom luxury villa with private pool in Vouliagmeni, Athenian Riviera.",
          image: OG_IMAGE,
          url: SITE_URL,
          telephone: "+306978892988",
          email: "info.landevelopment@gmail.com",
          priceRange: "€€€€",
          numberOfRooms: 6,
          petsAllowed: false,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Kyvelis 1",
            addressLocality: "Voula",
            postalCode: "16673",
            addressRegion: "Attica",
            addressCountry: "GR",
          },
          geo: { "@type": "GeoCoordinates", latitude: 37.8167, longitude: 23.7833 },
          amenityFeature: [
            { "@type": "LocationFeatureSpecification", name: "Private Pool", value: true },
            { "@type": "LocationFeatureSpecification", name: "Sea View", value: true },
            { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
            { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
            { "@type": "LocationFeatureSpecification", name: "Private Garden", value: true },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

type Lang = "en" | "el";

const t = {
  en: {
    nav: { gallery: "Gallery", about: "The Villa", location: "Location", contact: "Contact" },
    heroEyebrow: "Vouliagmeni · Athenian Riviera",
    heroTitle: "A Private Seaside Sanctuary",
    heroSub: "Six-bedroom luxury villa with private pool — moments from the sea.",
    cta: "Reserve Your Stay",
    welcome: "Welcome",
    aboutTitle: "Where the Aegean meets refined living",
    aboutBody:
      "Tucked into the most prestigious enclave of the Athenian Riviera, our six-bedroom villa offers absolute privacy, a private pool, and the unhurried elegance of Vouliagmeni — minutes from turquoise coves, marinas and the heart of Athens.",
    features: [
      { icon: Waves, title: "Seaside Location", body: "Steps from Vouliagmeni's turquoise coves, beaches, and Astir marina." },
      { icon: ShieldCheck, title: "Privacy & Calm", body: "Gated grounds and lush gardens for complete seclusion." },
      { icon: BedDouble, title: "Six Bedrooms", body: "Sleeps up to 12 guests across spacious, light-filled suites." },
      { icon: Sun, title: "Private Pool", body: "Sun-drenched outdoor pool with loungers and bar area." },
      { icon: Wine, title: "Entertainment", body: "Billiard room, lounges, and elegant dining for memorable evenings." },
      { icon: Bath, title: "Spa Bathrooms", body: "Generous bathrooms with whirlpool tubs and rainfall showers." },
      { icon: Trees, title: "Mediterranean Gardens", body: "Cypresses, palms and olive trees frame the entire estate." },
      { icon: Sparkles, title: "Concierge Service", body: "Personalised support — from chef bookings to private transfers." },
    ],
    galleryEyebrow: "Gallery",
    galleryTitle: "Inside the Villa",
    highlights: [
      { value: "6", label: "Bedrooms" },
      { value: "12", label: "Guests" },
      { value: "5", label: "Bathrooms" },
      { value: "Private", label: "Pool" },
    ],
    locationTitle: "Find Us",
    locationSub: "Vouliagmeni · Athenian Riviera, Greece",
    address: "Kyvelis 1, Voula 166 73, Athens, Greece",
    contactTitle: "Booking & Enquiries",
    contactSub: "For availability and private viewings, reach out anytime.",
    whatsapp: "WhatsApp",
    email: "Email",
    call: "Call",
    enquire: "Enquire",
    footer: "Luxury Villa · Vouliagmeni, Athens",
    rights: "All rights reserved.",
  },
  el: {
    nav: { gallery: "Συλλογή", about: "Η Βίλλα", location: "Τοποθεσία", contact: "Επικοινωνία" },
    heroEyebrow: "Βουλιαγμένη · Αθηναϊκή Ριβιέρα",
    heroTitle: "Ένα Ιδιωτικό Παραθαλάσσιο Καταφύγιο",
    heroSub: "Πολυτελής βίλλα έξι υπνοδωματίων με ιδιωτική πισίνα — λίγα βήματα από τη θάλασσα.",
    cta: "Κλείστε τη Διαμονή σας",
    welcome: "Καλωσορίσατε",
    aboutTitle: "Εκεί που το Αιγαίο συναντά την κομψότητα",
    aboutBody:
      "Στην πιο εκλεκτή γωνιά της Αθηναϊκής Ριβιέρας, η βίλλα έξι υπνοδωματίων προσφέρει απόλυτη ιδιωτικότητα, ιδιωτική πισίνα και τη γαλήνια πολυτέλεια της Βουλιαγμένης.",
    features: [
      { icon: Waves, title: "Δίπλα στη Θάλασσα", body: "Λίγα βήματα από τους τιρκουάζ όρμους και τη μαρίνα Αστέρα." },
      { icon: ShieldCheck, title: "Ιδιωτικότητα", body: "Περιφραγμένος χώρος και καταπράσινος κήπος για απόλυτη ηρεμία." },
      { icon: BedDouble, title: "Έξι Υπνοδωμάτια", body: "Φιλοξενεί έως 12 άτομα σε ευρύχωρες, φωτεινές σουίτες." },
      { icon: Sun, title: "Ιδιωτική Πισίνα", body: "Ηλιόλουστη εξωτερική πισίνα με ξαπλώστρες και bar." },
      { icon: Wine, title: "Ψυχαγωγία", body: "Δωμάτιο μπιλιάρδου, σαλόνια και κομψή τραπεζαρία." },
      { icon: Bath, title: "Spa Μπάνια", body: "Ευρύχωρα μπάνια με υδρομασάζ και ντους βροχής." },
      { icon: Trees, title: "Μεσογειακός Κήπος", body: "Κυπαρίσσια, φοίνικες και ελιές περιβάλλουν τη βίλλα." },
      { icon: Sparkles, title: "Υπηρεσίες Concierge", body: "Εξατομικευμένη υποστήριξη — σεφ, μεταφορές και πολλά άλλα." },
    ],
    galleryEyebrow: "Συλλογή",
    galleryTitle: "Μέσα στη Βίλλα",
    highlights: [
      { value: "6", label: "Υπνοδωμάτια" },
      { value: "12", label: "Άτομα" },
      { value: "5", label: "Μπάνια" },
      { value: "Ιδιωτική", label: "Πισίνα" },
    ],
    locationTitle: "Βρείτε μας",
    locationSub: "Βουλιαγμένη · Αθηναϊκή Ριβιέρα, Ελλάδα",
    address: "Κυβέλης 1, Βούλα 166 73, Αθήνα, Ελλάδα",
    contactTitle: "Κρατήσεις & Πληροφορίες",
    contactSub: "Για διαθεσιμότητα και ιδιωτικές επισκέψεις, επικοινωνήστε ελεύθερα.",
    whatsapp: "WhatsApp",
    email: "Email",
    call: "Κλήση",
    enquire: "Επικοινωνία",
    footer: "Πολυτελής Βίλλα · Βουλιαγμένη, Αθήνα",
    rights: "Με επιφύλαξη παντός δικαιώματος.",
  },
} as const;

const PHONE = "+306978892988";
const PHONE_DISPLAY = "+30 697 889 2988";
const EMAIL = "info.landevelopment@gmail.com";
const VILLA_NAME = "Luxury Villa Vouliagmeni";

const PREFILL = {
  en: {
    waMessage: `Hello! I'm interested in booking ${VILLA_NAME} (Vouliagmeni, Athens). Could you please share availability, pricing and booking details? Thank you!`,
    emailSubject: `Booking enquiry — ${VILLA_NAME}`,
    emailBody: `Hello,\n\nI'm interested in booking ${VILLA_NAME} in Vouliagmeni, Athens.\n\nCould you please share:\n• Availability for my preferred dates\n• Nightly / weekly rates\n• Booking process and deposit details\n\nDesired check-in:\nDesired check-out:\nNumber of guests:\n\nThank you!\n`,
  },
  el: {
    waMessage: `Γεια σας! Ενδιαφέρομαι για κράτηση στη ${VILLA_NAME} (Βουλιαγμένη, Αθήνα). Θα μπορούσατε να μου στείλετε διαθεσιμότητα, τιμές και λεπτομέρειες κράτησης; Ευχαριστώ!`,
    emailSubject: `Αίτημα κράτησης — ${VILLA_NAME}`,
    emailBody: `Γεια σας,\n\nΕνδιαφέρομαι για κράτηση στη ${VILLA_NAME} στη Βουλιαγμένη, Αθήνα.\n\nΘα ήθελα πληροφορίες για:\n• Διαθεσιμότητα για τις επιθυμητές ημερομηνίες\n• Τιμές ανά διανυκτέρευση / εβδομάδα\n• Διαδικασία κράτησης και προκαταβολή\n\nΕπιθυμητή άφιξη:\nΕπιθυμητή αναχώρηση:\nΑριθμός ατόμων:\n\nΕυχαριστώ!\n`,
  },
} as const;

const buildWhatsApp = (msg: string) =>
  `https://wa.me/${PHONE.replace("+", "")}?text=${encodeURIComponent(msg)}`;
const buildMailto = (subject: string, body: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// Exact villa location: Κυβέλης 1, Βούλα 166 73 (Vouliagmeni / Athenian Riviera)
const MAPS_EMBED =
  "https://www.google.com/maps?q=Kyvelis+1,+Voula+166+73,+Greece&z=16&output=embed";
const MAPS_LINK = "https://maps.app.goo.gl/wFmggoqoiEBwVRY87";

function Index() {
  const [lang, setLang] = useState<Lang>("en");
  const [scrolled, setScrolled] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const c = t[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden" style={{ fontFamily: "var(--font-sans)" }}>
      {/* Nav */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-background/85 backdrop-blur-md border-b border-brand/15" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2 min-w-0">
            <span
              className={`text-base sm:text-xl tracking-[0.18em] sm:tracking-[0.2em] uppercase truncate ${scrolled ? "text-brand-deep" : "text-white"}`}
              style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
            >
              Villa Vouliagmeni
            </span>
          </a>
          <nav className={`hidden md:flex items-center gap-8 text-sm ${scrolled ? "text-foreground" : "text-white/90"}`}>
            <a href="#about" className="hover:text-brand transition">{c.nav.about}</a>
            <a href="#gallery" className="hover:text-brand transition">{c.nav.gallery}</a>
            <a href="#location" className="hover:text-brand transition">{c.nav.location}</a>
            <a href="#contact" className="hover:text-brand transition">{c.nav.contact}</a>
          </nav>
          <div className="flex items-center gap-1 text-xs shrink-0">
            <button
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              aria-label="Switch to English"
              className={`px-2 py-1 rounded transition ${lang === "en" ? "bg-brand text-white" : scrolled ? "text-foreground hover:text-brand" : "text-white/80 hover:text-white"}`}
            >EN</button>
            <span className={scrolled ? "text-foreground/40" : "text-white/40"}>/</span>
            <button
              onClick={() => setLang("el")}
              aria-pressed={lang === "el"}
              aria-label="Αλλαγή σε Ελληνικά"
              className={`px-2 py-1 rounded transition ${lang === "el" ? "bg-brand text-white" : scrolled ? "text-foreground hover:text-brand" : "text-white/80 hover:text-white"}`}
            >ΕΛ</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
        <div className="absolute inset-0 hero-zoom">
          <img src={aerial} alt="Aerial view of luxury villa in Vouliagmeni" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-white">
          <p className="text-[10px] sm:text-xs md:text-sm tracking-[0.35em] sm:tracking-[0.4em] uppercase mb-4 sm:mb-6 opacity-90 fade-up" style={{ animationDelay: "0.2s" }}>
            {c.heroEyebrow}
          </p>
          <h1
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[1.05] max-w-5xl fade-up"
            style={{ fontFamily: "var(--font-display)", fontWeight: 400, animationDelay: "0.5s" }}
          >
            {c.heroTitle}
          </h1>
          <p className="mt-5 sm:mt-6 max-w-xl text-sm sm:text-base md:text-lg text-white/85 fade-up px-4" style={{ animationDelay: "0.9s" }}>
            {c.heroSub}
          </p>
          <a
            href="#contact"
            className="mt-8 sm:mt-10 inline-flex items-center gap-2 px-7 sm:px-9 py-3.5 sm:py-4 bg-white text-brand-deep hover:bg-brand hover:text-white shadow-2xl transition-all duration-300 text-xs sm:text-sm tracking-[0.2em] uppercase fade-up rounded-full"
            style={{ animationDelay: "1.2s" }}
          >
            {c.cta}
          </a>
        </div>
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-[10px] sm:text-xs tracking-widest uppercase animate-pulse">
          ↓ Scroll
        </div>
      </section>

      {/* Showcase strip */}
      <section className="relative -mt-16 sm:-mt-20 z-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {[
            { src: poolAerial, alt: "Private pool from above" },
            { src: exteriorDusk, alt: "Villa at dusk" },
            { src: seaView, alt: "Sea view from terrace" },
            { src: champagne, alt: "Champagne by the pool" },
          ].map((it) => (
            <div
              key={it.alt}
              className="aspect-[4/5] overflow-hidden rounded-xl border border-white/40 bg-white"
              style={{ boxShadow: "var(--shadow-luxe)" }}
            >
              <img src={it.src} alt={it.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </section>

      {/* Highlights / specs strip */}
      <section className="px-4 sm:px-6 pt-16 sm:pt-20" aria-label="Villa specifications">
        <div className="max-w-5xl mx-auto rounded-2xl bg-white border border-brand/10 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-brand/10" style={{ boxShadow: "var(--shadow-luxe)" }}>
          {c.highlights.map((h) => (
            <div key={h.label} className="py-6 sm:py-8 px-4 text-center">
              <div className="text-3xl sm:text-4xl text-brand-deep" style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}>
                {h.value}
              </div>
              <div className="mt-1 text-[11px] sm:text-xs tracking-[0.25em] uppercase text-foreground/55">
                {h.label}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="about" className="py-20 sm:py-28 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-brand mb-4">{c.welcome}</p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl text-brand-deep mb-6 sm:mb-8"
            style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
          >
            {c.aboutTitle}
          </h2>
          <p className="max-w-3xl mx-auto text-base sm:text-lg text-foreground/70 leading-relaxed">{c.aboutBody}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mt-14 sm:mt-20">
            {c.features.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="group p-6 sm:p-7 rounded-2xl bg-white border border-brand/10 hover:border-brand/30 hover:-translate-y-1 transition-all duration-300 text-left"
                style={{ boxShadow: "var(--shadow-luxe)" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "var(--gradient-sky)" }}
                >
                  <Icon className="w-6 h-6 text-brand-deep" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl text-brand-deep" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
                  {title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial split */}
      <section className="px-4 sm:px-6 pb-20 sm:pb-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-4 sm:gap-6 items-stretch">
          <div className="rounded-2xl overflow-hidden bg-white" style={{ boxShadow: "var(--shadow-luxe)" }}>
            <img src={exteriorDay} alt="Villa exterior with pool in daylight" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-2xl overflow-hidden bg-white" style={{ boxShadow: "var(--shadow-luxe)" }}>
            <img src={poolsideView} alt="Poolside terrace view" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 sm:py-24 px-4 sm:px-6 bg-brand-soft/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-xs tracking-[0.4em] uppercase text-brand mb-3">{c.galleryEyebrow}</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-brand-deep" style={{ fontFamily: "var(--font-display)" }}>
              {c.galleryTitle}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { src: aerial, alt: "Aerial villa view" },
              { src: exteriorDusk, alt: "Villa exterior at dusk" },
              { src: livingPool, alt: "Living area with pool view" },
              { src: poolAerial, alt: "Pool from above" },
              { src: lounge, alt: "Elegant lounge" },
              { src: loungeBilliard, alt: "Lounge with billiard" },
              { src: bedroom, alt: "Master bedroom" },
              { src: bedroomTv, alt: "Bedroom with balcony and smart TV" },
              { src: kitchenClassic, alt: "Classic kitchen with chandelier" },
              { src: bathroom, alt: "Spa bathroom" },
              { src: billiard, alt: "Billiard room" },
              { src: kitchen, alt: "Kitchen and dining" },
              { src: seaView, alt: "Sea view from balcony" },
              { src: champagne, alt: "Champagne poolside" },
            ].map((it) => (
              <GalleryItem key={it.alt} src={it.src} alt={it.alt} onClick={() => setLightbox(it)} />
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-xs tracking-[0.4em] uppercase text-brand mb-3">{c.nav.location}</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-brand-deep mb-3" style={{ fontFamily: "var(--font-display)" }}>
              {c.locationTitle}
            </h2>
            <p className="inline-flex items-center gap-2 text-foreground/70 text-sm sm:text-base">
              <MapPin className="w-4 h-4 text-brand" /> {c.locationSub}
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-brand/20 bg-white" style={{ boxShadow: "var(--shadow-luxe)" }}>
            <iframe
              title="Villa location in Vouliagmeni"
              src={MAPS_EMBED}
              className="w-full h-[360px] sm:h-[460px] block"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-4 text-center">
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brand-deep hover:text-brand text-sm underline-offset-4 hover:underline"
            >
              <MapPin className="w-4 h-4" /> Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 sm:py-28 px-4 sm:px-6 relative overflow-hidden" style={{ background: "var(--gradient-sky)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-brand-deep mb-4" style={{ fontFamily: "var(--font-display)" }}>
            {c.contactTitle}
          </h2>
          <p className="text-foreground/70 mb-10 text-sm sm:text-base">{c.contactSub}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={buildWhatsApp(PREFILL[lang].waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-brand-deep text-white hover:bg-brand transition rounded-full text-sm tracking-wider"
            >
              <MessageCircle className="w-5 h-5" /> {c.whatsapp} · {PHONE_DISPLAY}
            </a>
            <a
              href={buildMailto(PREFILL[lang].emailSubject, PREFILL[lang].emailBody)}
              className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-white text-brand-deep hover:bg-white/90 transition rounded-full text-sm tracking-wider border border-brand/20 break-all sm:break-normal"
            >
              <Mail className="w-5 h-5 shrink-0" /> {c.email}
            </a>
          </div>
          <p className="mt-6 text-xs text-foreground/55 max-w-md mx-auto">
            {lang === "en"
              ? "Tapping a button opens a pre-filled message — just review and send."
              : "Πατώντας ένα κουμπί ανοίγει προσυμπληρωμένο μήνυμα — απλώς ελέγξτε και στείλτε."}
          </p>
          <p className="mt-4 text-sm text-foreground/60 break-all">{EMAIL}</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-deep text-white/85">
        <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-3">
          <div>
            <div className="text-lg tracking-[0.2em] uppercase text-white" style={{ fontFamily: "var(--font-display)" }}>
              Villa Vouliagmeni
            </div>
            <p className="mt-3 text-sm text-white/65 leading-relaxed">{c.footer}</p>
          </div>
          <div className="text-sm space-y-2">
            <div className="text-xs tracking-[0.3em] uppercase text-white/50 mb-3">{c.nav.contact}</div>
            <a href={`tel:${PHONE}`} className="flex items-center gap-2 hover:text-white transition">
              <MessageCircle className="w-4 h-4 opacity-70" /> {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-white transition break-all">
              <Mail className="w-4 h-4 opacity-70 shrink-0" /> {EMAIL}
            </a>
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-white transition">
              <MapPin className="w-4 h-4 opacity-70 mt-0.5 shrink-0" /> <span>{c.address}</span>
            </a>
          </div>
          <div className="text-sm">
            <div className="text-xs tracking-[0.3em] uppercase text-white/50 mb-3">{c.nav.gallery} · {c.nav.location}</div>
            <ul className="space-y-2 text-white/70">
              <li><a href="#about" className="hover:text-white transition">{c.nav.about}</a></li>
              <li><a href="#gallery" className="hover:text-white transition">{c.nav.gallery}</a></li>
              <li><a href="#location" className="hover:text-white transition">{c.nav.location}</a></li>
              <li><a href="#contact" className="hover:text-white transition">{c.nav.contact}</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 px-6 text-center text-[11px] tracking-[0.25em] uppercase text-white/45">
          © {new Date().getFullYear()} · Villa Vouliagmeni · {c.rights}
        </div>
      </footer>

      {/* Mobile sticky enquire FAB */}
      <a
        href={buildWhatsApp(PREFILL[lang].waMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={c.enquire}
        className="md:hidden fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-deep text-white shadow-2xl active:scale-95 transition"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-sm tracking-wider">{c.enquire}</span>
      </a>

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10 cursor-zoom-out animate-in fade-in"
        >
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
            aria-label="Close"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center text-xl"
          >
            ×
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

function GalleryItem({ src, alt, onClick }: { src: string; alt: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open ${alt}`}
      className="relative overflow-hidden group rounded-lg aspect-[4/3] bg-brand-soft/30 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-brand-deep/0 group-hover:bg-brand-deep/15 transition" />
    </button>
  );
}
