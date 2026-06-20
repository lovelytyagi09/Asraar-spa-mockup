import { useState, useEffect } from "react";
import {
  Menu, X, Phone, MapPin, Instagram, Facebook,
  Star, ChevronRight, Heart, Crown, Gift, Sparkles,
  Leaf, Droplets, Clock,
} from "lucide-react";

// ── Botanical SVG Components ────────────────────────────────────────────────

function BotanicalSprig({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 320" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M80 320 C80 280 80 240 80 160" strokeWidth="1.5" />
      <path d="M80 290 Q50 260 30 240" strokeWidth="1" />
      <path d="M80 260 Q110 230 130 210" strokeWidth="1" />
      <path d="M80 225 Q55 200 35 180" strokeWidth="1" />
      <path d="M80 195 Q105 170 125 150" strokeWidth="1" />
      <path d="M80 160 Q60 140 45 120" strokeWidth="1" />
      <ellipse cx="25" cy="234" rx="22" ry="11" transform="rotate(-35 25 234)" strokeWidth="0.8" />
      <ellipse cx="135" cy="204" rx="22" ry="11" transform="rotate(35 135 204)" strokeWidth="0.8" />
      <ellipse cx="28" cy="172" rx="19" ry="10" transform="rotate(-30 28 172)" strokeWidth="0.8" />
      <ellipse cx="130" cy="143" rx="19" ry="10" transform="rotate(30 130 143)" strokeWidth="0.8" />
      <ellipse cx="38" cy="112" rx="17" ry="9" transform="rotate(-25 38 112)" strokeWidth="0.8" />
    </svg>
  );
}

function FloralRing({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 140 140" fill="none" stroke="currentColor" aria-hidden="true">
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const cx = 70 + 32 * Math.cos(angle);
        const cy = 70 + 32 * Math.sin(angle);
        const rot = (i / 8) * 360;
        return (
          <ellipse key={i} cx={cx} cy={cy} rx="16" ry="9"
            transform={`rotate(${rot} ${cx} ${cy})`} strokeWidth="0.7" />
        );
      })}
      <circle cx="70" cy="70" r="10" strokeWidth="0.7" />
      <circle cx="70" cy="70" r="4" strokeWidth="0.7" />
    </svg>
  );
}

// ── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Services", id: "services" },
  { label: "Hammam", id: "hammam" },
  { label: "About", id: "about" },
  { label: "Bridal", id: "bridal" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
];

const SERVICES = [
  {
    icon: <Leaf size={20} />,
    title: "Hair",
    desc: "Colouring, cuts, styling & Olaplex treatments for every hair type.",
    items: ["Colouring & Styling", "Cuts & Blowdry", "Hair Treatments", "Olaplex from £70"],
    from: "from £25",
    featured: false,
  },
  {
    icon: <Sparkles size={20} />,
    title: "Beauty",
    desc: "Facials, makeup, nails & advanced skin treatments.",
    items: ["Facials & Skin", "Makeup & Bridal", "Manicures & Pedicures", "Microdermabrasion £50"],
    from: "from £20",
    featured: false,
  },
  {
    icon: <Droplets size={20} />,
    title: "Hammam",
    desc: "Birmingham's only ladies-only hammam ritual — steam, exfoliation & deep cleansing.",
    items: ["Royal Hammam Treatment", "Steam & Exfoliation", "Traditional Body Ritual", "Full Scrub & Mask"],
    from: "from £120",
    featured: true,
  },
  {
    icon: <Heart size={20} />,
    title: "Spa",
    desc: "Holistic treatments for total body relaxation and renewal.",
    items: ["Hot Stone Massage £60", "Gold Luxury Facial £35", "Therapeutic Massage", "Aromatherapy"],
    from: "from £35",
    featured: false,
  },
  {
    icon: <Crown size={20} />,
    title: "Bridal",
    desc: "Complete bridal beauty — hair, makeup and skin prep for your perfect day.",
    items: ["Golden Package", "Silver Package", "Hair & Makeup", "Trial Sessions"],
    from: "from £POA",
    featured: false,
  },
  {
    icon: <Gift size={20} />,
    title: "Pamper Packages",
    desc: "Curated experiences for groups, gifting and self-care days.",
    items: ["VIP Pamper Package", "Bestie Package", "Just For Two £200", "Gift Cards Available"],
    from: "from £60",
    featured: false,
  },
];

