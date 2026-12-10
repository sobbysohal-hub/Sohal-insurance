const locations = ["Mukerian", "Talwara", "Hajipur", "Dasuya"];

const clusters = [
  { route: "/vehicle-insurance", category: "vehicle insurance", terms: ["vehicle insurance", "vehicle insurance consultant", "vehicle insurance agent", "vehicle insurance renewal", "vehicle insurance documents"] },
  { route: "/car-insurance", category: "car insurance", terms: ["car insurance", "car insurance consultant", "car insurance agent", "car insurance renewal", "car insurance documents"] },
  { route: "/bike-insurance", category: "bike insurance", terms: ["bike insurance", "bike insurance consultant", "bike insurance agent", "bike insurance renewal", "two wheeler insurance"] },
  { route: "/commercial-vehicle-insurance", category: "commercial vehicle insurance", terms: ["commercial vehicle insurance", "commercial vehicle insurance enquiry", "commercial vehicle policy guidance", "commercial vehicle insurance renewal", "goods vehicle insurance enquiry"] },
  { route: "/health-insurance", category: "health insurance", terms: ["health insurance", "health insurance consultant", "health insurance enquiry", "family health insurance options", "health insurance policy guidance"] },
  { route: "/life-insurance", category: "life insurance", terms: ["life insurance", "life insurance consultant", "life insurance enquiry", "life insurance policy guidance", "family life insurance options"] },
  { route: "/general-insurance", category: "general insurance", terms: ["general insurance", "general insurance consultant", "general insurance enquiry", "general insurance policy guidance", "general insurance services"] },
  { route: "/home-insurance", category: "home insurance", terms: ["home insurance", "home insurance enquiry", "home insurance policy guidance", "home property insurance", "home insurance options"] },
  { route: "/shop-insurance", category: "shop insurance", terms: ["shop insurance", "shop insurance enquiry", "shop insurance policy guidance", "retail shop insurance", "shop property insurance"] },
  { route: "/business-insurance", category: "business insurance", terms: ["business insurance", "business insurance enquiry", "business insurance consultant", "business insurance policy guidance", "small business insurance"] },
  { route: "/personal-accident-insurance", category: "personal accident insurance", terms: ["personal accident insurance", "personal accident insurance enquiry", "personal accident policy guidance", "personal accident cover options", "accident insurance consultation"] },
  { route: "/pet-insurance", category: "pet insurance", terms: ["pet insurance", "pet insurance enquiry", "pet insurance availability", "pet insurance policy guidance", "pet cover options"] },
  { route: "/cattle-insurance", category: "cattle insurance", terms: ["cattle insurance", "cattle insurance enquiry", "livestock insurance", "cattle policy availability", "livestock policy guidance"] },
  { route: "/insurance-renewal", category: "insurance renewal", terms: ["insurance renewal", "insurance renewal assistance", "vehicle insurance renewal", "insurance renewal consultation", "policy renewal guidance"] },
  { route: "/mutual-fund-consultation", category: "mutual fund consultation", terms: ["mutual fund consultation", "mutual fund enquiry", "mutual fund information", "SIP information consultation", "mutual fund product information"] },
  { route: "/rto-consultation", category: "RTO consultation", terms: ["RTO consultation", "vehicle documentation assistance", "vehicle registration guidance", "RC transfer process guidance", "driving licence process guidance"] },
];

export const keywordDatabase = clusters.flatMap((cluster) => {
  const terms = cluster.terms.map((term) => term.toLowerCase());
  const broad = cluster.terms.map((term) => ({
    primaryKeyword: term,
    secondaryKeywords: terms.filter((candidate) => candidate !== term.toLowerCase()),
    intent: /how|documents|information|process|guidance/.test(term) ? "informational" : "commercial-investigation",
    category: cluster.category,
    targetLocation: "regional",
    targetRoute: cluster.route,
    researchStatus: "unvalidated-candidate",
  }));
  const local = cluster.terms.flatMap((term) => locations.map((location) => ({
    primaryKeyword: `${term} ${location}`.toLowerCase(),
    secondaryKeywords: terms.filter((candidate) => candidate !== term.toLowerCase()),
    intent: /how|documents|information|process|guidance/.test(term) ? "informational-local" : "local-commercial-investigation",
    category: cluster.category,
    targetLocation: location,
    targetRoute: cluster.route,
    researchStatus: "unvalidated-candidate",
  })));
  return [...broad, ...local];
});

export const keywordResearchNotes = {
  candidateCount: keywordDatabase.length,
  status: "Candidate phrases only; no search volume, competition or ranking data has been claimed.",
  guidance: "Validate phrasing and demand with Search Console, Google Trends or a keyword research tool before publishing. Do not add these phrases to page copy wholesale.",
};
