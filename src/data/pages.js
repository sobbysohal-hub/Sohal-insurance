import { siteConfig } from "../config/siteConfig";
import { serviceContent } from "./serviceContent";

export const servicePages = [
  {
    path: "/vehicle-insurance",
    title: "Vehicle Insurance",
    description: "Speak with Sohal Insurance about vehicle insurance options, policy details and renewal steps. Based in Hajipur, Punjab.",
    intro: "Get clear guidance when comparing or enquiring about vehicle insurance. Sohal Insurance helps customers understand available options; the insurer, policy wording and eligibility determine the final cover.",
    sections: [
      { heading: "Start with the vehicle and cover you need", body: "Tell us whether the vehicle is privately or commercially used, whether you are buying a policy or renewing one, and what questions you want answered. We can help you understand the information an insurer may request." },
      { heading: "Review the policy, not just the price", body: "Compare the policy schedule, covered risks, exclusions, deductibles, add-ons and claim conditions. Third-party and own-damage protection differ; the exact scope depends on the selected product and its wording." },
      { heading: "Keep vehicle documents handy", body: "For an enquiry, the registration certificate and any current policy details can help identify the vehicle and renewal status. Share documents only through a verified, secure channel when needed—not in a public website form." },
    ],
  },
  {
    path: "/car-insurance",
    title: "Car Insurance",
    description: "Get help understanding car insurance choices, renewal information and policy terms from Sohal Insurance in Hajipur, Punjab.",
    intro: "Discuss car insurance options and renewal questions with Sohal Insurance. We provide guidance and enquiry assistance; the insurer sets product availability, price, eligibility and policy terms.",
    sections: [
      { heading: "Understand the main cover choices", body: "Third-party cover addresses specified legal liabilities to others. A comprehensive policy commonly combines third-party liability with own-damage cover, subject to the insurer's wording, exclusions and conditions." },
      { heading: "What to prepare for an enquiry", body: "Have the car's registration details, current policy or expiry date, and your questions ready. Do not send sensitive identity, payment or vehicle documents until you have confirmed the recipient and the insurer's process." },
      { heading: "Before you renew", body: "Check the policy period, insured vehicle details, coverage, deductibles, add-ons and any exclusions. Ask the insurer or an authorised representative to clarify anything unclear before paying." },
    ],
  },
  {
    path: "/bike-insurance",
    title: "Bike Insurance",
    description: "Explore two-wheeler insurance options and renewal guidance with Sohal Insurance, serving enquiries from Hajipur and nearby Punjab areas.",
    intro: "Sohal Insurance can help you discuss two-wheeler insurance enquiries, policy details and renewals. Available products and final terms are determined by the insurer.",
    sections: [
      { heading: "Choose cover with your riding needs in mind", body: "Ask about the difference between third-party liability and own-damage protection, as well as policy period, deductibles, exclusions and available add-ons. Review the insurer's schedule and wording before purchase." },
      { heading: "Information that can help", body: "The bike's registration certificate and current policy details can help with an enquiry. Keep your documents private and use an insurer-approved channel when sharing them." },
      { heading: "Avoid a gap in cover", body: "Check the policy expiry date early and confirm the new policy's start date. Do not assume a quote or enquiry extends an existing policy." },
    ],
  },
  {
    path: "/commercial-vehicle-insurance",
    title: "Commercial Vehicle Insurance",
    description: "Ask Sohal Insurance about commercial vehicle insurance enquiries, policy terms and renewal preparation in Punjab.",
    intro: "Commercial vehicle insurance depends on the vehicle, its registered use and the insurer's underwriting requirements. Contact Sohal Insurance to discuss the type of vehicle and your questions.",
    sections: [
      { heading: "Describe the vehicle's registered use", body: "A goods vehicle, passenger vehicle, taxi or other commercial vehicle may have different product and documentation requirements. The registration certificate and permit information may be relevant to an insurer's assessment." },
      { heading: "Review limits and conditions", body: "Check the policy schedule, permitted use, liability limits, exclusions, deductibles and claim process. Confirm that the proposed cover matches the vehicle's registered use." },
      { heading: "Renew with time to review", body: "Keep the current policy and expiry date available. Confirm the new period of cover and any changes before completing payment with the insurer." },
    ],
  },
  {
    path: "/health-insurance",
    title: "Health Insurance",
    description: "Discuss health insurance options and policy questions with Sohal Insurance. Product terms and eligibility are set by insurers.",
    intro: "Explore health insurance enquiries for individuals or families with clear explanations of policy features to review. Sohal Insurance does not provide medical advice or underwrite policies.",
    sections: [
      { heading: "Compare the details that affect cover", body: "Review the sum insured, covered treatment, waiting periods, exclusions, co-payments, room limits, network terms and claim process in the actual policy wording. Benefits vary between products." },
      { heading: "Disclose information accurately", body: "Insurers may ask health and medical questions as part of an application. Provide information truthfully through the insurer's approved process; do not share medical records in the general enquiry form." },
      { heading: "Ask before choosing", body: "We can help you frame questions about available products and policy terms. The insurer confirms eligibility, underwriting decisions, premium and final coverage." },
    ],
  },
  {
    path: "/life-insurance",
    title: "Life Insurance",
    description: "Get help understanding life insurance enquiries and policy terms from Sohal Insurance in Hajipur, Punjab.",
    intro: "Sohal Insurance can discuss life insurance enquiries and help you identify policy information to review. Insurers determine product eligibility, benefits and terms.",
    sections: [
      { heading: "Match the question to the product", body: "Life insurance products can have different purposes, benefit structures, durations and conditions. Ask for the official product brochure and policy wording, and understand exclusions, charges and surrender terms where applicable." },
      { heading: "Keep application information accurate", body: "Insurers may request identity, income and health information. Submit it only through the insurer's approved channel and review all declarations before signing." },
      { heading: "No outcome is guaranteed", body: "Acceptance, premium and benefits depend on insurer underwriting and the issued policy. A discussion or quote is not a binding offer or a promise of claim payment." },
    ],
  },
  {
    path: "/travel-insurance",
    title: "Travel Insurance",
    metaTitle: "Travel Insurance in Hajipur, Punjab | Sohal Insurance",
    metaDescription: "Explore domestic and international travel insurance with Sohal Insurance in Hajipur, Punjab. Enquire about medical cover, baggage loss and trip protection.",
    description: "Explore domestic and international travel insurance options, visa-related insurance requirements and policy information with Sohal Insurance.",
    intro: "Discuss travel insurance for domestic and international journeys, including medical emergencies, baggage concerns and trip disruption. Sohal Insurance helps organise questions and compare information; insurers determine coverage, exclusions, eligibility, premium and claim decisions.",
    sections: [
      { heading: "Travel Insurance", body: "Travel insurance may provide benefits for specified risks before or during a journey. Domestic travel insurance is intended for travel within India, while international travel insurance is designed for travel outside India. The right category depends on the trip, traveller profile and destination requirements." },
      { heading: "What is Travel Insurance?", body: "Travel insurance is a contract that may help with defined travel-related expenses or benefits. Depending on the policy, this can include emergency medical costs, evacuation, trip cancellation or interruption, baggage loss or delay, passport assistance and personal accident benefits. It does not provide blanket protection for every event." },
      { heading: "Types of Travel Insurance", body: "Options may include domestic, international, individual, family, student, senior citizen, single-trip, annual multi-trip and business travel insurance. Availability varies by insurer. A family policy or annual plan may suit one profile more than another, so compare age limits, destinations, trip limits and policy wording." },
      { heading: "What Travel Insurance May Cover", body: "Potential benefits can include emergency medical expenses, hospitalisation abroad, medical evacuation, trip cancellation, trip interruption, flight delays, baggage loss or delay, passport loss assistance, personal accident benefits, personal liability and emergency assistance. Limits, deductibles, definitions and evidence requirements are set by the selected policy." },
      { heading: "International Travel and Visa Insurance", body: "Schengen visa insurance, USA and Canada travel, UK travel, Australia travel, Dubai and UAE travel, European destinations and overseas student travel may require destination-specific cover or documents. Visa requirements vary by destination and traveller circumstances and must be verified with the relevant official authority before booking or applying." },
      { heading: "Documents That May Be Required", body: "An insurer may ask for passport details, travel dates, destination, traveller age, itinerary, applicable visa details and medical declarations. Share sensitive documents only through a verified insurer or authorised process, not through an initial website enquiry." },
      { heading: "Common Policy Exclusions", body: "Exclusions can include pre-existing medical conditions, certain adventure or hazardous activities, travel against medical advice, undeclared risks, geographical restrictions and losses outside the policy period. Other policy-specific exclusions apply. Read the full policy wording before relying on cover." },
      { heading: "How to Enquire About Travel Insurance", body: "Start by identifying the traveller, destination, trip dates and reason for cover. Ask the insurer or authorised provider to explain the available types, benefits, limits, exclusions and documents. Compare the final policy wording and confirm the premium before payment." },
      { heading: "Travel Insurance Claim Guidance", body: "For a possible claim, notify the insurer or emergency assistance provider promptly and follow the policy's reporting deadlines. Preserve receipts, medical reports, police or airline reports, tickets and other requested evidence. Claim acceptance and payment depend on policy terms, supporting documents and the insurer's assessment." },
      { heading: "Local Travel Insurance Assistance", body: "Sohal Insurance assists travel insurance enquiries from Hajipur, Punjab, including people in Mukerian, Talwara, Dasuya and nearby areas. Pan India enquiries are also welcome by phone or WhatsApp. The physical office remains in Hajipur, and insurer availability or local process requirements must be confirmed." },
    ],
  },
  {
    path: "/general-insurance",
    title: "General Insurance",
    description: "Explore general insurance enquiries, including vehicle, property and personal protection categories, with Sohal Insurance.",
    intro: "General insurance covers a range of non-life risks. Sohal Insurance helps customers discuss relevant categories and understand what to check in insurer documents.",
    sections: [
      { heading: "Identify the risk and the policyholder", body: "Start with what needs protection—such as a vehicle, home, shop or business asset—and who owns or uses it. Insurers use these details to determine the products and terms available." },
      { heading: "Read limits and exclusions", body: "Compare covered events, sums insured, deductibles, exclusions, claim requirements and the policy period. A product name alone does not describe the full coverage." },
      { heading: "Ask for the official documents", body: "Review the insurer's current product information and policy wording before deciding. We provide guidance and facilitation, not underwriting or a guarantee of acceptance." },
    ],
  },
  {
    path: "/home-insurance",
    title: "Home Insurance",
    description: "Ask about home insurance options and property cover questions with Sohal Insurance in Hajipur, Punjab.",
    intro: "Discuss home insurance enquiries for a home structure or eligible contents. The insurer's product wording determines what property and events are covered.",
    sections: [
      { heading: "Clarify what you want to insure", body: "Explain whether your enquiry concerns the building, household contents or both. Ownership, occupancy, construction and location details may affect product availability and assessment." },
      { heading: "Check the policy scope", body: "Review insured values, covered events, exclusions, deductibles and claim documentation. Ask whether any valuables or specific risks need separate terms or declaration." },
      { heading: "Keep records current", body: "Use reasonable records to support declared values and update the insurer if important property details change. Follow the selected insurer's instructions for applications and claims." },
    ],
  },
  {
    path: "/shop-insurance",
    title: "Shop Insurance",
    description: "Discuss insurance enquiries for shops and small commercial premises with Sohal Insurance. Terms depend on the insurer.",
    intro: "Sohal Insurance accepts enquiries about insurance options for shops and eligible commercial premises. Coverage depends on the property, business activity and insurer's assessment.",
    sections: [
      { heading: "Describe the premises and activity", body: "Be ready to explain the type of shop, its location, occupancy and the assets or risks you want to discuss. Insurers may ask for additional information before offering cover." },
      { heading: "Review property and liability terms", body: "Check which property, stock, equipment or liabilities are included, along with limits, exclusions, deductibles and required safeguards. These vary by policy." },
      { heading: "Confirm the issued schedule", body: "Before relying on a policy, verify that the business activity, address and insured interests are shown accurately in the insurer's documents." },
    ],
  },
  {
    path: "/business-insurance",
    title: "Business Insurance",
    description: "Get guidance on business insurance enquiries and policy questions from Sohal Insurance, based in Hajipur, Punjab.",
    intro: "Business insurance needs differ by activity, premises, people and assets. Sohal Insurance can help you organise an enquiry and understand insurer documents; we do not underwrite policies.",
    sections: [
      { heading: "Map the business risks", body: "Identify the business activity, property, equipment, stock, vehicles or liability concerns relevant to your enquiry. Insurers decide which products and terms are available." },
      { heading: "Check limits and conditions", body: "Review the insured interests, limits, exclusions, deductibles, warranties and claim notification requirements in the official policy documents." },
      { heading: "Keep business information accurate", body: "Tell the insurer about material changes to the activity or insured property and follow its instructions for any application or claim." },
    ],
  },
  {
    path: "/personal-accident-insurance",
    title: "Personal Accident Insurance",
    description: "Ask Sohal Insurance about personal accident insurance options and the policy terms to review.",
    intro: "Personal accident insurance enquiries can involve different benefits and definitions. Review the selected insurer's policy wording to understand eligibility and covered events.",
    sections: [
      { heading: "Understand the benefit definitions", body: "Check how the policy defines an accident, covered injury and any benefit such as accidental death or disability. Definitions, benefit amounts and exclusions vary." },
      { heading: "Check limits and exclusions", body: "Review eligibility, age limits, waiting or reporting requirements, exclusions and the claims process in the insurer's documents." },
      { heading: "Ask about suitability", body: "Share your general questions with us and request the official product information. This page is not a recommendation or a substitute for reviewing the policy." },
    ],
  },
  {
    path: "/pet-insurance",
    title: "Pet Insurance",
    description: "Enquire about pet insurance availability with Sohal Insurance. Availability depends on insurer, animal, location and product terms.",
    intro: "Pet insurance options can vary by animal, age, health, location and insurer. Contact us to check whether a suitable product is currently available.",
    sections: [
      { heading: "Check availability first", body: "Not every insurer offers cover for every pet or condition. Confirm current eligibility and product availability directly before making plans." },
      { heading: "Review covered treatment and exclusions", body: "If a product is available, check veterinary expense limits, exclusions, waiting periods, pre-existing condition rules, deductibles and claim requirements." },
      { heading: "Protect private information", body: "Only provide animal health records through a verified insurer process when required. Do not send sensitive personal or payment information through an open enquiry." },
    ],
  },
  {
    path: "/cattle-insurance",
    title: "Cattle Insurance",
    description: "Enquire about cattle or livestock insurance availability and policy conditions with Sohal Insurance in Punjab.",
    intro: "Cattle and livestock insurance availability depends on the animal, insurer, location and current product terms. Contact us to check the scope of assistance available for your enquiry.",
    sections: [
      { heading: "Confirm product and eligibility", body: "Ask which animals and risks a current policy may cover, what identification or veterinary records are needed, and whether an insurer operates in your area." },
      { heading: "Understand claim conditions", body: "Before applying, review the policy's exclusions, identification requirements, notification deadlines, valuation rules and supporting documents." },
      { heading: "Availability is not guaranteed", body: "This page describes an enquiry category, not confirmation that a policy is available for every animal or applicant. The insurer makes the final decision." },
    ],
  },
  {
    path: "/insurance-renewal",
    title: "Insurance Renewal Assistance",
    description: "Get help preparing an insurance renewal enquiry and reviewing key policy details with Sohal Insurance.",
    intro: "A renewal is a good time to confirm policy details and ask questions before the next period begins. Sohal Insurance can assist with an enquiry; the insurer confirms terms and completion.",
    sections: [
      { heading: "Check the current policy and expiry", body: "Keep your policy schedule and expiry date available. Confirm the new policy's start and end dates; an enquiry or quote does not extend existing cover." },
      { heading: "Compare changes carefully", body: "Review the insured details, cover, limits, exclusions, deductibles, add-ons and premium against the current policy. Ask the insurer to explain material differences." },
      { heading: "Use verified payment channels", body: "Complete payment only through a verified insurer or authorised payment channel and keep the receipt and issued policy documents." },
    ],
  },
  {
    path: "/mutual-fund-consultation",
    title: "Mutual Fund Consultation",
    description: "Contact Sohal Insurance about mutual fund enquiries and information. Product eligibility and any advice require appropriate verification.",
    status: "pending-verification",
    intro: "Sohal Insurance receives mutual fund enquiries and can help direct questions about available information. This page is not investment advice or a promise of returns.",
    sections: [
      { heading: "Understand the investment information", body: "Mutual fund investments can fluctuate in value and involve risks. Read the scheme information document, key information memorandum, fees, risk level and exit terms before investing." },
      { heading: "Verify the provider and registration", body: "Before receiving regulated investment advice or making an investment, independently verify the relevant intermediary's current registration, credentials and authorised scope." },
      { heading: "Keep identity documents on official channels", body: "PAN, KYC and identity documents are shared only through the official AMC or platform process, never through the website enquiry form." },
      { heading: "No return is guaranteed", body: "Past performance does not assure future results. Consider your own circumstances and consult an appropriately qualified and registered professional where needed." },
    ],
  },
  {
    path: "/rto-consultation",
    title: "RTO Consultation",
    description: "Get general guidance on vehicle documentation and RTO processes from Sohal Insurance in Hajipur, Punjab.",
    intro: "Sohal Insurance offers general enquiry assistance about vehicle paperwork and RTO-related processes. We are not a government office and do not guarantee approvals or processing times.",
    sections: [
      { heading: "Tell us what process you are asking about", body: "Enquiries may concern vehicle registration documents, ownership transfer or driving licence processes. Requirements differ by case and are confirmed by the relevant transport authority." },
      { heading: "Use official government instructions", body: "Check the current requirements, fees and application steps with the relevant RTO or official Parivahan service. We can provide general process guidance but cannot make government decisions." },
      { heading: "Keep original documents secure", body: "Do not hand over original documents or share identity numbers through an unverified contact. Confirm the process and recipient before providing paperwork." },
    ],
  },
];

