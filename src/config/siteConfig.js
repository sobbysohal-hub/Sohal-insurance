export const siteConfig = {
  businessName: "Sohal Insurance",
  category: "Insurance Consultancy",
  address: "Main GT Road, Hajipur, Punjab 144221, India",
  plusCode: "XPFW+HC Hajipur, Punjab",
  phone: "9814505034",
  phoneLink: "+919814505034",
  whatsapp: "919814505034",
  email: "sobbysohal@gmail.com",
  website: "https://www.sohalinsurance.in",
  schemaUrl: "https://schema.org",
  whatsappBaseUrl: "https://wa.me",
  areasServed: ["Hajipur", "Mukerian", "Talwara", "Dasuya"],
  serviceAreas: {
    hajipur: { name: "Hajipur", howToReach: "", landmarks: "", commonEnquiries: "", visitNotes: "" },
    mukerian: { name: "Mukerian", howToReach: "", landmarks: "", commonEnquiries: "", visitNotes: "" },
    talwara: { name: "Talwara", howToReach: "", landmarks: "", commonEnquiries: "", visitNotes: "" },
    dasuya: { name: "Dasuya", howToReach: "", landmarks: "", commonEnquiries: "", visitNotes: "" },
  },
  panIndia: {
    enabled: true,
    howItWorks: "Customers usually contact Sohal Insurance themselves, by phone or WhatsApp or by visiting the Hajipur office. Customers outside Punjab can explain what they need by phone or WhatsApp and get guidance on the insurance options and on what the insurer may ask for. Sohal Insurance has one office, in Hajipur, and does not claim offices elsewhere.",
    documentsDelivery: "Documents and details are shared by WhatsApp or email. Please share only what is needed for your enquiry. We never ask for your OTP, card PIN, CVV, UPI PIN or passwords. For mutual funds, PAN, KYC and identity documents are shared only through the official AMC or platform process.",
    limits: "The insurer decides the product, eligibility, terms and premium. Anything that needs an inspection, an in-person signature or a branch visit depends on the insurer's process.",
  },
  authorityLinks: {
    irdai: "https://irdai.gov.in",
    amfi: "https://amfiindia.com",
    parivahan: "https://parivahan.gov.in",
  },
  ogImage: "/images/og-share.jpg",
  seo: {
    googleVerification: "",
    bingVerification: "",
  },
  amfi: {
    arn: "ARN-XXXXX",
  },
  businessHours: "Monday to Saturday, 9 AM to 6 PM; Sunday closed",
  ownerName: "Sajan Sohal",
  ownerPhoto: "/images/owner/owner-photo.jpg",
  ownerBio: "",
  experience: {
    vehicleInsurance: "15+ Years",
  },
  googleMaps: {
    url: "https://www.google.com/maps/place/Sohal+Insurance/@31.9738933,75.7434832,17z/data=!3m1!4b1!4m6!3m5!1s0x391b750b80941bd5:0x99811b8cf0a525d3!8m2!3d31.9738933!4d75.7460581!16s%2Fg%2F11_0qslx_q",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=31.9738933,75.7460581&travelmode=driving",
    latitude: 31.9738933,
    longitude: 75.7460581,
    embedUrl: "https://www.google.com/maps/embed?origin=mfe&pb=!1m10!1m8!1m3!1d6769.0414955816232!2d75.7460581!3d31.9738933!3m2!1i1024!2i768!4f13.1!6i16",
  },
  privacy: {
    version: "1.5",
    updated: "2026-12-10",
    retention: "We keep your enquiry details, including documents shared by WhatsApp or email, for 12 months after your enquiry is closed, unless the law requires us to keep them longer. If you become our customer, we keep the records needed for your policy for as long as the law requires.",
  },
  socialLinks: {
    instagram: "https://www.instagram.com/sohal_insurance_5034",
    facebook: "",
    youtube: "",
  },
};

export function getWhatsAppUrl(message) {
  return `${siteConfig.whatsappBaseUrl}/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}
