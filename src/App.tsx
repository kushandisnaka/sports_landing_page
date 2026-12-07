import { type CSSProperties, useEffect, useRef, useState } from "react";
import {
  Award,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Facebook,
  Footprints,
  Heart,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  MoveUpRight,
  Phone,
  Play,
  Sparkles,
  Users,
  Waves,
  X,
} from "lucide-react";
import {
  business,
  googleMapsSearchUrl,
  serviceBookingMessage,
  whatsappLink,
} from "./config/business";
import { credibility } from "./data/credibility";
import { services } from "./data/services";

type GalleryPhoto = {
  title: string;
  src: string;
  alt: string;
  fit?: "cover" | "contain";
};

type LightboxMedia =
  | { kind: "image"; src: string; alt: string; title?: string }
  | { kind: "video"; src: string; title: string };

const galleryPhotos: GalleryPhoto[] = [
  {
    title: "A sports massage session",
    src: "/media/gallery/new-massage-session.jpeg",
    alt: "Therapist giving a back massage to a client on a treatment table",
  },
  {
    title: "Pradeepika's certification",
    src: "/media/gallery/team-certificate-pradeepika.jpeg",
    alt: "Pradeepika holding her IPHM sports massage certificate",
    fit: "contain",
  },
  {
    title: "Jagath's certification",
    src: "/media/gallery/team-certificate-jagath.jpeg",
    alt: "Jagath holding his sports massage certificate",
    fit: "contain",
  },
  {
    title: "A warm welcome",
    src: "/media/centre-entrance.jpg",
    alt: "Jagath Sports Massage Center entrance and hand-painted sign",
  },
  {
    title: "A quiet place to reset",
    src: "/media/room-treatment-bed.jpg",
    alt: "Painted sports-massage mural on a brick treatment-room wall",
  },
  {
    title: "The jacuzzi room",
    src: "/media/jacuzzi-room.jpg",
    alt: "Jacuzzi pool bath at the centre",
  },
  {
    title: "Inside the centre",
    src: "/media/quiet-lounge.jpg",
    alt: "The centre's lounge area with chairs and plants",
  },
  {
    title: "A thoughtful space",
    src: "/media/indoor-treatment-room.jpg",
    alt: "A colourful detail in the massage room",
  },
  {
    title: "Welcome to Jagath",
    src: "/media/reception.jpg",
    alt: "Reception desk and welcome sign at the centre",
  },
  {
    title: "A massage session",
    src: "/media/gallery/massage-session.jpg",
    alt: "A therapist giving a massage to a client in a treatment room",
  },
  {
    title: "Outside the centre",
    src: "/media/gallery/team-at-centre.jpg",
    alt: "Two people standing outside the massage centre",
  },
];

const videoGallery = [
  {
    title: "Around the centre",
    src: "/media/centre-video-1.mp4",
    poster: "/media/centre-entrance.jpg",
  },
  {
    title: "Inside the centre",
    src: "/media/centre-video-3.mp4",
    poster: "/media/jacuzzi.jpg",
  },
];

const galleryLightboxItems: LightboxMedia[] = [
  ...galleryPhotos.map(({ title, src, alt }) => ({ kind: "image" as const, title, src, alt })),
  ...videoGallery.map(({ title, src }) => ({ kind: "video" as const, title, src })),
];
const visibleGalleryMedia = business.customerVideoPermissionConfirmed
  ? galleryLightboxItems
  : galleryLightboxItems.slice(0, galleryPhotos.length);

const socialProfiles = [
  { href: business.instagramUrl, label: "Instagram", icon: "instagram" as const },
  { href: business.facebookUrl, label: "Facebook", icon: "facebook" as const },
  { href: business.googleBusinessProfileUrl, label: "Google Business Profile", icon: "google" as const },
].filter((profile) => profile.href);

