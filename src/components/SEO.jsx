import { useEffect } from "react";
import { siteConfig } from "../config/siteConfig";
import { faqs } from "../data/faq";
import { servicePages } from "../data/pages";
import {
  highIntentKeywords,
  locationPrimaryKeywords,
  longTailKeywords,
  serviceKeywords,
} from "../data/keywordDatabase";

function getPageKeywords(page) {
  const servicePage = servicePages.find((service) => service.path === page.path);
  const localPages = ["/", "/about", "/contact", "/services", "/areas-we-serve", "/faq"];
  if (!page.indexable || (!servicePage && !localPages.includes(page.path))) return undefined;

  const nearbyAreas = siteConfig.areasServed.filter((area) => area !== "Hajipur");
  const keywords = [
    "insurance consultant in Hajipur",
    "insurance advisor in Hajipur",
    "insurance consultant near Hajipur",
    ...nearbyAreas.map((area) => `insurance enquiry support in ${area}`),
    ...highIntentKeywords,
  ];

  if (["/", "/about", "/contact", "/faq"].includes(page.path)) {
    keywords.push("insurance consultant near me");
    keywords.push(...locationPrimaryKeywords, ...longTailKeywords);
  }
  if (["/services", "/areas-we-serve", "/partners"].includes(page.path)) {
    keywords.push(...locationPrimaryKeywords, ...serviceKeywords);
  }
  if (servicePage) {
    const serviceName = servicePage.title.toLowerCase();
    keywords.push(
      `${serviceName} guidance in Hajipur`,
      `${serviceName} consultation near me`,
      ...nearbyAreas.map((area) => `${serviceName} enquiries from ${area}`),
    );
    const routeLocationTerms = locationPrimaryKeywords.filter((keyword) => (
      serviceName.includes("health") ? keyword.includes("health insurance")
        : serviceName.includes("life") ? keyword.includes("life insurance")
          : serviceName.includes("vehicle") || serviceName.includes("car") || serviceName.includes("bike")
            ? /(?:car|bike|motor|vehicle) insurance/.test(keyword)
            : serviceName.includes("renewal") ? keyword.includes("insurance renewal")
              : serviceName.includes("general") ? keyword.includes("general insurance")
                : true
    ));
    keywords.push(...routeLocationTerms, ...longTailKeywords, ...serviceKeywords);
  }

  return [...new Set(keywords)];
}