const corePages = [
  {
    path: "/about",
    title: "About Sohal Insurance",
    description: "Learn about Sohal Insurance, led by Sajan Sohal and based on Main GT Road in Hajipur, Punjab.",
    intro: "Sohal Insurance is an insurance consultancy based on Main GT Road in Hajipur, Punjab. Owner Sajan Sohal helps people discuss insurance enquiries and understand the information provided by insurers.",
    sections: [
      { heading: "Local, practical assistance", body: "Customers can contact the Hajipur office to discuss vehicle, health, life, property and other insurance enquiries. People from Mukerian, Talwara, Dasuya and nearby areas may contact us to ask about assistance for their requirements." },
      { heading: "Guidance, not underwriting", body: "Sohal Insurance is not an insurance company and does not underwrite policies. Insurers decide eligibility, pricing, policy wording, claims and product availability. Customers should review the insurer's official documents before deciding." },
      { heading: "How an enquiry works", body: "Share the broad category and question by phone, WhatsApp or the website enquiry flow. We can help clarify next steps and what information may be required. Do not send OTPs, passwords, PINs or bank/card details." },
    ],
  },
  {
    path: "/contact",
    title: "Contact Sohal Insurance",
    description: "Call, WhatsApp or get directions to Sohal Insurance at Main GT Road, Hajipur, Punjab 144221.",
    intro: "Contact Sohal Insurance to discuss an insurance enquiry, ask about current assistance or confirm directions to the Hajipur office.",
    sections: [
      { heading: "Phone and WhatsApp", body: `Call +91 ${siteConfig.phone} or start a WhatsApp conversation. For your safety, never share an OTP, password, PIN or bank/card details in a message.` },
      { heading: "Office address", body: "Main GT Road, Hajipur, Punjab 144221, India. Use the directions link to open the existing Google Maps listing and confirm your route before travelling." },
      { heading: "What to have ready", body: "Start with the enquiry category, your general question, relevant dates and a broad description of the vehicle, property or need. For renewals, keep the current policy schedule nearby. We can explain what may be needed next, but send documents only through the provider's verified process." },
      { heading: "Visiting the office", body: "If you plan to visit from Hajipur, Mukerian, Talwara or Dasuya, use the map link for directions and call first to confirm a suitable time. Bring only records relevant to your question; keep originals and sensitive identity information secure." },
      { heading: "Enquiry privacy", body: "The website enquiry flow opens WhatsApp with a message for you to review. Your details are shared only if you press Send in WhatsApp. Avoid putting identity, payment or health details in an initial enquiry." },
    ],
  },
  {
    path: "/services",
    title: "Insurance Services",
    description: "Explore insurance enquiry categories and consultation assistance offered by Sohal Insurance in Hajipur, Punjab.",
    intro: "Browse the enquiry categories below. Sohal Insurance provides guidance and facilitation; actual products, eligibility and policy terms are determined by insurers and relevant providers.",
    sections: [
      { heading: "Choose a category", body: "Open a service page for a concise overview of what to prepare and what to verify before making a decision." },
      { heading: "Availability and terms", body: "An enquiry page does not guarantee that a product is available for every applicant. Confirm current availability, insurer authorisation, policy wording and payment details before proceeding." },
    ],
  },
  {
    path: "/areas-we-serve",
    title: "Insurance Support in Hajipur, Mukerian, Talwara and Dasuya",
    description: "Local enquiry information for Hajipur, Mukerian, Talwara and Dasuya, Punjab.",
    intro: "Sohal Insurance is based in Hajipur. People in Hajipur, Mukerian, Talwara and Dasuya can contact us to discuss insurance enquiries and how to proceed.",
    directAnswerHeading: "How can people in these towns contact Sohal Insurance?",
    directAnswer: "People in Hajipur, Mukerian, Talwara and Dasuya usually contact Sohal Insurance themselves by phone or WhatsApp, or visit the Hajipur office. We can discuss an enquiry and explain possible next steps; insurers decide product availability, eligibility, terms and premiums for each case.",
    sections: [
      { heading: "How customers from each town reach us", body: "Customers in Hajipur can phone or WhatsApp Sohal Insurance, or visit the office on Main GT Road. Customers in Mukerian, Talwara and Dasuya usually contact us themselves by phone or WhatsApp, and may visit the Hajipur office if that suits them. Contact us to explain the question and confirm what assistance is available. The same contact routes apply across these four towns; no separate local office is represented here." },
      { heading: "Insurance enquiry categories", body: "Enquiries may concern vehicle, car, bike, commercial vehicle, health, life, home, shop, business, pet or cattle insurance, as well as policy renewals. General vehicle-document and RTO-process questions are also listed on the site. These are enquiry categories, not a promise that a particular policy is available. Each insurer or relevant provider determines its products, eligibility, application requirements, terms and premium." },
      { heading: "A useful way to start", body: "When you call or message, describe the category, the question you want answered and any relevant policy date. You can ask what information may be useful before deciding whether to continue. Please share only details needed for that enquiry. If a provider needs documents, confirm its official process before sending them. Never share an OTP, card PIN, CVV, UPI PIN or password with anyone." },
      { heading: "One office, in Hajipur", body: "Sohal Insurance has one office at Main GT Road, Hajipur, Punjab 144221. This page does not claim an office in Mukerian, Talwara or Dasuya. People who want to visit can use the site's Hajipur directions and contact us to confirm practical details beforehand. Customers who are farther away can ask their question by phone or WhatsApp. For enquiries from outside Punjab, read the separate Pan India support information." },
    ],
    relatedServices: ["/vehicle-insurance", "/health-insurance", "/insurance-renewal"],
  },
  {
    path: "/pan-india-insurance-support",
    title: "Pan India Insurance Support",
    description: "How to contact Sohal Insurance from outside Punjab and what insurer processes may require.",
    intro: "People outside Punjab can contact Sohal Insurance by phone or WhatsApp to explain an insurance enquiry. The office remains in Hajipur.",
    directAnswerHeading: "How does Pan India insurance enquiry support work?",
    directAnswer: "Customers outside Punjab can explain what they need by phone or WhatsApp and get guidance on insurance options and what an insurer may ask for. Sohal Insurance has one office, in Hajipur, and does not claim offices elsewhere.",
    sections: [
      { heading: "Start an enquiry from your location", body: "Customers usually contact Sohal Insurance themselves by phone or WhatsApp. They can explain the insurance question, share the broad category and ask what information may be relevant. A visit to the Hajipur office is another contact option, but the office is in Hajipur only. Phone and WhatsApp conversations let people outside Punjab make an enquiry without implying that Sohal Insurance has a physical office, representative or branch in their state." },
      { heading: "Guidance and provider decisions", body: "Sohal Insurance can discuss the options relevant to an enquiry and explain the kinds of information an insurer may ask for. This is guidance about the enquiry, not a decision on an insurance application. The insurer determines which product is available, who is eligible, what terms apply and what premium is charged. Requirements can differ by product and by the insurer's own process, so confirm details with that provider before proceeding." },
      { heading: "Documents and safe sharing", body: "Documents and details are shared by WhatsApp or email when they are needed for an enquiry. Please share only what is needed, and confirm the recipient and purpose before sending a document. Sohal Insurance never asks for an OTP, card PIN, CVV, UPI PIN or password. For mutual funds, PAN, KYC and identity documents are shared only through the official AMC or platform process. Avoid sending sensitive information through an unverified contact." },
      { heading: "Limits that depend on the insurer", body: "Some next steps may require an inspection, an in-person signature or a visit to a branch. Whether those steps apply, and how they are arranged, depends on the insurer's process. A phone or WhatsApp discussion cannot replace a required inspection, signature or branch visit. Ask the insurer what it requires for your specific enquiry and follow its current instructions. Sohal Insurance's physical location remains the Hajipur office; this site does not state that other offices exist." },
    ],
    questions: [
      { question: "Can I contact Sohal Insurance from outside Punjab?", answer: "Yes. Customers outside Punjab can explain an insurance enquiry by phone or WhatsApp. Sohal Insurance has one office in Hajipur and does not claim a physical presence elsewhere." },
      { question: "Will every insurance process be completed online?", answer: "Not necessarily. An inspection, in-person signature or branch visit may be required depending on the insurer's process." },
      { question: "How should I send documents for an enquiry?", answer: "Share only what is needed by WhatsApp or email after confirming the recipient. Never share an OTP, card PIN, CVV, UPI PIN or password; mutual-fund PAN and KYC go only through the official AMC or platform process." },
    ],
    relatedServices: ["/vehicle-insurance", "/health-insurance", "/business-insurance"],
  },
  {
    path: "/partners",
    title: "Insurance Partners",
    description: "See insurance and mutual fund provider brands displayed by Sohal Insurance. Verify current products and authorisation directly.",
    intro: "The provider logos below are displayed as partner or provider brands represented in the existing Sohal Insurance website. A logo is not a guarantee that a specific product is available or that every provider relationship is current.",
    sections: [
      { heading: "Confirm a product before applying", body: "Ask us to confirm the current provider and product for your enquiry. Check the insurer's official policy documents and verify any intermediary's authorisation directly." },
    ],
  },
  {
    path: "/faq",
    title: "Frequently Asked Questions",
    description: "Answers about Sohal Insurance services, location, contact options, renewals and common insurance terms.",
    intro: "These short answers explain how to contact Sohal Insurance and what to check when discussing an insurance enquiry. Policy terms always depend on the insurer's documents.",
    directAnswerHeading: "What should you know before making an insurance enquiry?",
    directAnswer: "Sohal Insurance offers consultancy and facilitation from Hajipur. We can help you frame questions and identify information to review, while insurers decide products, eligibility, policy wording, premiums and claims. Use the official provider documents to confirm details before applying or paying.",
    sections: [],
  },
  {
    path: "/blog",
    title: "Insurance Guides and Articles",
    description: "Practical, general guides to vehicle insurance documents, renewals and policy cover from Sohal Insurance.",
    intro: "Use these general guides to prepare questions for an insurer. They are educational, not a substitute for policy wording, legal advice or an insurer's instructions.",
    sections: [
      { heading: "Documents to prepare for a vehicle insurance enquiry", body: "A vehicle registration certificate and current policy schedule can help identify the vehicle and its cover period. The insurer may request additional information depending on the product and application. Share documents only through verified channels.", slug: "vehicle-insurance-documents" },
      { heading: "A careful insurance renewal checklist", body: "Check the expiry and new start dates, insured details, limits, exclusions, deductibles, add-ons and premium. Confirm any changes with the insurer and use its verified payment route. A quote or conversation does not extend cover.", slug: "insurance-renewal-checklist" },
      { heading: "Third-party and comprehensive motor cover", body: "Third-party cover addresses defined liabilities to other people or property. Comprehensive motor policies commonly include third-party liability and own-damage cover, but coverage depends on the issued policy, exclusions and conditions. Compare the actual wording.", slug: "third-party-vs-comprehensive" },
    ],
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy",
    metaTitle: "Privacy Policy | Sohal Insurance",
    description: "Read how Sohal Insurance handles website enquiries, WhatsApp links and personal information.",
    intro: "This privacy notice explains what information the Sohal Insurance website enquiry flow uses and how you can contact us about it.",
    sections: [
      { heading: "Information and purpose", body: "The enquiry form asks for your name, mobile number, optional email, category and message so we can respond. Do not include Aadhaar, PAN, bank/card or health details." },
      { heading: "Where messages go", body: "Submitting the form opens WhatsApp with a message for you to review. The information is sent to Sohal Insurance only when you press Send. WhatsApp handles messages under its own privacy terms." },
      { heading: "Retention and choices", body: `${siteConfig.privacy.retention} Contact ${siteConfig.ownerName} at ${siteConfig.email} or +91 ${siteConfig.phone} with a privacy request.` },
      { heading: "Third-party services", body: "The map is loaded from Google when you reach the map section. Google may process device and connection information under its own privacy policy. This website does not use advertising or analytics trackers." },
    ],
  },
  {
    path: "/terms-and-conditions",
    title: "Terms and Conditions",
    metaTitle: "Terms and Conditions | Sohal Insurance",
    description: "Terms for using Sohal Insurance website content and making insurance enquiries.",
    intro: "These terms apply to use of the Sohal Insurance website and its enquiry features.",
    sections: [
      { heading: "Information, not a policy contract", body: "Website content is general information to help you make an enquiry. It is not an offer of insurance, a policy schedule, legal advice or a guarantee of coverage, acceptance, price or claim outcome." },
      { heading: "Provider decisions", body: "Sohal Insurance provides consultancy and facilitation and does not underwrite insurance policies. Insurers and other providers determine product availability, eligibility, pricing, terms, claims and service." },
      { heading: "Verify before proceeding", body: "Review the official policy or product documents and verify the provider, payment channel and any intermediary authorisation before signing or paying." },
      { heading: "Website availability", body: "We aim to keep website information useful and current, but content may change and access may occasionally be interrupted. Contact us to confirm information relevant to a current enquiry." },
    ],
  },
  {
    path: "/404",
    title: "Page Not Found",
    description: "This page is not available. Return to Sohal Insurance or contact us for help.",
    robots: "noindex, follow",
    indexable: false,
    intro: "We could not find the page you requested. Visit the homepage or contact Sohal Insurance for help.",
    sections: [],
  },
];

