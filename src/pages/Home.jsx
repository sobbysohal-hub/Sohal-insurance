import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight, Briefcase, CarFront, Check, ChevronLeft,
  ChevronRight, ExternalLink, FileCheck, HeartPulse, House, Mail, MapPin,
  Menu, MessageCircle, Milk, Motorbike, PawPrint, Phone, Plane, ShieldCheck,
  ShieldPlus, Sparkles, Store, Truck, Umbrella, UserRound, Users, X
} from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "../config/siteConfig";
import { services } from "../data/services";
import { partnerGroups } from "../data/partners";
import { faqs } from "../data/faq";
import { clients } from "../data/clients";
import { testimonials } from "../data/testimonials";
import useScrollReveal from "../hooks/useScrollReveal";
import PrivacyNotice from "../components/PrivacyNotice";
import BusinessFacts from "../components/BusinessFacts";

const navItems = [
  ["Home", "home"], ["About", "about"],
  ["Services", "services"], ["Providers", "providers"],
  ["Why Us", "why-us"], ["Gallery", "gallery"],
  ["FAQ", "faq"], ["Contact", "contact"], ["Visit", "location"],
];
const currentYear = new Date().getFullYear();
const consentedClients = clients.filter((item) => item.consent === true);
const consentedTestimonials = testimonials.filter((item) => item.consent === true);
const awardPhotos = [
  { base: "03_office_interior", fullWidth: 1250, alt: "Interior of the Sohal Insurance office", fit: "cover" },
  { base: "01_award_wall", fullWidth: 1575, alt: "Awards displayed on a wall", fit: "contain" },
  { base: "02_tata_aig_trophies", fullWidth: 1400, alt: "Tata AIG trophies", fit: "contain" },
  { base: "06_star_digit_awards", fullWidth: 1520, alt: "Star and Digit awards", fit: "contain" },
  { base: "07_star_health_certificate", fullWidth: 1533, alt: "Star Health certificate", fit: "contain" },
  { base: "05_tata_aig_certificate", fullWidth: 1600, alt: "Tata AIG certificate", fit: "contain" },
  { base: "04_nj_wealth_certificate", fullWidth: 1274, alt: "NJ Wealth certificate", fit: "contain" },
].map(({ base, fullWidth, ...photo }) => {
  const image = (width) => `/images/awards/${base}-${width}-v1.webp`;
  return {
    ...photo,
    src: image(480),
    srcSet: [480, 800, fullWidth].map((width) => `${image(width)} ${width}w`).join(", "),
    sizes: "(max-width: 640px) 84vw, (max-width: 1024px) 300px, 320px",
    lightboxSrc: image(fullWidth),
  };
});

function WhatsAppLink({ message, className = "", children, title, ariaLabel }) {
  const url = getWhatsAppUrl(message || "Hello Sohal Insurance, I would like to discuss an enquiry.");
  return <a className={className} href={url} target="_blank" rel="noopener noreferrer" title={title} aria-label={ariaLabel}>{children}</a>;
}

function CountUp({ value, duration = 1800 }) {
  const text = String(value);
  const match = /^(\d+)(.*)$/.exec(text);
  if (!match) return text;
  return <AnimatedNumber value={text} target={Number(match[1])} suffix={match[2]} duration={duration} />;
}

