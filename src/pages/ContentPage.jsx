import { useState } from "react";
import { ArrowRight, MapPin, Menu, MessageCircle, Phone, ShieldCheck, X } from "lucide-react";
import BusinessFacts from "../components/BusinessFacts";
import PrivacyNotice from "../components/PrivacyNotice";
import { getWhatsAppUrl, siteConfig } from "../config/siteConfig";
import { faqs } from "../data/faq";
import useScrollReveal from "../hooks/useScrollReveal";
import { partnerGroups } from "../data/partners";
import { servicePages, sitePages } from "../data/pages";

const currentYear = new Date().getFullYear();
const whatsappUrl = getWhatsAppUrl("Hello Sohal Insurance, I would like to discuss an enquiry.");
const travelWhatsappUrl = getWhatsAppUrl("Hello Sohal Insurance, I would like to know more about Travel Insurance. Please guide me regarding available plans, coverage, premium and required documents.");

function SiteHeader({ activePath }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeHref = servicePages.some((service) => service.path === activePath) ? "/services" : activePath;
  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Partners", "/partners"],
    ["FAQ", "/faq"],
    ["Contact", "/contact"],
  ];
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span><ShieldCheck size={15} aria-hidden="true" /> {siteConfig.businessName}</span>
          <span className="topbar-message">JAI MATA DI</span>
          <a href={`tel:${siteConfig.phoneLink}`}><Phone size={15} aria-hidden="true" /> +91 {siteConfig.phone}</a>
        </div>
      </div>
      <header className="navbar content-navbar">
        <div className="container content-nav-inner">
          <a className="brand" href="/" aria-label="Sohal Insurance home">
            <img className="brand-logo" src="/images/Sohal-Insurance-Hero-Logo.webp" alt="" width="44" height="44" />
            <span>SOHAL <strong>INSURANCE</strong></span>
          </a>
          <button className="menu-toggle content-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="content-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav id="content-navigation" className={`content-navigation${menuOpen ? " open" : ""}`} aria-label="Main navigation">
            {links.map(([label, href]) => (
              <a key={href} href={href} aria-current={activeHref === href ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a className="btn btn-navy small" href={`tel:${siteConfig.phoneLink}`}>Call Us</a>
          </nav>
        </div>
      </header>
    </>
  );
}

function Breadcrumbs({ page }) {
  const isServicePage = servicePages.some((service) => service.path === page.path);
  return (
    <nav className="content-breadcrumbs reveal reveal-from-left" aria-label="Breadcrumb">
      <ol>
        <li><a href="/">Home</a></li>
        {isServicePage && <li><a href="/services">Services</a></li>}
        {page.path !== "/" && <li aria-current="page">{page.title}</li>}
      </ol>
    </nav>
  );
}

function ServiceDirectory() {
  return (
    <div className="content-service-grid">
      {servicePages.map((service, index) => (
        <article className="content-service-card reveal reveal-from-bottom" style={{ "--reveal-delay": `${(index % 3) * 70}ms` }} key={service.path}>
          <h2><a href={service.path}>{service.title}</a></h2>
          <p>{service.description}</p>
          <a className="content-inline-link" href={service.path}>View guidance <ArrowRight size={16} aria-hidden="true" /></a>
        </article>
      ))}
    </div>
  );
}

function LocalSupportDirectory() {
  const supportPages = sitePages.filter((item) => ["/areas-we-serve", "/pan-india-insurance-support"].includes(item.path));
  return (
    <section className="content-support-directory" aria-label="Local and Pan India support">
      {supportPages.map((item) => (
        <article className="content-service-card" key={item.path}>
          <h2><a href={item.path}>{item.title}</a></h2>
          <p>{item.intro}</p>
          <a className="content-inline-link" href={item.path}>Read support details <ArrowRight size={16} aria-hidden="true" /></a>
        </article>
      ))}
    </section>
  );
}

function FrequentlyAskedQuestions() {
  return (
    <div className="content-faq-list">
      {faqs.map(({ question, answer }, index) => (
        <details className="reveal reveal-from-bottom" style={{ "--reveal-delay": `${Math.min(index, 5) * 55}ms` }} key={question}>
          <summary>{question}</summary>
          <div>
            <p>{answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

function PartnerDirectory() {
  return (
    <div className="content-partners">
      {partnerGroups.map((group) => (
        <section className="reveal reveal-from-bottom" key={group.title} aria-labelledby={`partners-${group.title.replace(/\W+/g, "-").toLowerCase()}`}>
          <h2 id={`partners-${group.title.replace(/\W+/g, "-").toLowerCase()}`}>{group.title}</h2>
          <div className="content-partner-grid">
            {group.partners.map((partner, index) => (
                <div className="content-partner-card reveal reveal-from-scale" style={{ "--reveal-delay": `${Math.min(index, 5) * 55}ms` }} key={partner.name}>
                {partner.logo ? <img src={partner.logo} alt={partner.name} width={partner.width} height={partner.height} loading="lazy" decoding="async" /> : <span>{partner.name}</span>}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function PageBody({ page }) {
  if (page.path === "/services") return <><ServiceDirectory /><LocalSupportDirectory /></>;
  if (page.path === "/faq") {
    return (
      <>
        <section className="content-direct-answer reveal reveal-from-bottom">
          <h2>{page.directAnswerHeading}</h2>
          <p>{page.directAnswer}</p>
        </section>
        <FrequentlyAskedQuestions />
      </>
    );
  }
  if (page.path === "/partners") return <PartnerDirectory />;
  if (page.path === "/privacy-policy") return <PrivacyNotice />;
  if (page.path === "/about" || page.path === "/contact") {
    return (
      <>
        <BusinessFacts variant={page.path === "/about" ? "about" : "contact"} />
        <div className="content-article-list">
          {page.sections.map((section, index) => (
            <section className="content-article reveal reveal-from-bottom" style={{ "--reveal-delay": `${Math.min(index, 4) * 70}ms` }} key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </>
    );
  }
  if (page.path === "/blog") {
    return (
      <div className="content-article-list">
        {page.sections.map((section) => (
          <article className="content-article reveal reveal-from-bottom" id={section.slug} key={section.slug}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </article>
        ))}
      </div>
    );
  }
  return (
    <div className={`content-article-list${page.directAnswer ? " service-article-list" : ""}`}>
      {page.directAnswer && (
        <section className="content-article content-direct-answer reveal reveal-from-bottom">
          <h2>{page.answerHeading}</h2>
          <p>{page.directAnswer}</p>
        </section>
      )}
      {page.sections.map((section) => (
        <section className="content-article reveal reveal-from-bottom" key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
        </section>
      ))}
      {page.documents && (
        <section className="content-article reveal reveal-from-bottom">
          <h2>What documents may be asked for?</h2>
          <p>{page.documentsIntro}</p>
          <ul>{page.documents.map((document) => <li key={document}>{document}</li>)}</ul>
        </section>
      )}
      {page.processSteps && (
        <section className="content-article reveal reveal-from-bottom">
          <h2>A practical next-step process</h2>
          <ol>{page.processSteps.map((step) => <li key={step}>{step}</li>)}</ol>
        </section>
      )}
      {page.questions && (
        <section className="content-article content-people-also-ask reveal reveal-from-bottom">
          <h2>People also ask</h2>
          {page.questions.map(({ question, answer }) => (
            <div key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </section>
      )}
      {page.localNote && (
        <section className="content-article reveal reveal-from-bottom">
          <h2>Local help from Hajipur</h2>
          <p>{page.localNote}</p>
        </section>
      )}
      {page.authorityLink && (
        <p className="content-authority-link reveal reveal-from-bottom">
          <a href={page.authorityLink.href} target="_blank" rel="noopener noreferrer">{page.authorityLink.label}</a>
        </p>
      )}
      {page.relatedServices && (
        <aside className="content-related reveal reveal-from-scale">
          <h2>Related services</h2>
          <ul>
            {page.relatedServices.map((path) => {
              const service = servicePages.find((item) => item.path === path);
              return service ? <li key={path}><a href={path}>{service.title}</a></li> : null;
            })}
            <li><a href="/services">View all insurance services</a></li>
            <li><a href="/contact">Contact Sohal Insurance</a></li>
          </ul>
        </aside>
      )}
      {page.path === "/areas-we-serve" && (
        <>
          <section className="content-related reveal reveal-from-scale">
            <h2>Service enquiries</h2>
            <ul>
              {["/vehicle-insurance", "/health-insurance", "/life-insurance", "/home-insurance", "/business-insurance", "/insurance-renewal"].map((path) => {
                const service = servicePages.find((item) => item.path === path);
                return service ? <li key={path}><a href={path}>{service.title}</a></li> : null;
              })}
            </ul>
          </section>
          <section className="content-related reveal reveal-from-scale">
            <h2>Town information and wider enquiries</h2>
            <ul>
              {sitePages.filter((item) => item.path.startsWith("/insurance-in-")).map((item) => (
                <li key={item.path}><a href={item.path}>{item.title}</a></li>
              ))}
              <li><a href="/pan-india-insurance-support">Pan India insurance support</a></li>
            </ul>
          </section>
        </>
      )}
      {page.lastReviewed && <p className="content-last-reviewed reveal reveal-from-bottom">Last reviewed: {page.lastReviewed}</p>}
      {!page.relatedServices && servicePages.some((service) => service.path === page.path) && (
        <aside className="content-related reveal reveal-from-scale">
          <h2>Explore service categories</h2>
          <p>Browse all service pages to find guidance for another insurance or consultation enquiry.</p>
          <p><a href="/services">View all services</a></p>
        </aside>
      )}
    </div>
  );
}

function ContactActions({ page }) {
  const actionWhatsappUrl = page.path === "/travel-insurance" ? travelWhatsappUrl : whatsappUrl;
  return (
    <div className="content-cta-row">
      <a className="btn btn-navy" href={`tel:${siteConfig.phoneLink}`}><Phone size={17} aria-hidden="true" /> Call +91 {siteConfig.phone}</a>
      <a className="btn btn-whatsapp" href={actionWhatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" /> WhatsApp</a>
      <a className="btn btn-outline-dark" href={siteConfig.googleMaps.directionsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={17} aria-hidden="true" /> Directions</a>
    </div>
  );
}

function SiteFooter({ page }) {
  const footerWhatsappUrl = page.path === "/travel-insurance" ? travelWhatsappUrl : whatsappUrl;
  return (
    <footer className="content-footer">
      <div className="container content-footer-grid">
        <div className="reveal reveal-from-left">
          <a className="brand" href="/"><span>SOHAL <strong>INSURANCE</strong></span></a>
          <p>Insurance enquiry guidance from {siteConfig.address}.</p>
        </div>
        <div className="reveal reveal-from-bottom">
          <h2>Explore</h2>
          <a href="/about">About</a><a href="/services">Services</a><a href="/areas-we-serve">Areas we serve</a><a href="/pan-india-insurance-support">Pan India support</a><a href="/partners">Partners</a><a href="/faq">FAQ</a><a href="/blog">Guides</a><a href="/contact">Contact</a>
        </div>
        <div className="reveal reveal-from-bottom">
          <h2>Insurance services</h2>
          <a href="/car-insurance">Car Insurance</a><a href="/health-insurance">Health Insurance</a><a href="/life-insurance">Life Insurance</a><a href="/travel-insurance">Travel Insurance</a><a href="/pet-insurance">Pet Insurance</a><a href="/cattle-insurance">Cattle Insurance</a>
        </div>
        <div className="reveal reveal-from-bottom">
          <h2>Contact</h2>
          <p>{siteConfig.address}</p>
          <a href={`tel:${siteConfig.phoneLink}`}>+91 {siteConfig.phone}</a>
          <a href={footerWhatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
        <div className="reveal reveal-from-right">
          <h2>Policies</h2>
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-and-conditions">Terms and Conditions</a>
        </div>
      </div>
      <p className="content-footer-bottom reveal reveal-from-bottom">© {currentYear} {siteConfig.businessName}. Insurance products and terms are determined by providers.</p>
    </footer>
  );
}

export default function ContentPage({ page }) {
  useScrollReveal(page.path);
  return (
    <div className="content-page">
      <SiteHeader activePath={page.path} />
      <main id="main-content" className="content-main">
        <div className="container">
          <Breadcrumbs page={page} />
          <header className="content-hero reveal reveal-from-bottom">
            <p className="eyebrow navy">{page.path.startsWith("/services") || servicePages.some((service) => service.path === page.path) ? "Insurance Guidance" : siteConfig.businessName}</p>
            <h1>{page.title}</h1>
            <p className="content-intro">{page.intro}</p>
            {page.path !== "/privacy-policy" && page.path !== "/terms-and-conditions" && page.path !== "/faq" && page.path !== "/blog" && <ContactActions page={page} />}
          </header>
          <div className="content-body"><PageBody page={page} /></div>
          {page.path !== "/privacy-policy" && page.path !== "/terms-and-conditions" && (
            <aside className="content-contact-panel reveal reveal-from-scale">
              <div><h2>Have a question?</h2><p>Contact Sohal Insurance to discuss your enquiry and confirm what assistance is currently available.</p></div>
              <ContactActions page={page} />
            </aside>
          )}
        </div>
      </main>
      <SiteFooter page={page} />
    </div>
  );
}