const metaDescriptionDetails = {
  "/": "vehicle, health, life, home, pet, cattle and business insurance enquiries",
  "/vehicle-insurance": "vehicle cover details, policy documents and renewal questions",
  "/car-insurance": "car cover choices, documents and policy renewal details",
  "/bike-insurance": "two-wheeler cover, documents and renewal information",
  "/commercial-vehicle-insurance": "commercial vehicle use, permits and policy terms",
  "/health-insurance": "health policy limits, waiting periods and application questions",
  "/life-insurance": "life policy benefits, eligibility terms and application questions",
  "/travel-insurance": "domestic and international travel cover, baggage loss and medical emergency enquiries",
  "/general-insurance": "vehicle, property and business insurance enquiry guidance",
  "/home-insurance": "home structure, household contents and property policy details",
  "/shop-insurance": "shop property, stock and business activity insurance questions",
  "/business-insurance": "business premises, assets and policy conditions",
  "/personal-accident-insurance": "personal accident benefits, exclusions and claim conditions",
  "/pet-insurance": "pet cover availability and insurer requirements by animal and location",
  "/cattle-insurance": "cattle insurance availability, identification and policy conditions",
  "/insurance-renewal": "insurance renewal dates, policy changes and next steps",
  "/mutual-fund-consultation": "mutual fund enquiries and information from official scheme sources",
  "/rto-consultation": "vehicle document processes and relevant transport authority information",
  "/about": "owner, Hajipur address, service categories and local enquiry assistance",
  "/contact": "phone, WhatsApp and directions for the Hajipur office",
  "/services": "available enquiry categories and links to detailed service pages",
  "/areas-we-serve": "insurance enquiries in Hajipur, Mukerian, Talwara and Dasuya",
  "/pan-india-insurance-support": "phone enquiries, safe document sharing and insurer process limits",
  "/partners": "provider brands shown on the site and how to verify current options",
  "/faq": "answers about contacts, documents, policy terms and service availability",
  "/blog": "general guidance on documents, policy renewals and cover terms",
  "/privacy-policy": "how website enquiries are handled and which information not to share",
  "/terms-and-conditions": "website enquiry guidance, provider decisions and user responsibilities",
  "/404": "pages for service details, contacts and enquiries",
};

