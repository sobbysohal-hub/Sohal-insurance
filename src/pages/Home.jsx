import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, Award, Briefcase, CarFront, Check, ChevronLeft,
  ChevronRight, ExternalLink, FileCheck, HeartPulse, House, Mail, MapPin,
  Menu, MessageCircle, Milk, Motorbike, PawPrint, Phone, ShieldCheck,
  ShieldPlus, Sparkles, Store, Truck, Umbrella, UserRound, Users, X
} from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { services } from "../data/services";
import { partnerGroups } from "../data/partners";
import { faqs } from "../data/faq";
import { clients } from "../data/clients";
import { testimonials } from "../data/testimonials";
import useScrollReveal from "../hooks/useScrollReveal";
import PrivacyNotice from "../components/PrivacyNotice";

const navItems = [
  ["Home", "home"], ["About", "about"],
  ["Providers", "providers"], ["Why Choose Us", "why-us"],
  ["Gallery", "gallery"], ["Contact", "contact"],
];
const currentYear = new Date().getFullYear();

function WhatsAppLink({ message, className = "", children, title }) {
  const url = `https://wa.me/${siteConfig.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
  return <a className={className} href={url} target="_blank" rel="noopener noreferrer" title={title}>{children}</a>;
}

function CountUp({ value, duration = 1800 }) {
  const text = String(value);
  const match = /^(\d+)(.*)$/.exec(text);
  if (!match) return text;
  return <AnimatedNumber value={text} target={Number(match[1])} suffix={match[2]} duration={duration} />;
}

function AnimatedNumber({ value, target, suffix, duration }) {
  const [count, setCount] = useState(() => (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? target : 0
  ));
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

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 24);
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
          <span className="topbar-location-desktop"><MapPin size={15} /> Hajipur, Talwara, mukerian, Dasuya &amp; Pan India</span>
          <span className="topbar-location-mobile"><MapPin size={15} /> Hajipur, Punjab</span>
          <a href={`tel:${siteConfig.phoneLink}`}><Phone size={15} /> {siteConfig.phone}</a>
        </div>
      </div>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container nav-inner">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Sohal Insurance home">
            <img className="brand-logo" src="/images/Sohal-Insurance-Hero-Logo.webp" alt="" aria-hidden="true" />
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
              <a className="btn btn-navy small" href="#contact" onClick={closeMenu}>Get Assistance</a>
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
          <h1><span className="hero-heading-line">Protect What Matters</span><span className="hero-heading-line hero-heading-highlight">Most. Secure Your Future.</span></h1>
          <p className="hero-description">Your trusted insurance consultant for vehicle, health, life, and business insurance. Get professional guidance and assistance for your insurance needs.</p>
          <div className="experience-badge"><Award size={22} /><div><strong><CountUp value="15+ Years" duration={2200} /></strong><span>of Trusted Insurance Advisor</span></div></div>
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
                alt="Sohal Insurance - The Insurance Hub badge"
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
    [siteConfig.experience.vehicleInsurance, "Vehicle Insurance Experience", Award],
    ["Multiple Categories", "Insurance Assistance", ShieldCheck],
    ["Local Expertise", "Mukerian, Hajipur, Talwara, Dasuya & nearby areas", MapPin],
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
          <img loading="lazy" src="/images/Insurance-Guidance.png" alt="Hands completing insurance paperwork" />
          <div className="image-caption"><ShieldCheck /><span><strong>Guidance with clarity</strong><small>Customer-focused support</small></span></div>
        </div>
        <div className="section-copy reveal about-copy-reveal">
          <div className="eyebrow navy about-eyebrow">About Sohal Insurance</div>
          <h2 className="about-title">Insurance Guidance You Can Trust</h2>
          <p className="about-description">At Sohal Insurance, an IRDAI-licensed insurance consultancy, we help individuals, families, and businesses explore insurance solutions for their protection needs. From vehicle insurance to health and life insurance, our focus is on providing clear guidance and assistance throughout the process.</p>
          <div className="feature-list about-feature-list">
            <div className="about-credentials">
              <div><span><Check size={15} /></span>IRDAI-licensed insurance consultant</div>
              <div><span><Check size={15} /></span>AMFI-registered mutual fund distributor</div>
            </div>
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

function OwnerProfile() {
  return (
    <section className="section owner-section">
      <div className="container">
        <div className="section-heading light reveal reveal-from-scale">
          <div className="eyebrow">Insurance Consultant</div>
          <h2>Meet Your Insurance Consultant</h2>
        </div>
        <div className="owner-grid reveal reveal-from-left">
          <div className="owner-photo">
            {siteConfig.ownerName ? <img src={siteConfig.ownerPhoto} alt={siteConfig.ownerName} loading="lazy" decoding="async" /> : (
              <div className="owner-placeholder"><UserRound size={92} /><span>Profile photo</span></div>
            )}
          </div>
          <div className="owner-copy">
            <div className="eyebrow gold">Owner / Insurance Consultant</div>
            <h3 className="owner-name">{siteConfig.ownerName || "Insurance Consultant"}</h3>
            <p>{siteConfig.ownerBio || "Professional insurance guidance for vehicle, health, life, and business protection needs in Hajipur, Talwara, mukerian, Dasuya & Pan India."}</p>
            <div className="owner-exp">
              <div><strong><CountUp value="15+ Years" /></strong><span>Experience in Insurance</span></div>
            </div>
            <WhatsAppLink className="btn btn-gold" message="Hello Sohal Insurance, I would like to speak with a consultant.">Talk to the Consultant <ArrowRight size={18} /></WhatsAppLink>
          </div>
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
};

function ServicesSection() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-heading reveal">
          <div className="eyebrow">What We Help With</div>
          <h2>Our Insurance Services</h2>
          <p>Tell us what you need to protect. We explain the options in simple language and guide you through the process.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            const message = `Hello Sohal Insurance, I would like to know about ${service.title}.`;
            return (
              <article
                className="service-card reveal"
                key={service.title}
                style={{ "--d": `${(index % 3) * 120}ms` }}
              >
                <div className="service-icon"><Icon size={26} aria-hidden="true" /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <WhatsAppLink className="service-link" message={message}>
                  Ask on WhatsApp <ArrowRight className="service-link-arrow" size={16} aria-hidden="true" />
                </WhatsAppLink>
              </article>
            );
          })}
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
          <h2>Our Insurance &amp; Investment Partners</h2>
          <p>We work with insurance providers and mutual fund partners to support your financial needs.</p>
        </div>
        {partnerGroups.map((group) => (
          <div className={`partner-group reveal reveal-from-bottom${group.partners.length === 1 ? " partner-group-single" : group.partners.length === 2 ? " partner-group-two" : ""}`} key={group.title}>
            <h3>{group.title}</h3>
            <div className="partner-grid">
              {group.partners.map(({ name, logo }, index) => (
                <div className={`partner-logo${logo ? "" : " text-logo"}`} key={name} role="img" aria-label={name} tabIndex={0} style={{ "--d": `${index * 90}ms` }}>
                  {logo ? <img src={logo} alt={name} loading="lazy" decoding="async" /> : <span>{name}</span>}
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
    [Award, "Experienced Guidance", "Benefit from long-standing experience in vehicle insurance and growing expertise across life and health insurance."],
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
      if (!reducedMotion) section.classList.add("is-in-view");
      return () => section.classList.remove("is-in-view");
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

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      section.classList.toggle("is-in-view", entry.isIntersecting);
    }, { threshold: 0.12 });
    visibilityObserver.observe(section);

    return () => {
      revealObserver.disconnect();
      visibilityObserver.disconnect();
    };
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
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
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
    <section ref={sectionRef} className="rto-section">
      <div className="container rto-inner reveal reveal-from-left">
        <div className="rto-icon"><FileCheck /></div>
        <div className="rto-copy">
          <div className="eyebrow gold">Vehicle Documentation</div>
          <h2>Need Help With Vehicle Documentation?</h2>
          <p>Get assistance with vehicle-related documentation and RTO consultation. This includes general paperwork guidance, with no claim of government affiliation or guaranteed approval.</p>
        </div>
        <WhatsAppLink className="btn btn-whatsapp rto-whatsapp" message="Hello Sohal Insurance, I need assistance with vehicle documentation or RTO consultation.">WhatsApp for Assistance <MessageCircle size={18} /></WhatsAppLink>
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
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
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
    <section ref={sectionRef} className="section process-section">
      <div className="container">
        <div className="section-heading reveal reveal-from-right">
          <div className="eyebrow navy">How It Works</div>
          <h2>Simple Guidance. Clear Steps.</h2>
        </div>
        <div className="process-grid reveal">
          {steps.map(([number, title, text, Icon], index) => (
            <div className="process-step" key={number} style={{ "--d": `${index * 160}ms` }}>
              <div className="step-number">{number}</div>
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
  const lightboxRef = useRef(null);
  const closeButtonRef = useRef(null);
  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousFocus = document.activeElement;
    document.body.classList.add("modal-open");
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setActive(null);
        return;
      }
      if (event.key === "ArrowRight") {
        setActive((index) => (index + 1) % clients.length);
        return;
      }
      if (event.key === "ArrowLeft") {
        setActive((index) => (index - 1 + clients.length) % clients.length);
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
      document.body.classList.remove("modal-open");
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen]);
  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <div className="section-heading reveal reveal-from-top">
          <div className="eyebrow navy">Our Moments</div>
          <h2>Customer Moments &amp; Service Gallery</h2>
        </div>
        {clients.length ? (
          <div className="gallery-grid">
            {clients.map((item, index) => (
              <button type="button" className="gallery-card reveal reveal-from-scale" key={item.src} onClick={() => setActive(index)}>
                <img loading="lazy" src={item.src} alt={item.alt} />
              </button>
            ))}
          </div>
        ) : (
          <div className="gallery-placeholder reveal reveal-from-scale">
            <div className="placeholder-image"><Users /></div>
            <p>Customer photographs will appear here with permission.</p>
          </div>
        )}
      </div>
      {active !== null && (
        <div ref={lightboxRef} className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image" tabIndex={-1}>
          <button ref={closeButtonRef} type="button" className="modal-close" aria-label="Close" onClick={() => setActive(null)}><X /></button>
          <button type="button" className="lightbox-nav prev" aria-label="Previous image" onClick={() => setActive((active - 1 + clients.length) % clients.length)}><ChevronLeft /></button>
          <img src={clients[active].src} alt={clients[active].alt} />
          <button type="button" className="lightbox-nav next" aria-label="Next image" onClick={() => setActive((active + 1) % clients.length)}><ChevronRight /></button>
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
        {testimonials.length ? (
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article className="testimonial-card reveal reveal-from-bottom" key={item.name}>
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
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq-section">
      <div className="container faq-layout">
        <div className="faq-heading reveal reveal-from-left">
          <div className="eyebrow navy">Questions &amp; Answers</div>
          <h2>Frequently Asked Questions</h2>
          <p>Find quick answers about our insurance assistance.</p>
        </div>
        <div className="accordion reveal reveal-from-right">
          {faqs.map((item, index) => (
            <div className={`faq-item ${open === index ? "open" : ""}`} key={item.question}>
              <button type="button" aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === index ? -1 : index)}>
                <span>{item.question}</span><ChevronRight />
              </button>
              <div className="faq-answer" id={`faq-answer-${index}`}>
                <p>{item.answer}</p>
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
    window.open(`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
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
          {[...services.map((item) => item.title), "Other"].map((item) => <option key={item} value={item}>{item}</option>)}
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
      <p className="form-note">This opens WhatsApp with your message ready to send. Your details reach us only when you press Send in WhatsApp. See our <a href="#privacy">Privacy Notice</a>.</p>
    </form>
  );
}

