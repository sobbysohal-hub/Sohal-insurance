import { getWhatsAppUrl, siteConfig } from "../config/siteConfig";
import { servicePages } from "../data/pages";

const copyByVariant = {
  home: {
    owner: `${siteConfig.ownerName} leads ${siteConfig.businessName}, providing insurance consultancy and facilitation rather than underwriting. Insurers decide product availability, eligibility, policy terms, premiums and claims.`,
    services: "The enquiry categories available through Sohal Insurance include",
    location: "Based in Hajipur, we respond to enquiries from",
  },
  about: {
    owner: `${siteConfig.businessName} is led by ${siteConfig.ownerName}. The work is consultancy and facilitation: the insurer, not this business, decides whether to offer a product and sets its eligibility, wording, premium and claim terms.`,
    services: "People contact us about categories such as",
    location: "From our Hajipur address, we can discuss enquiries for",
  },
  contact: {
    owner: `For local insurance enquiries, contact ${siteConfig.businessName} and ${siteConfig.ownerName}. We help organise questions and next steps; providers retain decisions about availability, eligibility, policy wording, premiums and claims.`,
    services: "You can contact us about enquiries including",
    location: "Our office is in Hajipur and we hear from people in",
  },
};

export default function BusinessFacts({ variant = "home" }) {
  const copy = copyByVariant[variant] || copyByVariant.home;
  const isHome = variant === "home";
  return (
    <section className="section business-facts-section" aria-labelledby="business-facts-heading">
      <div className="container">
        <div className="section-heading reveal reveal-from-bottom">
          <div className="eyebrow navy">Local information</div>
          <h2 id="business-facts-heading">About Sohal Insurance</h2>
        </div>
        <div className={`business-facts-grid${isHome ? " business-facts-grid-home" : ""}`}>
          <div className={`${isHome ? "owner-grid" : "business-owner-card"} reveal reveal-from-left`}>
            {isHome ? (
              <div className="owner-photo">
                <img src={siteConfig.ownerPhoto} alt={siteConfig.ownerName} width={1080} height={1535} loading="lazy" decoding="async" />
              </div>
            ) : (
              <img src={siteConfig.ownerPhoto} alt={siteConfig.ownerName} width={1080} height={1535} loading="lazy" decoding="async" />
            )}
            <div className={isHome ? "owner-copy" : undefined}>
              {isHome && <div className="eyebrow gold">Owner / Insurance Consultant</div>}
              <h3 className={isHome ? "owner-name" : undefined}>{siteConfig.ownerName}</h3>
              <p>{copy.owner}</p>
              {isHome && siteConfig.experience.vehicleInsurance && (
                <div className="owner-exp">
                  <div><strong>{siteConfig.experience.vehicleInsurance}</strong><span>Vehicle insurance experience</span></div>
                </div>
              )}
              {isHome && (
                <a className="btn btn-gold" href={getWhatsAppUrl("Hello Sohal Insurance, I would like to speak with a consultant.")} target="_blank" rel="noopener noreferrer">
                  Talk to the Consultant
                </a>
              )}
            </div>
          </div>
          <dl className="business-facts-list reveal reveal-from-right">
            <div className="reveal reveal-from-bottom" style={{ "--reveal-delay": "0ms" }}><dt>Business</dt><dd>{siteConfig.businessName}</dd></div>
            <div className="reveal reveal-from-bottom" style={{ "--reveal-delay": "55ms" }}><dt>Address</dt><dd>{siteConfig.address}</dd></div>
            <div className="reveal reveal-from-bottom" style={{ "--reveal-delay": "110ms" }}><dt>Phone</dt><dd><a href={`tel:${siteConfig.phoneLink}`}>+91 {siteConfig.phone}</a></dd></div>
            <div className="reveal reveal-from-bottom" style={{ "--reveal-delay": "165ms" }}><dt>WhatsApp</dt><dd><a href={getWhatsAppUrl("Hello Sohal Insurance, I would like to discuss an enquiry.")} target="_blank" rel="noopener noreferrer">+91 {siteConfig.phone}</a></dd></div>
            {siteConfig.businessHours && <div className="reveal reveal-from-bottom" style={{ "--reveal-delay": "220ms" }}><dt>Hours</dt><dd>{siteConfig.businessHours}</dd></div>}
            {siteConfig.experience.vehicleInsurance && !isHome && <div className="reveal reveal-from-bottom" style={{ "--reveal-delay": "275ms" }}><dt>Vehicle insurance experience</dt><dd>{siteConfig.experience.vehicleInsurance}</dd></div>}
            <div className="reveal reveal-from-bottom" style={{ "--reveal-delay": isHome ? "275ms" : "330ms" }}><dt>Map</dt><dd><a href={siteConfig.googleMaps.url} target="_blank" rel="noopener noreferrer">View Sohal Insurance on Google Maps</a></dd></div>
          </dl>
        </div>
        <p className="business-facts-copy reveal reveal-from-bottom">
          {copy.services} {servicePages.map((service) => service.title).join(", ")}. The provider confirms current availability and sets the applicable terms.
        </p>
        <p className="business-facts-copy reveal reveal-from-bottom">
          {copy.location} {siteConfig.areasServed.join(", ")} by office visit, phone or WhatsApp. Contact us to discuss what information may be relevant to your question.
        </p>
      </div>
    </section>
  );
}