function makeMetaTitle(page) {
  if (page.path === "/404") return "Page Not Found | Sohal Insurance";
  if (page.path === "/areas-we-serve") return "Insurance Help in Hajipur & Nearby Punjab | Sohal Insurance";
  if (page.path === "/pan-india-insurance-support") return "Pan India Insurance Support | Sohal Insurance";
  if (page.path === "/") return page.title;
  const localizedTitle = `${page.title} in Hajipur, Punjab | ${siteConfig.businessName}`;
  if (localizedTitle.length > 60 && servicePages.some((service) => service.path === page.path)) {
    return `${page.title} Hajipur | ${siteConfig.businessName}`;
  }
  if (localizedTitle.length >= 30 && localizedTitle.length <= 60) return localizedTitle;
  return `${page.title} | ${siteConfig.businessName}`;
}

function makeMetaDescription(page) {
  if (page.metaDescription) return page.metaDescription;
  const detail = metaDescriptionDetails[page.path];
  if (!detail) throw new Error(`Missing meta description detail for ${page.path}`);
  return `${siteConfig.businessName} in Hajipur, Punjab: ${detail}. Call or WhatsApp us to discuss your enquiry.`;
}

export const sitePages = [
  {
    path: "/",
    title: "Sohal Insurance | Insurance Guidance in Hajipur, Punjab",
    metaTitle: "Sohal Insurance | Insurance Consultant in Hajipur, Punjab",
    metaDescription: "Sohal Insurance is an insurance consultant in Hajipur, Punjab. We assist enquiries from Mukerian, Talwara and Dasuya. Call +91 9814505034 to discuss options.",
    description: "Sohal Insurance provides vehicle, health, life, home and business insurance guidance in Hajipur, Mukerian, Talwara and Dasuya, Punjab. Call +91 9814505034.",
    intro: "",
    sections: [],
  },
  ...corePages,
  ...servicePages,
].map((page) => {
  const isServicePage = servicePages.some((service) => service.path === page.path);
  return {
    ...page,
    ...(serviceContent[page.path] || {}),
    metaTitle: page.metaTitle || makeMetaTitle(page),
    metaDescription: page.metaDescription || makeMetaDescription(page),
    canonical: `${siteConfig.website}${page.path === "/" ? "/" : page.path}`,
    image: `${siteConfig.website}${siteConfig.ogImage}`,
    lastReviewed: isServicePage ? import.meta.env.SOHAL_BUILD_DATE : undefined,
    robots: page.robots || (page.status === "pending-verification" ? "noindex, follow" : "index, follow, max-image-preview:large"),
    indexable: page.indexable !== false && page.status !== "pending-verification",
  };
});

export function getPage(pathname = "/") {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  return sitePages.find((page) => page.path === normalizedPath) || sitePages.find((page) => page.path === "/404");
}