const benefits = [
  {
    icon: Footprints,
    title: "Muscle relaxation",
    text: "Choose a session focused on the areas that need a little extra attention.",
  },
  {
    icon: Heart,
    title: "Recovery time",
    text: "Make space in your routine to pause, reset and take care of yourself.",
  },
  {
    icon: Sparkles,
    title: "A moment of calm",
    text: "Step away from the day's pace in a welcoming, relaxed setting.",
  },
  {
    icon: Waves,
    title: "Move with ease",
    text: "Talk with Jagath about a massage option that feels right for you.",
  },
];

const trustBadges = [
  { icon: Users, text: "4 certified therapists" },
  { icon: Waves, text: "Sports and Swedish massage" },
  { icon: Award, text: "IPHM-accredited training" },
  { icon: Heart, text: "Trusted by a medical relief team" },
];

const faqs = [
  {
    question: "What types of massage services are available?",
    answer:
      "The menu includes full body deep tissue and medium massage, back and shoulders, arms and legs, foot massage, head, neck and face, and a jacuzzi pool bath. See the full menu above for durations and prices.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "Send a WhatsApp message with your preferred treatment and ask about available appointment times. Calling is also available if you prefer.",
  },
  {
    question: "How long does each treatment take?",
    answer:
      "Sessions range from 30 to 90 minutes. Each duration is listed beside the treatment in the massage menu.",
  },
  {
    question: "What should I wear?",
    answer:
      "Please contact the centre before your visit if you have questions about what to wear or bring for your chosen treatment.",
  },
  {
    question: "Can I select a specific massage treatment?",
    answer:
      "Yes. Choose any listed option and mention its name when you message to book.",
  },
  {
    question: "Where is the massage centre located?",
    answer:
      "The supplied business materials identify the centre with Pelena, Weligama. Contact the centre for the exact location and directions before travelling.",
  },
  {
    question: "How can I contact the business?",
    answer:
      "WhatsApp or call +94 77 193 4648. WhatsApp is the recommended way to ask about availability and arrange a booking.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "Payment methods were not specified. Please confirm accepted payment options when arranging your appointment.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand${light ? " brand-light" : ""}`} href="#home" aria-label="Jagath Sports Massage Center home">
      <img src="/media/jagath-logo.jpg" alt="" />
      <span className="brand-copy">
        <strong>JAGATH</strong>
        <small>SPORTS MASSAGE CENTER</small>
      </span>
    </a>
  );
}

function ExternalProfile({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: "instagram" | "facebook" | "google";
}) {
  const Icon = icon === "instagram" ? Instagram : icon === "facebook" ? Facebook : MapPin;
  return href ? (
    <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>
      <Icon aria-hidden="true" />
      <span>{label}</span>
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  ) : (
    <div className="social-link social-link-pending" aria-label={`${label} link not configured`}>
      <Icon aria-hidden="true" />
      <span>{label}</span>
      <small>Profile link not provided</small>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [selectedMedia, setSelectedMedia] = useState<LightboxMedia | null>(null);
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState<number | null>(null);
  const [galleryCarousel, setGalleryCarousel] = useState({
    index: 0,
    atStart: true,
    atEnd: false,
    progress: 0,
  });
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const dialogTriggerRef = useRef<HTMLElement | null>(null);
  const selectedGalleryIndexRef = useRef<number | null>(null);
  const galleryCarouselRef = useRef<HTMLDivElement>(null);
  const showVideos = business.customerVideoPermissionConfirmed;
  const showSocial = socialProfiles.length > 0;
  const navItems = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Massage menu", "#menu"],
    ["Gallery", "#gallery"],
    ["Reviews", "#reviews"],
    ["Contact", "#contact"],
  ];

  useEffect(() => {
    const updateHeader = () => setHeaderScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main > section.section-pad, .about-credibility [data-reveal-target]",
      ),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    sections.forEach((section) => {
      section.setAttribute("data-reveal", "hidden");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  function closeMedia() {
    selectedGalleryIndexRef.current = null;
    setSelectedGalleryIndex(null);
    setSelectedMedia(null);
  }

  function selectGalleryMedia(index: number) {
    const media = visibleGalleryMedia[index];
    if (!media) return;

    selectedGalleryIndexRef.current = index;
    setSelectedGalleryIndex(index);
    setSelectedMedia(media);
  }

  function navigateGallery(direction: -1 | 1) {
    if (selectedGalleryIndex === null || visibleGalleryMedia.length < 2) return;
    const nextIndex =
      (selectedGalleryIndex + direction + visibleGalleryMedia.length) % visibleGalleryMedia.length;
    selectGalleryMedia(nextIndex);
  }

  function updateGalleryCarousel() {
    const carousel = galleryCarouselRef.current;
    const firstSlide = carousel?.querySelector<HTMLElement>(".gallery-tile");
    if (!carousel || !firstSlide) return;

    const styles = window.getComputedStyle(carousel);
    const gap = Number.parseFloat(styles.columnGap) || Number.parseFloat(styles.gap) || 0;
    const step = firstSlide.getBoundingClientRect().width + gap;
    const maxScroll = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
    const maxIndex = step ? Math.round(maxScroll / step) : 0;
    const index = Math.min(maxIndex, Math.max(0, Math.round(carousel.scrollLeft / step)));
    const progress = maxScroll ? Math.round((carousel.scrollLeft / maxScroll) * 100) : 100;

    setGalleryCarousel((current) => {
      const next = {
        index,
        atStart: carousel.scrollLeft <= 1,
        atEnd: carousel.scrollLeft >= maxScroll - 1,
        progress,
      };
      return current.index === next.index &&
        current.atStart === next.atStart &&
        current.atEnd === next.atEnd &&
        current.progress === next.progress
        ? current
        : next;
    });
  }

  function moveGalleryCarousel(direction: -1 | 1) {
    const carousel = galleryCarouselRef.current;
    const firstSlide = carousel?.querySelector<HTMLElement>(".gallery-tile");
    if (!carousel || !firstSlide) return;

    const styles = window.getComputedStyle(carousel);
    const gap = Number.parseFloat(styles.columnGap) || Number.parseFloat(styles.gap) || 0;
    const step = firstSlide.getBoundingClientRect().width + gap;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    carousel.scrollBy({ left: direction * step, behavior });
  }

  const mediaDialogOpen = selectedMedia !== null;

  useEffect(() => {
    const carousel = galleryCarouselRef.current;
    if (!carousel) return;

    updateGalleryCarousel();
    const observer = new ResizeObserver(updateGalleryCarousel);
    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mediaDialogOpen) return;
    const dialog = dialogRef.current;
    const closeOnEscapeAndTrapFocus = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMedia();
        return;
      }

      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        const currentIndex = selectedGalleryIndexRef.current;
        if (currentIndex === null || visibleGalleryMedia.length < 2) return;

        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex =
          (currentIndex + direction + visibleGalleryMedia.length) % visibleGalleryMedia.length;
        selectGalleryMedia(nextIndex);
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), video[controls], a[href], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    dialog?.querySelector<HTMLButtonElement>(".dialog-close")?.focus();
    document.addEventListener("keydown", closeOnEscapeAndTrapFocus);
    document.body.classList.add("dialog-open");
    return () => {
      document.removeEventListener("keydown", closeOnEscapeAndTrapFocus);
      document.body.classList.remove("dialog-open");
      if (dialogTriggerRef.current?.isConnected) dialogTriggerRef.current.focus();
    };
  }, [mediaDialogOpen]);

  function openMedia(media: LightboxMedia, galleryIndex: number | null = null) {
    const activeElement = document.activeElement;
    dialogTriggerRef.current = activeElement instanceof HTMLElement ? activeElement : null;
    selectedGalleryIndexRef.current = galleryIndex;
    setSelectedGalleryIndex(galleryIndex);
    setSelectedMedia(media);
  }

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(business.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Could not copy the phone number.", error);
    }
  }

  return (
    <>
      <header
        className={`site-header${headerScrolled ? " site-header-scrolled" : ""}${menuOpen ? " site-header-menu-open" : ""}`}
      >
        <div className="nav-shell">
          <Brand />
          <nav className={`main-nav${menuOpen ? " main-nav-open" : ""}`} aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a className="nav-book-mobile" href={whatsappLink()} target="_blank" rel="noreferrer">
              Book a session <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
          <div className="nav-actions">
            <a className="button button-dark nav-book" href={whatsappLink()} target="_blank" rel="noreferrer">
              Book a session <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-visual">
            <img
              src="/media/back-session.jpg"
              alt="Massage table in a brick-walled treatment room with a painted mural"
              width="1280"
              height="960"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="hero-inner page-shell">
            <div className="hero-copy">
              <div className="location-kicker hero-location-kicker">
                <span className="status-dot" />
                <span>PELENA · WELIGAMA, SRI LANKA</span>
              </div>
              <h1>
                Recover better.
                <br />
                <em>Move freely. Feel your best.</em>
              </h1>
              <p>
                Experience professional sports massage and personalised recovery treatments designed
                to help you relax, recover and feel your best.
              </p>
              <div className="hero-actions">
                <a className="button button-green" href={whatsappLink()} target="_blank" rel="noreferrer">
                  <MessageCircle size={17} aria-hidden="true" /> Book Your Session
                </a>
                <a className="button button-outline" href="#services">
                  Explore Our Services <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
              <p className="hero-trust-line">
                Pelena, Weligama <span aria-hidden="true">·</span> Massage &amp; recovery
                <span aria-hidden="true">·</span> Direct WhatsApp booking
              </p>
              <a className="hero-call" href={`tel:${business.phoneLink}`}>
                <Phone size={15} aria-hidden="true" />
                Or call {business.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="hero-bottom page-shell">
            <span>Made for your moment</span>
            <a href="#about" aria-label="Scroll to about us">
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <span>01 — 06</span>
          </div>
        </section>

        <section className="intro-strip" aria-label="Centre introduction">
          <div className="page-shell intro-strip-inner">
            <span>LOCAL CARE</span>
            <span className="intro-divider" />
            <p>A welcoming massage space in Pelena, Weligama</p>
            <span className="intro-divider" />
            <span>BOOK DIRECTLY</span>
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="page-shell about-grid">
            <div className="about-image-wrap">
              <img
                src="/media/about-wellness.avif"
                alt="Therapist giving a seated head massage to a client in a warm treatment room"
                loading="lazy"
              />
              <div className="about-image-note">
                <span>01 /</span> A moment of care
              </div>
            </div>
            <div className="about-copy">
              <span className="eyebrow">A LITTLE ABOUT US</span>
              <h2>Care that starts with <em>listening.</em></h2>
              <p>
                At Jagath Sports Massage Center, every visit is a chance to slow down and focus on
                what feels right for you.{" "}
                <strong className="about-credential-emphasis">
                  The team’s certificates cover Sports Massage and Swedish Massage
                </strong>
                , awarded by the International Practitioners of Holistic Medicine (IPHM) through
                Life Wellness Academy, Colombo.
              </p>
              <p>
                If you're not sure which session to choose, get in touch before booking. We’re happy
                to help you find an option that suits your preferences.
              </p>
              <a className="text-link" href={whatsappLink()} target="_blank" rel="noreferrer">
                Talk to us about your visit <ArrowRight size={16} aria-hidden="true" />
              </a>
              <div className="about-signoff">
                <span className="signoff-rule" />
                <span>JAGATH SPORTS MASSAGE CENTER</span>
              </div>
            </div>
          </div>
          <div className="page-shell about-credibility">
            <div className="about-trust-strip" aria-label="Team credentials">
              {trustBadges.map(({ icon: Icon, text }) => (
                <div className="about-trust-badge" key={text}>
                  <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            <blockquote className="about-story" data-reveal-target="">
              <div className="about-story-content">
                <span className="eyebrow">OUR STORY</span>
                <span className="about-story-mission">{credibility.story.mission}</span>
                <p className="about-story-context">{credibility.story.context}</p>
                <p className="about-story-quote">“{credibility.story.quote}”</p>
                <footer className="about-story-attribution">
                  <strong>{credibility.story.name}</strong>
                  <span>{credibility.story.role}</span>
                  <span>{credibility.story.organisation}</span>
                </footer>
                <button
                  className="button button-green about-story-letter"
                  type="button"
                  onClick={() =>
                    openMedia({
                      kind: "image",
                      src: credibility.story.letter.src,
                      alt: credibility.story.letter.alt,
                    })
                  }
                >
                  Read the original letter <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
              <span className="about-story-mark" aria-hidden="true">“</span>
            </blockquote>
          </div>
        </section>

        <section className="benefits section-pad">
          <div className="page-shell">
            <SectionHeading
              eyebrow="TIME FOR YOURSELF"
              title="A good session can make space for…"
              description="Choose a treatment based on what you’re looking for today. We’ll help you feel comfortable from the moment you arrive."
              align="center"
            />
            <div className="benefit-grid">
              {benefits.map(({ icon: Icon, title, text }, index) => (
                <article className="benefit-card" key={title}>
                  <span className="benefit-number">0{index + 1}</span>
                  <div className="benefit-icon">
                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="page-shell">
            <div className="services-heading-row">
              <SectionHeading
                eyebrow="FIND YOUR SESSION"
                title="Treatments made for your reset."
                description="Explore the massage options available at Jagath Sports Massage Center."
              />
              <a className="text-link services-menu-link" href="#menu">
                See the full menu <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="service-grid">
              {services.map((service, index) => (
                <article className="service-card" key={`${service.name}-${service.duration}`}>
                  <div className="service-image-wrap">
                    <img src={service.image} alt={service.alt} loading="lazy" />
                    <span className="service-index">0{index + 1}</span>
                  </div>
                  <div className="service-card-content">
                    <div className="service-meta">
                      <span>
                        <Clock3 size={14} aria-hidden="true" /> {service.duration}
                      </span>
                      <strong>{service.price}</strong>
                    </div>
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <a
                      className="service-book-link"
                      href={whatsappLink(serviceBookingMessage(service.name, service.duration))}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Book ${service.name} ${service.duration} on WhatsApp`}
                    >
                      Book this service <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="menu-note">
              Prices are shown as listed in Sri Lankan rupees (Rs.). Please confirm details when booking.
            </p>
          </div>
        </section>

        <section className="menu-section section-pad" id="menu">
          <div className="page-shell menu-layout">
            <div className="menu-intro">
              <span className="eyebrow">THE MASSAGE MENU</span>
              <h2>Find the right fit for <em>today.</em></h2>
              <p>
                Choose from the treatments and prices on the centre’s menu. Every session can be
                discussed in advance when you arrange your visit.
              </p>
              <div className="menu-footnote">
                <Clock3 size={16} aria-hidden="true" />
                Durations are listed beside each treatment.
              </div>
              <a className="button button-green" href={whatsappLink()} target="_blank" rel="noreferrer">
                Ask about a treatment <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="price-list" aria-label="Massage treatments and prices">
              {services.map((service, index) => (
                <a
                  className="price-row"
                  href={whatsappLink(serviceBookingMessage(service.name, service.duration))}
                  target="_blank"
                  rel="noreferrer"
                  key={`${service.name}-${service.duration}-price`}
                >
                  <span className="price-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="price-name">{service.name}</span>
                  <span className="price-duration">{service.duration}</span>
                  <strong>{service.price}</strong>
                  <ArrowUpRight className="price-arrow" size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="experience section-pad">
          <div className="page-shell experience-grid">
            <div className="experience-image">
              <img
                src="/media/room-treatment-bed.jpg"
                alt="A massage table in the centre's distinctive brick treatment room"
                loading="lazy"
              />
              <div className="experience-image-label">
                <span>THE JAGATH EXPERIENCE</span>
                <span>WELIGAMA, SRI LANKA</span>
              </div>
            </div>
            <div className="experience-copy">
              <span className="eyebrow">A MOMENT TO RESET</span>
              <h2>Your comfort comes <em>first.</em></h2>
              <p>
                From choosing your treatment to settling into the space, the experience is yours.
                Tell us what you’re looking for, ask questions and take the time you need.
              </p>
              <ul className="experience-list">
                <li><Check size={16} aria-hidden="true" /> A choice of massage styles and durations</li>
                <li><Check size={16} aria-hidden="true" /> A relaxed, welcoming setting</li>
                <li><Check size={16} aria-hidden="true" /> Easy, direct booking on WhatsApp</li>
                <li><Check size={16} aria-hidden="true" /> Ask about your preferences in advance</li>
              </ul>
              <a className="text-link" href={whatsappLink()} target="_blank" rel="noreferrer">
                Plan your visit <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="gallery section-pad" id="gallery">
          <div className="page-shell">
            <div className="gallery-heading">
              <SectionHeading
                eyebrow="A LOOK AROUND"
                title="A glimpse of the centre."
                description="Meet the people and space behind Jagath Sports Massage Centre in Pelena, Weligama."
              />
              <span className="gallery-side-note">THE PLACE · THE DETAILS · THE FEELING</span>
            </div>
            <div
              className="gallery-carousel"
              ref={galleryCarouselRef}
              role="region"
              aria-roledescription="carousel"
              aria-label="Centre and team photographs"
              tabIndex={0}
              onScroll={updateGalleryCarousel}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                  event.preventDefault();
                  moveGalleryCarousel(event.key === "ArrowRight" ? 1 : -1);
                }
              }}
            >
              {galleryPhotos.map((photo, index) => (
                <button
                  className="gallery-tile"
                  key={photo.src}
                  type="button"
                  onClick={() =>
                    openMedia(
                      { kind: "image", src: photo.src, alt: photo.alt, title: photo.title },
                      index,
                    )
                  }
                  aria-label={`View photo: ${photo.title}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    style={photo.fit ? { objectFit: photo.fit } : undefined}
                  />
                  <span className="gallery-tile-caption">
                    <span className="gallery-tile-title">{photo.title}</span>
                    <MoveUpRight size={16} aria-hidden="true" />
                  </span>
                </button>
              ))}
              {showVideos
                ? videoGallery.map((video, index) => (
                    <button
                      className="gallery-tile gallery-video-tile"
                      key={video.src}
                      type="button"
                      onClick={() =>
                        openMedia(
                          { kind: "video", src: video.src, title: video.title },
                          galleryPhotos.length + index,
                        )
                      }
                      aria-label={`Play video: ${video.title}`}
                    >
                      <img src={video.poster} alt="" loading="lazy" />
                      <span className="play-indicator"><Play size={18} fill="currentColor" aria-hidden="true" /></span>
                      <span className="gallery-tile-caption">
                        <span className="gallery-tile-title">{video.title}</span>
                        <span className="gallery-tile-type">VIDEO</span>
                      </span>
                    </button>
                  ))
                : null}
            </div>
            <div className="gallery-carousel-controls">
              <button
                className="gallery-carousel-arrow"
                type="button"
                aria-label="Show previous gallery image"
                disabled={galleryCarousel.atStart}
                onClick={() => moveGalleryCarousel(-1)}
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <span className="gallery-carousel-count" aria-live="polite">
                {String(galleryCarousel.index + 1).padStart(2, "0")}
                <span> / {String(visibleGalleryMedia.length).padStart(2, "0")}</span>
              </span>
              <div
                className="gallery-carousel-progress"
                aria-hidden="true"
                style={{ "--gallery-progress": `${galleryCarousel.progress}%` } as CSSProperties}
              >
                <span />
              </div>
              <button
                className="gallery-carousel-arrow"
                type="button"
                aria-label="Show next gallery image"
                disabled={galleryCarousel.atEnd}
                onClick={() => moveGalleryCarousel(1)}
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <section className="reviews section-pad" id="reviews">
          <div className="page-shell reviews-inner">
            <div className="reviews-mark" aria-hidden="true">
              <MapPin size={21} />
            </div>
            <span className="eyebrow">VISIT US IN WELIGAMA</span>
            <h2>A welcoming reset, close to the coast.</h2>
            <p>
              Find Jagath Sports Massage Center in Pelena, Weligama. Contact us for the exact
              location and directions before travelling.
            </p>
            <div className="reviews-actions">
              <a
                className="button button-dark"
                href={business.googleBusinessProfileUrl || googleMapsSearchUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={16} aria-hidden="true" />
                View on Google Maps
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              {business.googleReviewUrl && (
                <a
                  className="button button-outline"
                  href={business.googleReviewUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Write a review <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>

        {showSocial && <section className="social-section section-pad" id="social">
          <div className="page-shell social-layout">
            <div className="social-copy">
              <span className="eyebrow">STAY CONNECTED</span>
              <h2>Follow our journey.</h2>
              <p>
                Find updates and centre details from Jagath Sports Massage Center.
              </p>
              <div className="social-links">
                {socialProfiles.map((profile) => <ExternalProfile key={profile.label} {...profile} />)}
              </div>
            </div>
            <div className="social-photo-grid" aria-label="Photos of the centre">
              <img src="/media/centre-entrance.jpg" alt="The centre entrance" loading="lazy" />
              <img src="/media/jacuzzi.jpg" alt="The jacuzzi pool bath" loading="lazy" />
              <img src="/media/quiet-lounge.jpg" alt="The centre lounge" loading="lazy" />
            </div>
          </div>
        </section>}

        <section className="booking section-pad">
          <div className="page-shell booking-inner">
            <div className="booking-heading">
              <span className="eyebrow">SIMPLE, DIRECT BOOKING</span>
              <h2>Your next visit is just <em>three steps away.</em></h2>
            </div>
            <div className="booking-steps">
              {[
                ["01", "Explore treatments", "Browse the options and find a session that suits you."],
                ["02", "Pick your preference", "Choose a treatment and duration from the menu."],
                ["03", "Message on WhatsApp", "Ask about availability and arrange your appointment."],
              ].map(([number, title, text]) => (
                <article className="booking-step" key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <a className="button button-light" href={whatsappLink()} target="_blank" rel="noreferrer">
              <MessageCircle size={17} aria-hidden="true" /> Book your session
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="faq section-pad" id="faq">
          <div className="page-shell faq-layout">
            <div className="faq-intro">
              <span className="eyebrow">A FEW HELPFUL DETAILS</span>
              <h2>Questions, <em>answered.</em></h2>
              <p>Still wondering about something? Send us a message before you visit.</p>
              <a className="text-link" href={whatsappLink()} target="_blank" rel="noreferrer">
                Ask us on WhatsApp <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div className={`faq-item${activeFaq === index ? " faq-item-open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={activeFaq === index}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-symbol">{activeFaq === index ? "−" : "+"}</span>
                  </button>
                  <div
                    className="faq-answer"
                    id={`faq-answer-${index}`}
                    aria-hidden={activeFaq !== index}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="page-shell contact-layout">
            <div className="contact-copy">
              <span className="eyebrow">COME SAY HELLO</span>
              <h2>Let’s find a time <em>for you.</em></h2>
              <p>
                Tell us what you’re looking for and we’ll help with treatment details and
                appointment availability.
              </p>
              <div className="contact-actions">
                <a className="button button-green" href={whatsappLink()} target="_blank" rel="noreferrer">
                  <MessageCircle size={17} aria-hidden="true" /> Message on WhatsApp
                </a>
                <a className="button button-outline" href={`tel:${business.phoneLink}`}>
                  <Phone size={16} aria-hidden="true" /> Call now
                </a>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-item">
                <span className="contact-icon"><MapPin size={19} aria-hidden="true" /></span>
                <div>
                  <span className="contact-label">FIND US</span>
                  <strong>{business.location}</strong>
                  <small>Contact us for the exact location and directions.</small>
                  <a
                    className="contact-detail-link"
                    href={business.googleMapsUrl || googleMapsSearchUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Search Google Maps <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon"><Phone size={18} aria-hidden="true" /></span>
                <div>
                  <span className="contact-label">CALL OR WHATSAPP</span>
                  <a className="contact-phone" href={`tel:${business.phoneLink}`}>{business.phoneDisplay}</a>
                  <button className="copy-phone" type="button" onClick={copyPhone}>
                    {copied ? <Check size={13} aria-hidden="true" /> : null}
                    {copied ? "Copied" : "Copy number"}
                  </button>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon"><Clock3 size={19} aria-hidden="true" /></span>
                <div>
                  <span className="contact-label">OPENING HOURS</span>
                  <strong>{business.openingHours || "Please contact us to check availability"}</strong>
                  <small>Hours have not been supplied.</small>
                </div>
              </div>
              {business.googleMapsEmbedUrl ? (
                <iframe
                  className="contact-map"
                  title="Map showing the centre location"
                  src={business.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="map-pending">
                  <MapPin size={22} aria-hidden="true" />
                  <span>An exact map pin will be added when confirmed.</span>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-main">
          <div className="footer-brand-column">
            <Brand light />
            <p>Thoughtful massage and recovery sessions in Pelena, Weligama.</p>
            <a className="footer-whatsapp" href={whatsappLink()} target="_blank" rel="noreferrer">
              <MessageCircle size={15} aria-hidden="true" /> Chat with us on WhatsApp
            </a>
          </div>
          <div className="footer-column">
            <span>EXPLORE</span>
            <a href="#about">About us</a>
            <a href="#services">Treatments</a>
            <a href="#menu">Massage menu</a>
            <a href="#gallery">Gallery</a>
          </div>
          <div className="footer-column">
            <span>VISIT & CONNECT</span>
            <a href="#contact">Contact & location</a>
            <a href="#reviews">Google reviews</a>
            {showSocial && <a href="#social">Social profiles</a>}
            <a href="#faq">FAQs</a>
          </div>
          <div className="footer-contact">
            <span>BOOK DIRECTLY</span>
            <a href={`tel:${business.phoneLink}`}>{business.phoneDisplay}</a>
            <a className="button button-light footer-book" href={whatsappLink()} target="_blank" rel="noreferrer">
              Book a session <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="page-shell footer-bottom">
          <span>© {new Date().getFullYear()} {business.name}</span>
          <span>PELENA · WELIGAMA, SRI LANKA</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Book on WhatsApp"
      >
        <MessageCircle size={22} aria-hidden="true" />
      </a>

      <div className="mobile-booking-bar" aria-label="Quick contact">
        <a className="mobile-call-link" href={`tel:${business.phoneLink}`}>
          <Phone size={18} aria-hidden="true" /> Call
        </a>
        <a className="mobile-whatsapp-link" href={whatsappLink()} target="_blank" rel="noreferrer">
          <MessageCircle size={18} aria-hidden="true" /> WhatsApp
        </a>
      </div>

      {selectedMedia && (
        <div
          className="media-dialog"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          aria-label={selectedMedia.kind === "image" ? selectedMedia.alt : selectedMedia.title}
          onClick={closeMedia}
        >
          <button
            className="dialog-close"
            type="button"
            aria-label="Close media viewer"
            onClick={closeMedia}
          >
            <X size={23} aria-hidden="true" />
          </button>
          <div className="dialog-content" onClick={(event) => event.stopPropagation()}>
            {selectedGalleryIndex !== null && visibleGalleryMedia.length > 1 && (
              <>
                <button
                  className="dialog-nav dialog-nav-prev"
                  type="button"
                  aria-label="Previous gallery item"
                  onClick={() => navigateGallery(-1)}
                >
                  <ChevronLeft size={25} aria-hidden="true" />
                </button>
                <button
                  className="dialog-nav dialog-nav-next"
                  type="button"
                  aria-label="Next gallery item"
                  onClick={() => navigateGallery(1)}
                >
                  <ChevronRight size={25} aria-hidden="true" />
                </button>
              </>
            )}
            <div className="dialog-media">
              {selectedMedia.kind === "image" ? (
                <img
                  src={selectedMedia.src}
                  alt={selectedMedia.alt}
                  decoding="async"
                />
              ) : (
                <video src={selectedMedia.src} controls autoPlay playsInline />
              )}
            </div>
            {selectedGalleryIndex !== null && (
              <div className="dialog-caption">
                <span>{selectedMedia.title}</span>
                <span>{selectedGalleryIndex + 1} / {visibleGalleryMedia.length}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default App;
