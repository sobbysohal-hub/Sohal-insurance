import { getWhatsAppUrl, siteConfig } from "../config/siteConfig";

const sections = [
  {
    title: "1. Who we are",
    content: <>{siteConfig.businessName}, {siteConfig.address}. Phone: <a href={`tel:${siteConfig.phoneLink}`}>+91 {siteConfig.phone}</a>, email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</>,
  },
  {
    title: "2. What we collect",
    content: <>Through the enquiry form, we collect your full name, mobile number, email (optional), insurance category and message. We do not ask for Aadhaar, PAN, bank or card details, or health information through this website. Please do not share them in the form. Documents and details you choose to share by WhatsApp or email when you ask us to help with a policy, for example vehicle registration, identity or existing policy copies. Please share only what is needed. For mutual funds, PAN and KYC are shared only through the official AMC or platform process.</>,
  },
  {
    title: "3. Why we use it",
    content: "We use your details only to respond to your enquiry and give the insurance guidance you ask for. We do not use them for marketing unless you separately agree. We do not sell them.",
  },
  {
    title: "4. How it reaches us",
    content: "When you press “Send Enquiry on WhatsApp”, WhatsApp opens with your details filled in. They reach us only when you press Send. This website does not store your details on any server. WhatsApp (Meta) handles messages under its own privacy policy.",
  },
  {
    title: "5. Third parties",
    content: "When you scroll to the map section, the map loads from Google. Google may receive your IP address and device information, under Google's own privacy policy. If you tap Get Directions or View on Google Maps, Google's website opens and Google's own privacy policy applies there. This website does not use cookies, analytics or advertising trackers.",
  },
  {
    title: "6. Sharing",
    content: "We share your details with an insurance company only when you ask us to proceed with a quote, purchase or claim, and only what is needed for that. We do not sell your data or share it for any other purpose.",
  },
  {
    title: "7. How long we keep it",
    content: siteConfig.privacy.retention,
  },
  {
    title: "8. Security",
    content: "We use reasonable safeguards such as device lock, 2-step verification on our accounts, restricted access to enquiry chats, and deletion of old chats. We never ask for your OTP, PIN, CVV or passwords.",
  },
  {
    title: "9. Your rights",
    content: <>You may ask for a summary of the data we hold, ask us to correct or erase it, withdraw your consent at any time (as easily as you gave it: message “Withdraw consent” on <a href={getWhatsAppUrl("Withdraw consent")} target="_blank" rel="noopener noreferrer">WhatsApp</a> or <a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Withdraw consent")}`}>email us</a>), nominate someone to exercise your rights if you die or cannot act, and make a complaint.</>,
  },
  {
    title: "10. Grievance",
    content: <>Our grievance contact is {siteConfig.ownerName}. You can reach us by phone or WhatsApp on +91 <a href={`tel:${siteConfig.phoneLink}`}>{siteConfig.phone}</a> or by email at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. We will acknowledge your request quickly and respond within the time allowed by law, and not later than 90 days. If you are not satisfied with our response, you may complain to the Data Protection Board of India.</>,
  },
  {
    title: "11. Children",
    content: "Our services are for adults aged 18 and above. We do not knowingly collect a child’s data without verifiable consent of a parent or guardian. If you are under 18, please ask a parent or guardian to contact us.",
  },
  {
    title: "12. Changes",
    content: "If we change this notice, the version and date above will change.",
  },
];

export default function PrivacyNotice() {
  return (
    <section className="section privacy-section" id="privacy">
      <div className="container">
        <div className="section-heading reveal reveal-from-top">
          <div className="eyebrow navy">Privacy</div>
          <h2>Privacy Notice</h2>
        </div>
        <p className="privacy-meta reveal reveal-from-bottom">Version {siteConfig.privacy.version} | Last updated {siteConfig.privacy.updated}</p>
        <div className="privacy-grid">
          {sections.map(({ title, content }, index) => (
            <article
              className="privacy-card reveal reveal-from-bottom"
              key={title}
              style={{ "--privacy-delay": `${Math.min(index * 80, 400)}ms` }}
            >
              <h3>
                <span className="privacy-card-number">{title.slice(0, title.indexOf(".") + 1)}</span>
                {title.slice(title.indexOf(".") + 1)}
              </h3>
              <p>{content}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