function AnimatedNumber({ value, target, suffix, duration }) {
  const [count, setCount] = useState(target);
  const numberRef = useRef(null);

  useEffect(() => {
    const element = numberRef.current;
    if (!element) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let frameId;
    let observer;
    const startCounting = () => {
      let startTime;
      const updateCount = (time) => {
        if (startTime === undefined) startTime = time;
        const progress = Math.min((time - startTime) / duration, 1);
        setCount(Math.floor(target * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frameId = requestAnimationFrame(updateCount);
      };
      frameId = requestAnimationFrame(updateCount);
    };

    if (!("IntersectionObserver" in window)) {
      startCounting();
      return () => cancelAnimationFrame(frameId);
    }

    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        startCounting();
      }
    }, { threshold: 0.5 });
    observer.observe(element);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [target, duration]);

  return <span ref={numberRef} aria-label={value}><span aria-hidden="true">{count}{suffix}</span></span>;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const progressRef = useRef(null);
  const scrolledRef = useRef(false);

  useEffect(() => {
    const updateScrollState = () => {
      const nextScrolled = window.scrollY > 24;
      if (scrolledRef.current !== nextScrolled) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
      if (progressRef.current) {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    updateScrollState();
    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      }, { rootMargin: "-35% 0px -55%" });
      navItems.forEach(([, id]) => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      });
    }
    const onKeyDown = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      window.removeEventListener("keydown", onKeyDown);
      if (observer) observer.disconnect();
    };
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="topbar">
        <div className="container topbar-inner">
          <span><ShieldCheck size={15} /> {siteConfig.businessName}</span>
          <span className="topbar-message">JAI MATA DI</span>
          <a href={`tel:${siteConfig.phoneLink}`}><Phone size={15} /> +91 {siteConfig.phone}</a>
        </div>
      </div>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container nav-inner">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Sohal Insurance home">
            <img className="brand-logo" src="/images/Sohal-Insurance-Hero-Logo.webp" alt="Sohal Insurance logo" aria-hidden="true" width={800} height={800} />
            <span>SOHAL <strong>INSURANCE</strong></span>
          </a>
          <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
          <nav id="primary-navigation" className={`nav-links ${open ? "open" : ""}`} aria-label="Main navigation">
            {navItems.map(([label, id]) => (
              <a key={id} className={active === id ? "active" : ""} href={`#${id}`} onClick={closeMenu}>{label}</a>
            ))}
            <div className="nav-actions">
              <WhatsAppLink className="btn btn-whatsapp small" message="Hello Sohal Insurance, I would like insurance assistance."><MessageCircle size={16} /> WhatsApp Us</WhatsAppLink>
              <a className="btn btn-navy small" href="#contact" onClick={closeMenu}>Contact Us</a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow hero-glow-one" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15} /> Insurance guidance for every need</div>
          <h1><span className="hero-heading-line">Insurance Consultant in Hajipur</span><span className="hero-heading-line hero-heading-highlight">Clear Local Guidance.</span></h1>
          <p className="hero-description">Sohal Insurance is an insurance consultancy in Hajipur, Punjab, for vehicle, health, life, property and business enquiries. Insurers determine available products, eligibility and policy terms.</p>
          <div className="experience-badge"><CarFront size={22} /><div><strong>Over 15 Years of Experience in the Insurance Industry.</strong></div></div>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#providers">Explore Our Partners <ArrowRight size={18} /></a>
            <WhatsAppLink className="btn btn-glass-whatsapp" message="Hello Sohal Insurance, I would like to discuss my insurance needs."><MessageCircle size={18} /> WhatsApp Us</WhatsAppLink>
            <a className="call-link" href={`tel:${siteConfig.phoneLink}`}><Phone size={17} /> Call Now</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-logo-reveal">
            <div className="hero-logo-sway">
              <img
                className="hero-brand-logo"
                src="/images/Sohal-Insurance-Hero-Logo.webp"
                alt="Sohal Insurance, an insurance consultancy in Hajipur, Punjab"
                loading="eager"
                fetchPriority="high"
                width={800}
                height={800}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStats() {
  const stats = [
    [siteConfig.experience.vehicleInsurance, "Vehicle Insurance Experience", CarFront],
    ["Multiple Categories", "Insurance Assistance", ShieldCheck],
    ["Local Service Area", "Mukerian, Hajipur, Talwara, Dasuya & nearby areas", MapPin],
  ];
  return (
    <section className="stats-strip">
      <div className="container stats-grid">
        {stats.map(([value, label, Icon]) => (
          <div className="stat-item reveal" key={label}>
            <span className="stat-icon"><Icon /></span>
            <div><strong><CountUp value={value} /></strong><span>{label}</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container split-grid">
        <div className="about-image reveal about-image-reveal">
          <img loading="lazy" src="/images/Insurance-Guidance.webp" alt="Hands completing insurance paperwork" width={1000} height={668} />
          <div className="image-caption"><ShieldCheck /><span><strong>Guidance with clarity</strong><small>Customer-focused support</small></span></div>
        </div>
        <div className="section-copy reveal about-copy-reveal">
          <div className="eyebrow navy about-eyebrow">About Sohal Insurance</div>
          <h2 className="about-title">Guidance for Insurance Enquiries</h2>
          <p className="about-description">Sohal Insurance provides consultancy and facilitation for individuals, families and businesses exploring insurance enquiries. We can help organise questions and identify policy information to review; insurers decide product availability, eligibility and terms.</p>
          <div className="feature-list about-feature-list">
            {["Personalised guidance", "Multiple insurance categories", "Clear communication", "Vehicle documentation assistance", "Customer-focused support"].map((item) => (
              <div key={item}><span><Check size={15} /></span>{item}</div>
            ))}
          </div>
          <a className="btn btn-navy about-action" href="#contact">Talk to Our Consultant <ArrowRight size={18} /></a>
        </div>
      </div>
    </section>
  );
}

const serviceIcons = {
  car: CarFront,
  bike: Motorbike,
  truck: Truck,
  heartPulse: HeartPulse,
  umbrella: Umbrella,
  briefcase: Briefcase,
  shieldPlus: ShieldPlus,
  home: House,
  store: Store,
  pawPrint: PawPrint,
  milk: Milk,
  fileCheck: FileCheck,
  plane: Plane,
};

function ServicesSection() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-heading reveal">
          <div className="eyebrow">What We Help With</div>
          <h2>Insurance and Enquiry Categories</h2>
          <p>Explore insurance enquiry categories and general consultation topics. Availability and any required authorisation must be confirmed before proceeding.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            const message = service.path === "/travel-insurance"
              ? "Hello Sohal Insurance, I would like to know more about Travel Insurance. Please guide me regarding available plans, coverage, premium and required documents."
              : `Hello Sohal Insurance, I would like to know about ${service.title}.`;
            return (
              <article
                className="service-card reveal"
                key={service.title}
                style={{ "--d": `${(index % 3) * 120}ms` }}
              >
                <div className="service-icon"><Icon size={26} aria-hidden="true" /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a className="service-link service-page-link" href={service.path}>
                  Read service guidance <ArrowRight className="service-link-arrow" size={16} aria-hidden="true" />
                </a>
                <WhatsAppLink className="service-link" message={message}>
                  Ask on WhatsApp <ArrowRight className="service-link-arrow" size={16} aria-hidden="true" />
                </WhatsAppLink>
              </article>
            );
          })}
        </div>
        <p className="services-directory-link reveal reveal-from-bottom"><a href="/services">Browse all insurance and consultation pages <ArrowRight size={16} aria-hidden="true" /></a></p>
      </div>
    </section>
  );
}