const GALLERY = [
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFZvgzUyRT6ezLdM3uD9CRjKFbnDysexCzMGA0fCkJRlqV-bMz5228ztVcKdf-_4sK21ecu-XSR2zxkapwj7X3SUrh4nq_jMVbh8VWYc_JL3eCUMSfDEfJaPpdnK-ObBaVoDLTq=s680-w680-h510-rw",
    alt: "Serene modern steam room with ambient candlelight",
    tall: true,
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEB3uUdWgjMbpCW_hyJwPGtVcTlW6OCNxXCkYuvrbyfnh2v1vNRhpRGLXdLDmX026BMgxUtS0m_7gzy5L1xcyyjhHJNBey6jbiGxTqXrr1p2zF7ZHWvmYSg3N0bWJMj-Fdf5pqz=s680-w680-h510-rw",
    alt: "Botanical dried floral arrangement in cream tones",
    tall: false,
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFzAIS9gf_8jAsHZPVZ6G0FeY1CIdA98pgozG3Qh7RflZWHFxV9nhT8Fpl6NBsQMVL7U_0qMDNEE_QdGT43tvFVyjX2l4c5AU3MAwtnf-ScG2TKhxOzwvZI3Ii653JlWZDMSxya=s680-w680-h510-rw",
    alt: "Elegant bridal beauty — hijab bridal look",
    tall: false,
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHn44rPbhh2FSDyX-oe4QGfK0yLQem6tSUor2kMTbQt0FbJMBPEI8ZM3EgQtljw8pm3S2G7XYZAPMMXJaTuaKvgBes7CGUowfePGGw2UWEmDCTQSdTtWwhkH6RYLXotq5m96pw=s680-w680-h510-rw",
    alt: "Luxury spa treatment room with white tub",
    tall: false,
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGCZIeQM8ulnmMjaSlomRAD1Al9K9VvBWU75N8mSyBqbtb0lUGkujA6s3c1ujPY8L4n_Bod8LgIUE8E3pAKGAOgR-XQJD2zKpLKogZfUYwdZqRLQSkJM3h04jqlQQtbevo7Hy0qew=s680-w680-h510-rw",
    alt: "White and pink floral beauty aesthetic",
    tall: false,
  },
];

// ── Booking Modal ───────────────────────────────────────────────────────────

function BookingModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service: "", date: "", time: "", name: "", phone: "", email: "" });

  const times = ["10:00", "10:30", "11:00", "11:30", "12:00", "13:00", "14:00", "14:30", "15:00", "16:00", "17:00"];

  const canAdvance = step === 1 ? !!form.service : step === 2 ? !!(form.date && form.time) : !!(form.name && form.phone);

  function handleSubmit() {
    alert(`Booking request received!\n\nTreatment: ${form.service}\nDate: ${form.date} at ${form.time}\n\nWe'll call ${form.phone} to confirm within 24 hours. Thank you!`);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}>
      <div className="absolute inset-0 bg-[#1E2820]/60 backdrop-blur-sm" />
      <div
        className="relative w-full sm:max-w-md bg-[#FBF7F0] rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="bg-[#2B6960] px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-[#F6EFE3]/60 text-[10px] tracking-widest uppercase mb-0.5">Asraar Salon & Spa</p>
            <h3 className="text-[#F6EFE3] text-xl" style={{ fontFamily: "'Libre Baskerville', serif" }}>
              Book Your Treatment
            </h3>
          </div>
          <button onClick={onClose} className="text-[#F6EFE3]/60 hover:text-[#F6EFE3] transition-colors p-1" aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {/* Step tabs */}
        <div className="flex border-b border-[#2B6960]/10">
          {["Treatment", "Date & Time", "Your Details"].map((s, i) => (
            <button key={s}
              onClick={() => i < step - 1 && setStep(i + 1)}
              className={`flex-1 py-3 text-center text-[11px] font-medium tracking-wide transition-colors border-b-2 ${step === i + 1
                ? "text-[#2B6960] border-[#2B6960]"
                : i < step - 1
                  ? "text-[#6B5E4E] border-transparent cursor-pointer hover:text-[#2B6960]"
                  : "text-[#6B5E4E]/50 border-transparent cursor-default"
                }`}>
              {s}
            </button>
          ))}
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-2.5">
              <p className="text-xs text-[#6B5E4E] mb-3">Choose a treatment category to continue</p>
              {SERVICES.map(s => (
                <button key={s.title}
                  onClick={() => setForm(p => ({ ...p, service: s.title }))}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex items-center justify-between min-h-[52px] ${form.service === s.title
                    ? "bg-[#2B6960] text-[#F6EFE3] border-[#2B6960]"
                    : "bg-white border-[#2B6960]/15 text-[#1E2820] hover:border-[#2B6960]/35 hover:bg-[#F6EFE3]"
                    }`}>
                  <span className="font-medium text-sm">{s.title}</span>
                  <span className={`text-xs ${form.service === s.title ? "text-[#F6EFE3]/65" : "text-[#6B5E4E]"}`}>
                    {s.from}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <label className="text-xs font-medium text-[#1E2820] uppercase tracking-wide mb-2 block">
                  Preferred Date
                </label>
                <input type="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={form.date}
                  onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-[#2B6960]/20 bg-white text-[#1E2820] focus:outline-none focus:border-[#2B6960] transition-colors text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#1E2820] uppercase tracking-wide mb-2 block">
                  Preferred Time
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {times.map(t => (
                    <button key={t}
                      onClick={() => setForm(p => ({ ...p, time: t }))}
                      className={`py-2.5 rounded-xl text-sm border transition-all min-h-[44px] ${form.time === t
                        ? "bg-[#2B6960] text-[#F6EFE3] border-[#2B6960]"
                        : "bg-white border-[#2B6960]/15 text-[#1E2820] hover:border-[#2B6960]/35"
                        }`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="space-y-4">
              {[
                { label: "Full Name", key: "name", type: "text", placeholder: "Your name" },
                { label: "Phone Number", key: "phone", type: "tel", placeholder: "07xxx xxxxxx" },
                { label: "Email (optional)", key: "email", type: "email", placeholder: "you@example.com" },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-xs font-medium text-[#1E2820] uppercase tracking-wide mb-1.5 block">{f.label}</label>
                  <input type={f.type}
                    placeholder={f.placeholder}
                    value={(form as any)[f.key]}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-[#2B6960]/20 bg-white text-[#1E2820] focus:outline-none focus:border-[#2B6960] transition-colors text-sm placeholder:text-[#6B5E4E]/40"
                  />
                </div>
              ))}
              <p className="text-[10px] text-[#6B5E4E] leading-relaxed pt-1">
                We'll confirm your booking by phone. Ladies-only environment — all treatments by female therapists.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 pt-2 flex gap-3">
          {step > 1 && (
            <button onClick={() => setStep(s => s - 1)}
              className="flex-1 py-3 rounded-xl border border-[#2B6960]/25 text-[#2B6960] font-medium text-sm hover:bg-[#2B6960]/5 transition-colors min-h-[48px]">
              Back
            </button>
          )}
          {step < 3 ? (
            <button onClick={() => setStep(s => s + 1)}
              disabled={!canAdvance}
              className="flex-1 py-3 rounded-xl bg-[#2B6960] text-[#F6EFE3] font-medium text-sm hover:bg-[#235850] disabled:opacity-40 disabled:cursor-not-allowed transition-colors min-h-[48px]">
              Continue →
            </button>
          ) : (
            <button onClick={handleSubmit}
              disabled={!canAdvance}
              className="flex-1 py-3 rounded-xl bg-[#2B6960] text-[#F6EFE3] font-medium text-sm hover:bg-[#235850] disabled:opacity-40 disabled:cursor-not-allowed transition-colors min-h-[48px]">
              Request Booking
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollTo(id: string) {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  return (
    <div className="min-h-screen bg-[#F6EFE3] text-[#1E2820] overflow-x-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── STICKY NAVBAR ────────────────────────────────────────────────── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? "backdrop-blur-md bg-[#F6EFE3]/85 border-b border-[#2B6960]/10 shadow-sm"
        : "bg-transparent"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <button onClick={() => scrollTo("top")} className="flex items-center gap-2.5 group">
              <FloralRing className="w-7 h-7 text-[#2B6960] opacity-75 group-hover:opacity-100 transition-opacity" />
              <div className="text-left">
                <p className="font-bold text-[#2B6960] leading-tight text-base lg:text-[17px]"
                  style={{ fontFamily: "'Libre Baskerville', serif" }}>Asraar</p>
                <p className="text-[9px] tracking-widest uppercase text-[#6B5E4E] -mt-0.5">Salon & Spa</p>
              </div>
            </button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map(l => (
                <button key={l.id} onClick={() => scrollTo(l.id)}
                  className="text-[13px] text-[#1E2820]/65 hover:text-[#2B6960] transition-colors tracking-wide font-medium">
                  {l.label}
                </button>
              ))}
            </nav>

            {/* CTA + hamburger */}
            <div className="flex items-center gap-3">
              <button onClick={() => setBookingOpen(true)}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200
                  backdrop-blur-sm bg-[#2B6960]/10 border border-[#2B6960]/30 text-[#2B6960]
                  hover:bg-[#2B6960] hover:text-[#F6EFE3] hover:border-[#2B6960] shadow-sm">
                Book Now
              </button>
              <button className="lg:hidden p-2 text-[#2B6960] min-h-[44px] min-w-[44px] flex items-center justify-center"
                onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="lg:hidden backdrop-blur-md bg-[#F6EFE3]/95 border-t border-[#2B6960]/10 shadow-xl">
            <nav className="px-4 py-4 space-y-1">
              {NAV_LINKS.map(l => (
                <button key={l.id} onClick={() => scrollTo(l.id)}
                  className="w-full text-left px-4 py-3.5 rounded-xl text-[#1E2820] hover:bg-[#2B6960]/8 hover:text-[#2B6960] transition-colors font-medium text-[15px] min-h-[48px]">
                  {l.label}
                </button>
              ))}
              <button onClick={() => { setMenuOpen(false); setBookingOpen(true); }}
                className="w-full mt-3 py-3.5 rounded-xl bg-[#2B6960] text-[#F6EFE3] font-medium text-center min-h-[48px]">
                Book Now
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-16">
        {/* Background */}
        <div className="absolute inset-0 bg-[#D4CEC4]">
          <img
            src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAFtsUmrl30e2wOp0sgdN49-uYHCl2ARxQvc2_OfRVGVXM3JwT-cc0kW-OcvjQddcOgOu8sQCGrkwuo-4mUuyOoTMRLZPn9F2gvfHRzrh7AI3NqVhKyoaqtmL4vzhTK248HGRmY1=s680-w680-h510-rw"
            alt="Serene spa steam room with warm candlelight ambience"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F6EFE3] via-[#F6EFE3]/75 to-[#F6EFE3]/10 lg:from-[#F6EFE3] lg:via-[#F6EFE3]/70 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F6EFE3]/80 via-transparent to-transparent" />
        </div>

        {/* Botanical decorations */}
        <BotanicalSprig className="absolute bottom-0 -left-6 h-72 text-[#2B6960]/12 hidden md:block pointer-events-none" />
        <BotanicalSprig className="absolute top-24 right-4 lg:right-12 h-56 text-[#2B6960]/8 rotate-[180deg] hidden lg:block pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div className="max-w-lg">

            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#2B6960]/10 border border-[#2B6960]/20 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2B6960] flex-shrink-0" />
              <span className="text-[11px] tracking-widest uppercase text-[#2B6960] font-semibold">Ladies Only · Hijab-Friendly · Est. 2014</span>
            </div>

            <h1 className="text-[42px] sm:text-5xl lg:text-[62px] font-normal text-[#1E2820] leading-[1.1] mb-5"
              style={{ fontFamily: "'Libre Baskerville', serif" }}>
              Your Sanctuary<br />
              <em className="text-[#2B6960] not-italic">for Self-Care</em>
            </h1>

            <p className="text-[15px] sm:text-base text-[#6B5E4E] leading-relaxed mb-9 max-w-sm">
              Birmingham's only ladies-only hammam spa — tranquil, bespoke beauty & wellness in a fully hijab-friendly environment, since 2014.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-12">
              <button onClick={() => setBookingOpen(true)}
                className="min-h-[48px] px-7 py-3 rounded-full font-semibold text-sm tracking-wide transition-all duration-200
                  backdrop-blur-sm bg-[#2B6960]/12 border border-[#2B6960]/40 text-[#2B6960]
                  hover:bg-[#2B6960] hover:text-[#F6EFE3] hover:border-[#2B6960] shadow-sm hover:shadow-lg">
                Book Now
              </button>
              <button onClick={() => scrollTo("services")}
                className="min-h-[48px] px-7 py-3 rounded-full font-medium text-sm border border-[#1E2820]/18 text-[#1E2820]
                  hover:border-[#1E2820]/35 transition-all flex items-center gap-2">
                Explore Services <ChevronRight size={14} />
              </button>
            </div>

            {/* Trust row */}
            <div className="flex flex-wrap gap-6 pt-7 border-t border-[#1E2820]/10">
              {[
                { stat: "10+", label: "Years in Birmingham" },
                { stat: "5★", label: "Google Rated" },
                { stat: "Unique", label: "Hammam in the City" },
              ].map(t => (
                <div key={t.stat}>
                  <p className="text-[22px] font-semibold text-[#2B6960] leading-none mb-1"
                    style={{ fontFamily: "'Libre Baskerville', serif" }}>{t.stat}</p>
                  <p className="text-[11px] text-[#6B5E4E] tracking-wide">{t.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ────────────────────────────────────────────────── */}
      <section id="services" className="py-20 lg:py-28 bg-[#F6EFE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section heading */}
          <div className="text-center mb-14">
            <FloralRing className="w-10 h-10 text-[#2B6960]/25 mx-auto mb-4" />
            <p className="text-[11px] tracking-widest uppercase text-[#2B6960] font-semibold mb-3">What We Offer</p>
            <h2 className="text-3xl sm:text-[40px] font-normal text-[#1E2820] leading-snug"
              style={{ fontFamily: "'Libre Baskerville', serif" }}>
              Treatments & Services
            </h2>
            <p className="mt-3 text-[#6B5E4E] max-w-sm mx-auto text-sm leading-relaxed">
              From signature hammam rituals to expert hair and bridal beauty — everything under one roof, for ladies only.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {SERVICES.map(s => (
              <div key={s.title}
                className={`group relative rounded-2xl p-6 border transition-all duration-300
                  ${s.featured
                    ? "bg-[#2B6960] border-[#2B6960] shadow-xl"
                    : "bg-[#FBF7F0] border-[#2B6960]/10 hover:border-[#2B6960]/28 hover:shadow-lg hover:bg-white"
                  }`}>

                {s.featured && (
                  <span className="absolute top-4 right-4 text-[9px] tracking-widest uppercase bg-[#F6EFE3]/18 text-[#F6EFE3] px-3 py-1 rounded-full border border-[#F6EFE3]/20">
                    Signature
                  </span>
                )}

                {/* Icon */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors ${s.featured
                  ? "bg-[#F6EFE3]/15 text-[#F6EFE3]"
                  : "bg-[#2B6960]/8 text-[#2B6960] group-hover:bg-[#2B6960]/14"
                  }`}>
                  {s.icon}
                </div>

                <h3 className={`text-lg font-normal mb-1.5 ${s.featured ? "text-[#F6EFE3]" : "text-[#1E2820]"}`}
                  style={{ fontFamily: "'Libre Baskerville', serif" }}>
                  {s.title}
                </h3>
                <p className={`text-xs leading-relaxed mb-4 ${s.featured ? "text-[#F6EFE3]/65" : "text-[#6B5E4E]"}`}>
                  {s.desc}
                </p>

                <ul className="space-y-1.5 mb-5">
                  {s.items.map(item => (
                    <li key={item} className={`text-[12px] flex items-center gap-2.5 ${s.featured ? "text-[#F6EFE3]/75" : "text-[#6B5E4E]"}`}>
                      <span className={`w-1 h-1 rounded-full flex-shrink-0 ${s.featured ? "bg-[#F6EFE3]/45" : "bg-[#2B6960]/45"}`} />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between mt-auto pt-2 border-t border-current/5">
                  <span className={`text-sm font-semibold ${s.featured ? "text-[#F6EFE3]" : "text-[#2B6960]"}`}>
                    {s.from}
                  </span>
                  <button onClick={() => setBookingOpen(true)}
                    className={`text-[12px] px-4 py-2 rounded-full border transition-all min-h-[36px] ${s.featured
                      ? "border-[#F6EFE3]/28 text-[#F6EFE3] hover:bg-[#F6EFE3]/12"
                      : "border-[#2B6960]/22 text-[#2B6960] hover:bg-[#2B6960]/10"
                      }`}>
                    Book →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HAMMAM SPOTLIGHT ─────────────────────────────────────────────── */}
      <section id="hammam" className="relative overflow-hidden">
        <div className="relative h-[480px] sm:h-[580px] lg:h-[680px] bg-[#1A3F3C]">
          <img
            src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAFZvgzUyRT6ezLdM3uD9CRjKFbnDysexCzMGA0fCkJRlqV-bMz5228ztVcKdf-_4sK21ecu-XSR2zxkapwj7X3SUrh4nq_jMVbh8VWYc_JL3eCUMSfDEfJaPpdnK-ObBaVoDLTq=s680-w680-h510-rw"
            alt="Ornate hammam interior with central fountain and Moorish arches"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A3F3C]/90 via-[#1A3F3C]/60 to-[#1A3F3C]/20" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-xl">
                <p className="text-[11px] tracking-widest uppercase text-[#B5936A] font-semibold mb-4">
                  Birmingham's Best Kept Secret
                </p>
                <h2 className="text-[34px] sm:text-[44px] lg:text-5xl font-normal text-white mb-5 leading-[1.15]"
                  style={{ fontFamily: "'Libre Baskerville', serif" }}>
                  The Royal<br />
                  <em className="text-[#B5936A] not-italic">Hammam Experience</em>
                </h2>
                <p className="text-white/70 text-sm sm:text-[15px] leading-relaxed mb-6 max-w-md">
                  Unique to Birmingham — our ladies-only Royal Hammam Treatment is a full traditional ritual:
                  steam cleansing, exfoliation, and deep body purification in a serene, hijab-friendly private space.
                </p>
                <div className="flex flex-wrap items-center gap-3 mb-7">
                  <span className="inline-flex px-5 py-2.5 rounded-full bg-[#B5936A] text-white text-[13px] font-semibold">
                    Royal Hammam — from £120
                  </span>
                  <span className="text-white/45 text-[11px] tracking-wide hidden sm:inline">
                    Private · Steam · Exfoliation · Bliss
                  </span>
                </div>
                <button onClick={() => setBookingOpen(true)}
                  className="min-h-[48px] inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm
                    backdrop-blur-sm bg-white/10 border border-white/28 text-white hover:bg-white/20 transition-all duration-200">
                  Book Your Hammam →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="about" className="py-20 lg:py-28 bg-[#EDE8DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Text column */}
            <div>
              <p className="text-[11px] tracking-widest uppercase text-[#2B6960] font-semibold mb-4">Our Story</p>
              <h2 className="text-3xl sm:text-[40px] font-normal text-[#1E2820] mb-6 leading-snug"
                style={{ fontFamily: "'Libre Baskerville', serif" }}>
                A Decade of Beauty<br />& Belonging
              </h2>
              <p className="text-[#6B5E4E] leading-relaxed mb-4 text-[14px] sm:text-[15px]">
                Established in 2014 and based in the heart of Birmingham, Asraar is a successful ladies-only establishment offering hair, beauty and spa treatments all under one roof.
              </p>
              <p className="text-[#6B5E4E] leading-relaxed mb-8 text-[14px] sm:text-[15px]">
                Well-known for our ladies-only luxurious hammam — unique to Birmingham — we offer a fully hijab-friendly environment, delivering tranquil and bespoke services since day one.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { label: "Ladies Only", sub: "Private & respectful for every guest" },
                  { label: "Hijab-Friendly", sub: "Comfortable for all our clients" },
                  { label: "Est. 2014", sub: "A decade of excellence in Birmingham" },
                  { label: "All Under One Roof", sub: "Hair, beauty & spa together" },
                ].map(p => (
                  <div key={p.label} className="bg-[#F6EFE3] rounded-xl p-4 border border-[#2B6960]/10">
                    <p className="font-medium text-[#2B6960] text-sm mb-0.5"
                      style={{ fontFamily: "'Libre Baskerville', serif" }}>{p.label}</p>
                    <p className="text-[11px] text-[#6B5E4E] leading-relaxed">{p.sub}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={13} className="text-[#B5936A] fill-[#B5936A]" />)}
                </div>
                <span className="text-[12px] text-[#6B5E4E]">Loved by Birmingham ladies since 2014</span>
              </div>
            </div>

            {/* Circular image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-[10px] border-[#F6EFE3] shadow-2xl bg-[#D4CEC4]">
                  <img
                    src="https://images.unsplash.com/photo-1623672655496-1537b4d84eb4?w=600&h=600&fit=crop&auto=format"
                    alt="Lush botanical greenery representing Asraar's natural beauty ethos"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Badge */}
                <div className="absolute -bottom-2 -right-2 sm:bottom-4 sm:right-4 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#2B6960] flex flex-col items-center justify-center shadow-xl border-4 border-[#EDE8DF]">
                  <p className="text-[#F6EFE3] text-2xl font-bold leading-none"
                    style={{ fontFamily: "'Libre Baskerville', serif" }}>10+</p>
                  <p className="text-[#F6EFE3]/75 text-[9px] tracking-wide text-center uppercase leading-tight mt-1">
                    Years of<br />Excellence
                  </p>
                </div>
                {/* Botanical accent */}
                <BotanicalSprig className="absolute -top-10 -left-10 w-16 h-32 text-[#2B6960]/18 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BRIDAL & PAMPER ──────────────────────────────────────────────── */}
      <section id="bridal" className="py-20 lg:py-28 bg-[#F6EFE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-14">
            <FloralRing className="w-10 h-10 text-[#2B6960]/25 mx-auto mb-4" />
            <p className="text-[11px] tracking-widest uppercase text-[#2B6960] font-semibold mb-3">Packages</p>
            <h2 className="text-3xl sm:text-[40px] font-normal text-[#1E2820]"
              style={{ fontFamily: "'Libre Baskerville', serif" }}>
              Bridal & Pamper Packages
            </h2>
            <p className="mt-3 text-[#6B5E4E] max-w-xs mx-auto text-sm leading-relaxed">
              Curated experiences for your most important moments — and the everyday ones too.
            </p>
          </div>

          {/* Featured packages */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
            {[
              {
                img: "https://images.unsplash.com/photo-1771808022279-cf15a2a9eaca?w=700&h=480&fit=crop&auto=format",
                alt: "Elegant hijab bridal beauty look",
                tag: "Bridal",
                tagColor: "#B5936A",
                title: "Golden Package",
                desc: "Full bridal transformation — hair, makeup, skin prep and radiant finishing touches for your perfect day.",
                price: "From £POA",
              },
              {
                img: "https://images.unsplash.com/photo-1761499102737-a01fa3fb335e?w=700&h=480&fit=crop&auto=format",
                alt: "Beautiful bride holding red roses",
                tag: "Bridal",
                tagColor: "#8B9BA8",
                title: "Silver Package",
                desc: "Essential bridal beauty — expert makeup and hair styling to make you radiant on your special day.",
                price: "From £POA",
              },
              {
                img: "https://images.unsplash.com/photo-1622902321591-ee5e1fc3f9f4?w=700&h=480&fit=crop&auto=format",
                alt: "Soft floral spa aesthetic in pink and white",
                tag: "Pamper",
                tagColor: "#2B6960",
                title: "Just For Two",
                desc: "A shared luxury experience — pamper yourselves together with treatments, steam and complete relaxation.",
                price: "£200",
              },
            ].map(pkg => (
              <div key={pkg.title}
                className="group rounded-2xl overflow-hidden bg-[#FBF7F0] border border-[#2B6960]/10 hover:shadow-xl transition-all duration-300">
                <div className="relative h-52 overflow-hidden bg-[#D4CEC4]">
                  <img src={pkg.img} alt={pkg.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="text-[10px] tracking-widest uppercase px-3 py-1 rounded-full text-white font-semibold"
                      style={{ backgroundColor: pkg.tagColor }}>
                      {pkg.tag}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-normal text-[#1E2820] mb-2"
                    style={{ fontFamily: "'Libre Baskerville', serif" }}>{pkg.title}</h3>
                  <p className="text-[12px] text-[#6B5E4E] leading-relaxed mb-4">{pkg.desc}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-[#2B6960]/8">
                    <span className="font-semibold text-[13px] text-[#2B6960]">{pkg.price}</span>
                    <button onClick={() => setBookingOpen(true)}
                      className="text-[12px] px-4 py-2 rounded-full border border-[#2B6960]/22 text-[#2B6960] hover:bg-[#2B6960]/10 min-h-[36px] transition-colors">
                      Enquire →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pamper options row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { name: "VIP Pamper", desc: "The full luxury experience — you deserve everything" },
              { name: "Sweet & Satisfying", desc: "A sweet curated selection of beauty treats" },
              { name: "Bestie Package", desc: "Bring your bestie and be pampered together" },
              { name: "Gift Cards", desc: "Give the gift of Asraar luxury — always the right choice" },
            ].map(p => (
              <div key={p.name}
                className="bg-[#2B6960]/5 border border-[#2B6960]/10 rounded-xl p-4 hover:border-[#2B6960]/22 transition-colors cursor-pointer group">
                <h4 className="font-medium text-[#1E2820] text-sm mb-1.5 group-hover:text-[#2B6960] transition-colors"
                  style={{ fontFamily: "'Libre Baskerville', serif" }}>{p.name}</h4>
                <p className="text-[11px] text-[#6B5E4E] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ──────────────────────────────────────────────────────── */}
      <section id="gallery" className="py-20 lg:py-28 bg-[#EDE8DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <p className="text-[11px] tracking-widest uppercase text-[#2B6960] font-semibold mb-3">Gallery</p>
            <h2 className="text-3xl sm:text-[40px] font-normal text-[#1E2820]"
              style={{ fontFamily: "'Libre Baskerville', serif" }}>Our World</h2>
          </div>

          {/* Asymmetric grid */}
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-3 auto-rows-[180px] lg:auto-rows-[220px]">
            {/* Large tall image */}
            <div className="col-span-1 row-span-2 lg:col-span-5 lg:row-span-2 rounded-2xl overflow-hidden bg-[#D4CEC4]">
              <img src={GALLERY[0].url} alt={GALLERY[0].alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            {/* Top right 2 */}
            <div className="col-span-1 lg:col-span-4 rounded-2xl overflow-hidden bg-[#D4CEC4]">
              <img src={GALLERY[1].url} alt={GALLERY[1].alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="col-span-2 lg:col-span-3 rounded-2xl overflow-hidden bg-[#D4CEC4]">
              <img src={GALLERY[2].url} alt={GALLERY[2].alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            {/* Bottom right 2 */}
            <div className="col-span-1 lg:col-span-4 rounded-2xl overflow-hidden bg-[#D4CEC4]">
              <img src={GALLERY[3].url} alt={GALLERY[3].alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="col-span-1 lg:col-span-3 rounded-2xl overflow-hidden bg-[#D4CEC4]">
              <img src={GALLERY[4].url} alt={GALLERY[4].alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </div>

          <div className="text-center mt-8">
            <a href="https://www.instagram.com/asraarsalonandspa" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#2B6960] hover:text-[#1E2820] transition-colors font-medium">
              <Instagram size={15} /> Follow @asraarsalonandspa on Instagram
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────── */}
      <section id="contact" className="py-20 lg:py-28 bg-[#2B6960] relative overflow-hidden">
        {/* Botanical decoration */}
        <BotanicalSprig className="absolute right-[-20px] top-0 h-[500px] text-white/5 pointer-events-none rotate-12 hidden lg:block" />
        <BotanicalSprig className="absolute left-[-30px] bottom-0 h-80 text-white/4 pointer-events-none -rotate-12 hidden md:block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

            {/* Contact info */}
            <div>
              <p className="text-[11px] tracking-widest uppercase text-[#B5936A] font-semibold mb-4">Find Us</p>
              <h2 className="text-3xl sm:text-[40px] font-normal text-[#F6EFE3] mb-9 leading-snug"
                style={{ fontFamily: "'Libre Baskerville', serif" }}>
                Visit Asraar<br />in Birmingham
              </h2>

              <div className="space-y-6">
                {[
                  {
                    icon: <MapPin size={18} className="text-[#B5936A]" />,
                    label: "Address",
                    content: "12 Muntz St, Small Heath\nBirmingham B10 9SN",
                    href: "https://maps.google.com/?q=12+Muntz+St+Small+Heath+Birmingham",
                  },
                  {
                    icon: <Phone size={18} className="text-[#B5936A]" />,
                    label: "Phone",
                    content: "0121 574 7668",
                    href: "tel:01215747668",
                  },
                  {
                    icon: <Clock size={18} className="text-[#B5936A]" />,
                    label: "Hours",
                    content: "Mon–Sat: 10:00 – 18:00\nSun: 11:00 – 17:00",
                    href: null,
                  },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#F6EFE3]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[#F6EFE3]/45 text-[10px] uppercase tracking-wider mb-1">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-[#F6EFE3] text-sm leading-relaxed hover:text-[#B5936A] transition-colors whitespace-pre-line">
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-[#F6EFE3] text-sm leading-relaxed whitespace-pre-line">{item.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="flex gap-3 mt-9">
                <a href="https://www.instagram.com/asraarsalonandspa" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                  className="w-10 h-10 rounded-full bg-[#F6EFE3]/10 flex items-center justify-center text-[#F6EFE3]/65 hover:text-[#F6EFE3] hover:bg-[#F6EFE3]/20 transition-colors min-h-[44px] min-w-[44px]">
                  <Instagram size={17} />
                </a>
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                  className="w-10 h-10 rounded-full bg-[#F6EFE3]/10 flex items-center justify-center text-[#F6EFE3]/65 hover:text-[#F6EFE3] hover:bg-[#F6EFE3]/20 transition-colors min-h-[44px] min-w-[44px]">
                  <Facebook size={17} />
                </a>
              </div>
            </div>

            {/* Booking card */}
            <div>
              <div className="backdrop-blur-sm bg-[#F6EFE3]/10 border border-[#F6EFE3]/14 rounded-2xl p-7 sm:p-8">
                <FloralRing className="w-10 h-10 text-[#B5936A] mb-5 opacity-55" />
                <h3 className="text-2xl sm:text-[26px] font-normal text-[#F6EFE3] mb-2"
                  style={{ fontFamily: "'Libre Baskerville', serif" }}>
                  Ready to Book?
                </h3>
                <p className="text-[#F6EFE3]/60 text-sm leading-relaxed mb-7">
                  Reserve your treatment online in minutes, or call us directly. Walk-ins welcome subject to availability.
                </p>
                <button onClick={() => setBookingOpen(true)}
                  className="w-full min-h-[52px] py-3.5 rounded-xl font-semibold text-sm mb-3 transition-all duration-200
                    backdrop-blur-sm bg-[#F6EFE3]/15 border border-[#F6EFE3]/28 text-[#F6EFE3]
                    hover:bg-[#F6EFE3] hover:text-[#2B6960] hover:border-[#F6EFE3]">
                  Book Online →
                </button>
                <a href="tel:01215747668"
                  className="flex items-center justify-center gap-2 w-full min-h-[52px] py-3.5 rounded-xl text-sm font-medium
                    border border-[#F6EFE3]/14 text-[#F6EFE3]/65 hover:text-[#F6EFE3] hover:border-[#F6EFE3]/28 transition-colors">
                  <Phone size={13} /> Call 0121 574 7668
                </a>

                {/* Gift card mention */}
                <div className="mt-5 pt-5 border-t border-[#F6EFE3]/10 flex items-center gap-3">
                  <Gift size={15} className="text-[#B5936A] flex-shrink-0" />
                  <p className="text-[#F6EFE3]/50 text-[12px]">
                    Gift cards available — the perfect present for every occasion.
                  </p>
                </div>

                <p className="text-center text-[#F6EFE3]/30 text-[11px] mt-5">
                  Ladies only · All female therapists · Hijab-friendly environment
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer className="bg-[#172E2B] py-7 pb-24 sm:pb-7">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <FloralRing className="w-5 h-5 text-[#B5936A] opacity-55" />
              <div>
                <span className="text-[#F6EFE3]/40 text-[12px]">
                  © 2024 Asraar Salon & Spa · 12 Muntz St, Birmingham B10 9SN
                </span>
              </div>
            </div>
            <div className="flex gap-6">
              {["Privacy Policy", "Accessibility", "Terms"].map(l => (
                <span key={l} className="text-[#F6EFE3]/28 text-[11px] hover:text-[#F6EFE3]/55 cursor-pointer transition-colors">
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ── MOBILE STICKY BOOK NOW ───────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 sm:hidden z-40 p-3 backdrop-blur-md bg-[#F6EFE3]/92 border-t border-[#2B6960]/12 shadow-lg">
        <button onClick={() => setBookingOpen(true)}
          className="w-full py-3.5 rounded-xl bg-[#2B6960] text-[#F6EFE3] font-semibold text-[15px] min-h-[48px]">
          Book Now
        </button>
      </div>

      {/* ── BOOKING MODAL ────────────────────────────────────────────────── */}
      {bookingOpen && <BookingModal onClose={() => setBookingOpen(false)} />}
    </div>
  );
}