function getStructuredData(page) {
  const india = { "@type": "Country", name: "India" };
  const punjab = { "@type": "AdministrativeArea", name: "Punjab", containedInPlace: india };
  const serviceAreas = [
    ...Object.values(siteConfig.serviceAreas).map(({ name }) => ({
      "@type": "City",
      name,
      containedInPlace: punjab,
    })),
    ...(siteConfig.panIndia.enabled ? [india] : []),
  ];
  const listedServices = servicePages.filter((service) => service.status !== "pending-verification");
  const business = {
    "@type": "InsuranceAgency",
    "@id": `${siteConfig.website}/#business`,
    name: siteConfig.businessName,
    alternateName: siteConfig.businessName,
    description: `${siteConfig.businessName} provides insurance consultancy and facilitation from Hajipur, Punjab. Insurers determine product availability, eligibility, premiums, policy terms and claims.`,
    url: siteConfig.website,
    telephone: siteConfig.phoneLink,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneLink,
      email: siteConfig.email,
      contactType: "customer support",
    },
    knowsAbout: listedServices.map((service) => service.title),
    image: `${siteConfig.website}/images/awards/03_office_interior-800-v1.webp`,
    logo: `${siteConfig.website}/images/Sohal-Insurance-Hero-Logo.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Main GT Road",
      addressLocality: "Hajipur",
      addressRegion: "Punjab",
      postalCode: "144221",
      addressCountry: "IN",
    },
    founder: { "@type": "Person", name: siteConfig.ownerName, jobTitle: "Insurance Consultant" },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.googleMaps.latitude,
      longitude: siteConfig.googleMaps.longitude,
    },
    hasMap: siteConfig.googleMaps.url,
    areaServed: serviceAreas,
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    sameAs: [
      siteConfig.googleMaps.url,
      siteConfig.socialLinks.instagram,
      siteConfig.socialLinks.facebook,
      siteConfig.socialLinks.youtube,
    ].filter(Boolean),
    ...(siteConfig.businessHours ? {
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "https://schema.org/Monday",
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday",
            "https://schema.org/Saturday",
          ],
          opens: "09:00",
          closes: "18:00",
        },
      ],
    } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Insurance and consultation enquiry categories",
      itemListElement: listedServices.map((service) => ({
        "@type": "OfferCatalog",
        name: service.title,
        url: `${siteConfig.website}${service.path}`,
      })),
    },
  };
  const pageKeywords = getPageKeywords(page);
  const pageData = {
    "@type": page.path === "/contact" ? "ContactPage" : page.path === "/about" ? "AboutPage" : "WebPage",
    "@id": `${page.canonical}#webpage`,
    url: page.canonical,
    name: page.metaTitle || page.title,
    description: page.metaDescription || page.description,
    ...(pageKeywords ? { keywords: pageKeywords } : {}),
    ...(page.lastReviewed ? { dateModified: page.lastReviewed } : {}),
    isPartOf: { "@id": `${siteConfig.website}/#website` },
    about: { "@id": `${siteConfig.website}/#business` },
  };
  const breadcrumbs = [
    { name: "Home", path: "/" },
    ...(page.path !== "/" && servicePages.some((service) => service.path === page.path)
      ? [{ name: "Services", path: "/services" }]
      : []),
    ...(page.path !== "/" ? [{ name: page.title, path: page.path }] : []),
  ];
  const graph = [
    { "@type": "WebSite", "@id": `${siteConfig.website}/#website`, url: siteConfig.website, name: siteConfig.businessName },
    business,
    pageData,
  ];

  if (page.path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map(({ name, path }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: `${siteConfig.website}${path === "/" ? "/" : path}`,
      })),
    });
  }

  if (
    servicePages.some((service) => service.path === page.path)
    || ["/areas-we-serve", "/pan-india-insurance-support"].includes(page.path)
  ) {
    graph.push({
      "@type": "Service",
      name: page.title,
      description: page.metaDescription || page.description,
      provider: { "@id": `${siteConfig.website}/#business` },
      areaServed: serviceAreas,
    });
  }

  if (page.path === "/faq" || page.questions) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: (page.path === "/faq" ? faqs : page.questions).map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }
  return { "@context": siteConfig.schemaUrl, "@graph": graph };
}

export default function SEO({ page }) {
  useEffect(() => {
    document.title = page.metaTitle || page.title;
    const setMeta = (selector, attribute, value) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        document.head.append(element);
      }
      element.setAttribute(attribute, value);
    };
    const setLink = (rel, href) => {
      let element = document.head.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement("link");
        element.rel = rel;
        document.head.append(element);
      }
      element.href = href;
    };
    setMeta('meta[name="description"]', "content", page.metaDescription || page.description);
    setMeta('meta[name="robots"]', "content", page.robots);
    setMeta('meta[property="og:title"]', "content", page.metaTitle || page.title);
    setMeta('meta[property="og:description"]', "content", page.metaDescription || page.description);
    setMeta('meta[property="og:url"]', "content", page.canonical);
    setMeta('meta[property="og:image"]', "content", page.image);
    setMeta('meta[property="og:image:alt"]', "content", "Sohal Insurance, Hajipur, Punjab");
    setMeta('meta[name="twitter:title"]', "content", page.metaTitle || page.title);
    setMeta('meta[name="twitter:description"]', "content", page.metaDescription || page.description);
    setMeta('meta[name="twitter:image"]', "content", page.image);
    setMeta('meta[name="twitter:image:alt"]', "content", "Sohal Insurance, Hajipur, Punjab");
    setLink("canonical", page.canonical);
    for (const [name, content] of Object.entries({
      google: siteConfig.seo.googleVerification,
      bing: siteConfig.seo.bingVerification,
    })) {
      const selector = `meta[name="${name}-site-verification"]`;
      const element = document.head.querySelector(selector);
      if (content) setMeta(selector, "content", content);
      else element?.remove();
    }
  }, [page]);

  const structuredData = JSON.stringify(getStructuredData(page)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />;
}