function AreasWeServe() {
  return (
    <section className="section areas-strip" aria-labelledby="areas-we-serve-heading">
      <div className="container">
        <div>
          <div className="eyebrow navy">Where to reach us</div>
          <h2 id="areas-we-serve-heading">Areas we serve</h2>
          <p>Enquiries from Hajipur, Mukerian, Talwara and Dasuya can usually start by phone or WhatsApp, or with a visit to our Hajipur office.</p>
        </div>
        <div className="areas-strip-links">
          <a className="btn btn-navy" href="/areas-we-serve">Local area information</a>
          <a className="btn btn-outline-dark" href="/pan-india-insurance-support">Pan India insurance support</a>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="section partners-section" id="providers">
      <div className="container">
        <div className="section-heading reveal reveal-from-bottom">
          <div className="eyebrow navy">Insurance &amp; Investments</div>
          <h2>Provider Brands</h2>
          <p>Sohal Insurance helps with enquiries for these insurers. Confirm current products and any required authorisation before proceeding.</p>
        </div>
        {partnerGroups.map((group, groupIndex) => (
          <div
            className={`partner-group reveal reveal-from-bottom${group.partners.length === 1 ? " partner-group-single" : group.partners.length === 2 ? " partner-group-two" : ""}`}
            key={group.title}
            style={{ "--group-d": `${groupIndex * 120}ms` }}
          >
            <h3>{group.title}</h3>
            <div className="partner-grid">
              {group.partners.map(({ name, logo, width, height }, index) => (
                <div className={`partner-logo${logo ? "" : " text-logo"}`} key={name} role="img" aria-label={name} tabIndex={0} style={{ "--d": `${index * 90}ms` }}>
                  {logo ? <img src={logo} alt={name} loading="lazy" decoding="async" width={width} height={height} /> : <span>{name}</span>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardRefs = useRef([]);
  const items = [
    [CarFront, "Vehicle Insurance Experience", `${siteConfig.experience.vehicleInsurance} of vehicle insurance experience, with enquiries across the categories listed on this site.`],
    [ShieldCheck, "Multiple Insurance Categories", "Explore assistance across vehicle, personal, property, health, life, and business insurance needs."],
    [UserRound, "Personalised Assistance", "Discuss your requirement and receive guidance suited to your circumstances."],
    [MessageCircle, "Clear Communication", "Understand policy details and the enquiry process in straightforward language."],
    [FileCheck, "Vehicle Documentation Support", "Get general assistance with vehicle documentation and RTO-related processes."],
    [MapPin, "Local Customer Assistance", "Accessible local guidance for customers in Mukerian, Hajipur, Talwara, Dasuya, and surrounding areas."],
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const revealTargets = [headingRef.current, ...cardRefs.current].filter(Boolean);
    if (!section) return undefined;

    const revealAll = () => revealTargets.forEach((element) => element.classList.add("revealed"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealAll();
      return undefined;
    }

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((element) => revealObserver.observe(element));
    return () => revealObserver.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section why-us-section" id="why-us">
      <div className="container">
        <div ref={headingRef} className="why-heading">
          <div className="eyebrow navy">Our Approach</div>
          <h2>Why Choose Sohal Insurance?</h2>
        </div>
        <div className="why-grid">
          {items.map(([Icon, title, text], index) => (
            <article
              className="why-card"
              key={title}
              ref={(element) => { cardRefs.current[index] = element; }}
              style={{ "--d": `${(index % 3) * 130}ms` }}
            >
              <div className="why-icon"><Icon size={24} aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RTOSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (!("IntersectionObserver" in window)) {
      section.classList.add("is-in-view");
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => section.classList.toggle("is-in-view", entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="rto-section" ref={sectionRef}>
      <div className="container rto-inner reveal reveal-from-left">
        <div className="rto-icon"><FileCheck /></div>
        <div className="rto-copy">
          <div className="eyebrow gold">Vehicle Documentation</div>
          <h2>Need Help With Vehicle Documentation?</h2>
          <p>Get assistance with vehicle-related documentation and RTO consultation. This includes general paperwork guidance, with no claim of government affiliation or guaranteed approval.</p>
        </div>
        <WhatsAppLink className="btn btn-whatsapp rto-whatsapp" message="Hello Sohal Insurance, I need assistance with vehicle documentation or RTO consultation.">
          <span className="rto-button-label">WhatsApp for Assistance</span>
          <MessageCircle size={18} aria-hidden="true" />
        </WhatsAppLink>
      </div>
    </section>
  );
}

function Process() {
  const sectionRef = useRef(null);
  const steps = [
    [1, "Share Your Requirement", "Tell us the insurance category you need.", MessageCircle],
    [2, "Discuss Suitable Options", "Review relevant categories and information.", Users],
    [3, "Review Policy Details", "Understand cover, terms, and next steps.", ShieldCheck],
    [4, "Get Assistance", "Receive help with the process from here.", Check],
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (!("IntersectionObserver" in window)) {
      section.classList.add("is-in-view");
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => section.classList.toggle("is-in-view", entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section process-section" ref={sectionRef}>
      <div className="container">
        <div className="section-heading reveal reveal-from-right">
          <div className="eyebrow navy">How It Works</div>
          <h2>Simple Guidance. Clear Steps.</h2>
        </div>
        <div className="process-grid reveal">
          {steps.map(([number, title, text, Icon], index) => (
            <div className="process-step" key={number} style={{ "--d": `${index * 160}ms` }}>
              <div className="step-number-hover">
                <div className="step-number">{number}</div>
              </div>
              <div className="step-icon"><Icon /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [active, setActive] = useState(null);
  const [unavailablePhotos, setUnavailablePhotos] = useState([]);
  const lightboxRef = useRef(null);
  const closeButtonRef = useRef(null);
  const galleryItems = useMemo(() => [
    ...awardPhotos.filter((item) => !unavailablePhotos.includes(item.src)),
    ...consentedClients,
  ], [unavailablePhotos]);
  const activeIndex = galleryItems.findIndex((item) => item.src === active);
  const isOpen = activeIndex !== -1;

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousFocus = document.activeElement;
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setActive(null);
        return;
      }
      if (event.key === "ArrowRight") {
        setActive((current) => {
          const index = galleryItems.findIndex((item) => item.src === current);
          return galleryItems[(index + 1) % galleryItems.length].src;
        });
        return;
      }
      if (event.key === "ArrowLeft") {
        setActive((current) => {
          const index = galleryItems.findIndex((item) => item.src === current);
          return galleryItems[(index - 1 + galleryItems.length) % galleryItems.length].src;
        });
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [...(lightboxRef.current?.querySelectorAll("button:not([disabled])") || [])];
      if (!focusable.length) {
        event.preventDefault();
        lightboxRef.current?.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!lightboxRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("modal-open");
      document.body.classList.remove("modal-open");
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [galleryItems, isOpen]);

  const handlePhotoError = (src) => {
    setUnavailablePhotos((current) => current.includes(src) ? current : [...current, src]);
  };

  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <div className="section-heading reveal reveal-from-top">
          <div className="eyebrow navy">Our Moments</div>
          <h2>Customer Moments &amp; Service Gallery</h2>
        </div>
        {galleryItems.length ? (
          <div className="gallery-carousel" role="region" aria-label="Sohal Insurance gallery">
            <div className="gallery-track">
              {[false, true].map((isClone) => (
                <div className="gallery-group" key={isClone ? "clone" : "original"} aria-hidden={isClone ? "true" : undefined}>
                  {galleryItems.map((item, index) => (
                    <button
                      type="button"
                      className={`gallery-card gallery-card--${item.fit || "cover"} reveal reveal-from-scale`}
                      key={`${item.src}-${index}`}
                      tabIndex={isClone ? -1 : undefined}
                      aria-label={isClone ? undefined : `Open image: ${item.alt}`}
                      onClick={isClone ? undefined : () => setActive(item.src)}
                    >
                      <img
                        loading="lazy"
                        decoding="async"
                        src={item.src}
                        srcSet={item.srcSet}
                        sizes={item.sizes}
                        alt={isClone ? "" : item.alt}
                        width={800}
                        height={600}
                        onError={() => handlePhotoError(item.src)}
                      />
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="gallery-placeholder reveal reveal-from-scale revealed">
            <div className="placeholder-image"><Users /></div>
            <p>Customer photographs will appear here with permission.</p>
          </div>
        )}
      </div>
      {isOpen && (
        <div
          ref={lightboxRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image"
          tabIndex={-1}
          onMouseDown={(event) => event.target === event.currentTarget && setActive(null)}
        >
          <button ref={closeButtonRef} type="button" className="modal-close" aria-label="Close" onClick={() => setActive(null)}><X /></button>
          <button type="button" className="lightbox-nav prev" aria-label="Previous image" onClick={() => setActive(galleryItems[(activeIndex - 1 + galleryItems.length) % galleryItems.length].src)}><ChevronLeft /></button>
          <img key={galleryItems[activeIndex].src} src={galleryItems[activeIndex].lightboxSrc || galleryItems[activeIndex].src} alt={galleryItems[activeIndex].alt} width={800} height={600} />
          <button type="button" className="lightbox-nav next" aria-label="Next image" onClick={() => setActive(galleryItems[(activeIndex + 1) % galleryItems.length].src)}><ChevronRight /></button>
        </div>
      )}
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="section-heading reveal reveal-from-right">
          <div className="eyebrow navy">Customer Feedback</div>
          <h2>What Our Customers Say</h2>
        </div>
        {consentedTestimonials.length ? (
          <div className="testimonial-grid">
            {consentedTestimonials.map((item, index) => (
              <article className="testimonial-card reveal reveal-from-bottom" key={`${item.name}-${item.category}-${index}`}>
                <p>{item.review}</p>
                <strong>{item.name}</strong>
                <span>{item.category}</span>
              </article>
            ))}
          </div>
        ) : (
          <div className="testimonial-placeholder reveal reveal-from-bottom"><MessageCircle /><p>Customer testimonials will be added here.</p></div>
        )}
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(faqs[0]);
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <div className="faq-heading reveal reveal-from-left">
          <div className="eyebrow navy">Questions &amp; Answers</div>
          <h2>Frequently Asked Questions</h2>
          <p>Find quick answers about our insurance assistance.</p>
        </div>
        <div className="accordion reveal reveal-from-right">
          {faqs.map((item, index) => (
            <div
              className={`faq-item ${open === item ? "open" : ""}`}
              key={item.question}
            >
              <button type="button" aria-expanded={open === item} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === item ? null : item)}>
                <span>{item.question}</span><ChevronRight />
              </button>
              <div className="faq-answer" id={`faq-answer-${index}`}>
                <div className="faq-answer-inner"><p>{item.answer}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", category: "", message: "", consent: false });
  const [errors, setErrors] = useState({});
  const update = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
  };
  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const name = form.name.trim();
    const phone = form.phone.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name) nextErrors.name = "Please enter your full name.";
    if (!/^(?:\+91[- ]?)?[6-9]\d{9}$/.test(phone)) nextErrors.phone = "Enter a valid Indian mobile number.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (!form.category) nextErrors.category = "Please select an insurance category.";
    if (!message) nextErrors.message = "Please describe your requirement.";
    if (!form.consent) nextErrors.consent = "Please confirm your age and agree to the Privacy Notice.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    const now = new Date();
    const consentDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const text = `Hello Sohal Insurance,\n\nName: ${name}\nMobile: ${phone}\nEmail: ${email || "Not provided"}\nInsurance Category: ${form.category}\nMessage: ${message}\nConsent: Agreed to Privacy Notice v${siteConfig.privacy.version} on ${consentDate}`;
    window.open(getWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  };
  const fields = [
    ["name", "Full Name", "text", "Enter your name", 60],
    ["phone", "Mobile Number", "tel", "Enter 10-digit mobile number", 15],
  ];
  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-row">
        {fields.map(([name, label, type, placeholder, maxLength]) => (
          <div className="form-field" key={name}>
            <label htmlFor={name}>{label} *</label>
            <input id={name} name={name} type={type} value={form[name]} onChange={update} placeholder={placeholder} maxLength={maxLength} required aria-required="true" autoComplete={name === "name" ? "name" : "tel"} inputMode={name === "phone" ? "tel" : undefined} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} />
            {errors[name] && <span id={`${name}-error`} className="field-error" role="alert">{errors[name]}</span>}
          </div>
        ))}
      </div>
      <div className="form-field">
        <label htmlFor="email">Email Address <small>(optional)</small></label>
        <input id="email" name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" maxLength={100} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
        {errors.email && <span id="email-error" className="field-error" role="alert">{errors.email}</span>}
      </div>
      <div className="form-field">
        <label htmlFor="category">Insurance Category *</label>
        <select id="category" name="category" value={form.category} onChange={update} required aria-required="true" aria-invalid={!!errors.category} aria-describedby={errors.category ? "category-error" : undefined}>
          <option value="">Select a category</option>
          {[...services, { title: "Other" }].map((item) => (
            <option key={item.title} value={item.title}>
              {item.title}
            </option>
          ))}
        </select>
        {errors.category && <span id="category-error" className="field-error" role="alert">{errors.category}</span>}
      </div>
      <div className="form-field">
        <label htmlFor="message">Message *</label>
        <textarea id="message" name="message" value={form.message} onChange={update} placeholder="Tell us what you need..." maxLength={600} required aria-required="true" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error message-hint" : "message-hint"} />
        <p id="message-hint" className="message-hint">Please do not enter Aadhaar, PAN, bank, card or health details here.</p>
        {errors.message && <span id="message-error" className="field-error" role="alert">{errors.message}</span>}
      </div>
      <div className="consent-field">
        <label htmlFor="privacy-consent">
          <input id="privacy-consent" name="consent" type="checkbox" checked={form.consent} onChange={update} required aria-required="true" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} />
          <span>I am 18 years or older and I have read the <a href="#privacy">Privacy Notice</a>. I agree that Sohal Insurance may use my name, mobile number, email and message to respond to my enquiry.</span>
        </label>
        {errors.consent && <span id="consent-error" className="field-error" role="alert">{errors.consent}</span>}
      </div>
      <button className="btn btn-navy form-submit" type="submit">Send Enquiry on WhatsApp <MessageCircle size={18} /></button>
      <p className="form-note">This opens WhatsApp with your message ready to send. Your details reach us only when you press Send in WhatsApp. Never share an OTP, password, PIN, or bank/card details. See our <a href="#privacy">Privacy Notice</a>.</p>
    </form>
  );
}

function GoogleMap() {
  return (
    <section id="location" className="section map-section">
      <div className="container">
        <div className="map-card reveal reveal-from-scale">
          <iframe
            src={siteConfig.googleMaps.embedUrl}
            width="100%"
            height="400"
            style={{ border: 0 }}
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Sohal Insurance Google Maps Location"
            allowFullScreen
          />
          <div className="map-actions">
            <a className="btn btn-navy" href={siteConfig.googleMaps.directionsUrl} target="_blank" rel="noopener noreferrer">Get Directions <ExternalLink size={17} /></a>
            <a className="btn btn-outline-dark" href={siteConfig.googleMaps.url} target="_blank" rel="noopener noreferrer">View on Google Maps <ExternalLink size={17} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-heading reveal reveal-from-top">
          <div className="eyebrow navy">Get in Touch</div>
          <h2>Let's Discuss Your Insurance Needs</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-details reveal reveal-from-left">
            <div className="contact-brand">
              <img className="contact-brand-logo" src="/images/Sohal-Insurance-Hero-Logo.webp" alt="Sohal Insurance logo" aria-hidden="true" loading="lazy" decoding="async" width={800} height={800} />
              <h3>{siteConfig.businessName}</h3>
            </div>
            <div className="contact-detail"><MapPin /><div><span>Address</span><p>{siteConfig.address}</p></div></div>
            <div className="contact-detail"><Phone /><div><span>Mobile</span><a href={`tel:${siteConfig.phoneLink}`}>+91 {siteConfig.phone}</a></div></div>
            <div className="contact-detail"><MessageCircle /><div><span>WhatsApp</span><WhatsAppLink message="Hello Sohal Insurance, I would like insurance assistance.">+91 {siteConfig.phone}</WhatsAppLink></div></div>
            {siteConfig.email && <div className="contact-detail"><Mail /><div><span>Email</span><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div></div>}
            <div className="contact-actions">
              <a className="btn btn-navy" href={`tel:${siteConfig.phoneLink}`}><Phone size={17} /> Call Now</a>
              <WhatsAppLink className="btn btn-whatsapp" message="Hello Sohal Insurance, I would like insurance assistance."><MessageCircle size={17} /> WhatsApp</WhatsAppLink>
            </div>
          </div>
          <div className="contact-form-wrap reveal reveal-from-right"><ContactForm /></div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand reveal reveal-from-left">
          <a className="brand footer-logo" href="#home"><span>SOHAL <strong>INSURANCE</strong></span></a>
          <p>Insurance consultancy and facilitation for enquiries about vehicle, health, life, property and business categories.</p>
          <div className="footer-socials" aria-label="Social media">
            {siteConfig.socialLinks.instagram && (
              <a href={siteConfig.socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg className="instagram-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle className="instagram-dot" cx="18" cy="6" r="1" />
                </svg>
              </a>
            )}
            <span className="footer-social-disabled" role="img" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6H17V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.8V21h3.2Z" /></svg>
            </span>
          </div>
        </div>
        <div className="reveal reveal-from-bottom"><h3>Quick Links</h3><a href="#home">Home</a><a href="/about">About</a><a href="/services">All services</a><a href="/areas-we-serve">Areas we serve</a><a href="/pan-india-insurance-support">Pan India support</a><a href="#providers">Providers</a><a href="/faq">FAQ</a><a href="/blog">Guides</a><a href="/contact">Contact</a><a href="/privacy-policy">Privacy Notice</a></div>
        <div className="reveal reveal-from-bottom"><h3>Insurance Services</h3><a href="/car-insurance">Car Insurance</a><a href="/health-insurance">Health Insurance</a><a href="/life-insurance">Life Insurance</a><a href="/travel-insurance">Travel Insurance</a><a href="/pet-insurance">Pet Insurance</a><a href="/cattle-insurance">Cattle Insurance</a><a href="/rto-consultation">RTO Consultation</a></div>
        <div className="reveal reveal-from-bottom"><h3>Contact</h3><p>{siteConfig.address}</p><a href={`tel:${siteConfig.phoneLink}`}>Mobile: +91 {siteConfig.phone}</a><WhatsAppLink message="Hello Sohal Insurance, I would like insurance assistance.">WhatsApp: +91 {siteConfig.phone}</WhatsAppLink></div>
      </div>
      <div className="container footer-bottom reveal reveal-from-bottom"><span>© {currentYear} {siteConfig.businessName}. All rights reserved.</span></div>
    </footer>
  );
}

function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const showTopRef = useRef(false);
  useEffect(() => {
    const onScroll = () => {
      const nextShowTop = window.scrollY > 600;
      if (showTopRef.current !== nextShowTop) {
        showTopRef.current = nextShowTop;
        setShowTop(nextShowTop);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const targets = document.querySelectorAll(".contact-form-wrap, #privacy");
    if (!targets.length || !("IntersectionObserver" in window)) return undefined;
    const visibleTargets = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleTargets.add(entry.target);
        else visibleTargets.delete(entry.target);
      });
      setContentVisible(visibleTargets.size > 0);
    }, { threshold: 0.01 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return (
    <div className={`floating-actions${showTop ? " is-visible" : ""}${contentVisible ? " content-visible" : ""}`}>
      <WhatsAppLink className="float-button whatsapp-float" message="Hello Sohal Insurance, I would like insurance assistance." title="WhatsApp Sohal Insurance" ariaLabel="WhatsApp Sohal Insurance"><MessageCircle /><span aria-hidden="true">WhatsApp</span></WhatsAppLink>
      <a className="float-button call-float" href={`tel:${siteConfig.phoneLink}`} title="Call Sohal Insurance" aria-label="Call Sohal Insurance"><Phone /><span aria-hidden="true">Call Now</span></a>
      {showTop && <button className="float-button top-float" type="button" title="Back to top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ChevronRight /><span>Top</span></button>}
    </div>
  );
}

export default function Home() {
  useScrollReveal();
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustStats />
        <About />
        <BusinessFacts />
        <ServicesSection />
        <AreasWeServe />
        <Partners />
        <WhyChooseUs />
        <RTOSection />
        <Process />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
        <GoogleMap />
        <PrivacyNotice />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