function GoogleMap() {
  const [mapLoaded, setMapLoaded] = useState(() => !("IntersectionObserver" in window));
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setMapLoaded(true);
        observer.disconnect();
      }
    }, { rootMargin: "300px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section map-section">
      <div className="container">
        <div className="map-card reveal reveal-from-scale">
          {mapLoaded ? (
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
          ) : (
            <div className="map-placeholder" aria-hidden="true" />
          )}
          <div className="map-actions">
            <a className="btn btn-navy" href={siteConfig.googleMaps.url} target="_blank" rel="noopener noreferrer">Get Directions <ExternalLink size={17} /></a>
            <a className="btn btn-outline-dark" href={siteConfig.googleMaps.url} target="_blank" rel="noopener noreferrer">View on Google Maps <ExternalLink size={17} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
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
    <section ref={sectionRef} className="section contact-section" id="contact">
      <div className="container">
        <div className="section-heading reveal reveal-from-top">
          <div className="eyebrow navy">Get in Touch</div>
          <h2>Let's Discuss Your Insurance Needs</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-details reveal reveal-from-left">
            <div className="contact-brand">
              <img className="contact-brand-logo" src="/images/Sohal-Insurance-Hero-Logo.webp" alt="" aria-hidden="true" />
              <h3>{siteConfig.businessName}</h3>
            </div>
            <div className="contact-detail"><MapPin /><div><span>Address</span><p>{siteConfig.address}</p></div></div>
            <div className="contact-detail"><Phone /><div><span>Mobile</span><a href={`tel:${siteConfig.phoneLink}`}>{siteConfig.phone}</a></div></div>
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
          <p>Professional insurance guidance for vehicle, health, life, business, and property protection needs.</p>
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
        <div className="reveal reveal-from-bottom"><h3>Quick Links</h3><a href="#home">Home</a><a href="#about">About</a><a href="#providers">Providers</a><a href="#contact">Contact</a><a href="#privacy">Privacy Notice</a></div>
        <div className="reveal reveal-from-bottom"><h3>Insurance Services</h3><a href="#contact">Vehicle Insurance</a><a href="#contact">Health Insurance</a><a href="#contact">Life Insurance</a><a href="#contact">Mutual Fund</a><a href="#contact">Business Insurance</a><a href="#contact">RTO Consultant</a></div>
        <div className="reveal reveal-from-bottom"><h3>Contact</h3><p>{siteConfig.address}</p><a href={`tel:${siteConfig.phoneLink}`}>Mobile: {siteConfig.phone}</a><WhatsAppLink message="Hello Sohal Insurance, I would like insurance assistance.">WhatsApp: +91 {siteConfig.phone}</WhatsAppLink></div>
      </div>
      <div className="container footer-bottom"><span>© {currentYear} {siteConfig.businessName}. All rights reserved.</span></div>
    </footer>
  );
}

function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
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
    <div className={`floating-actions ${contentVisible ? "content-visible" : ""}`}>
      <WhatsAppLink className="float-button whatsapp-float" message="Hello Sohal Insurance, I would like insurance assistance." title="WhatsApp Sohal Insurance"><MessageCircle /><span>WhatsApp</span></WhatsAppLink>
      <a className="float-button call-float" href={`tel:${siteConfig.phoneLink}`} title="Call Sohal Insurance"><Phone /><span>Call Now</span></a>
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
        <OwnerProfile />
        <ServicesSection />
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
