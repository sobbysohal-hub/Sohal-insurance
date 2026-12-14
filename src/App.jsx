import { useEffect, useState } from "react";
import Home from "./pages/Home";
import ContentPage from "./pages/ContentPage";
import ErrorBoundary from "./components/ErrorBoundary";
import SEO from "./components/SEO";
import { siteConfig, getWhatsAppUrl } from "./config/siteConfig";
import { getPage } from "./data/pages";
import "./styles/global.css";
import "./styles/animations.css";
import "./styles/content-pages.css";

export default function App({ initialPath } = {}) {
  const [currentPath, setCurrentPath] = useState(() => (
    initialPath ?? (typeof window !== "undefined" ? window.location.pathname : "/")
  ));
  const isHome = currentPath === "/";
  const page = getPage(currentPath);

  useEffect(() => {
    const updatePath = () => setCurrentPath(window.location.pathname);
    window.addEventListener("popstate", updatePath);
    return () => window.removeEventListener("popstate", updatePath);
  }, []);

  return (
    <>
      <SEO page={page} />
      <ErrorBoundary>{isHome ? <Home /> : <ContentPage page={page} />}</ErrorBoundary>
      <MobileContactBar key={currentPath} currentPath={currentPath} />
    </>
  );
}

function MobileContactBar({ currentPath }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll(".contact-form-wrap, #privacy");
    if (!targets.length || !("IntersectionObserver" in window)) return undefined;

    const visibleTargets = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleTargets.add(entry.target);
        else visibleTargets.delete(entry.target);
      });
      setHidden(visibleTargets.size > 0);
    }, { threshold: 0.01 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={`mobile-contact-bar${hidden ? " is-hidden" : ""}`} aria-label="Contact Sohal Insurance">
      <a href={`tel:${siteConfig.phoneLink}`}>Call</a>
      <a href={getWhatsAppUrl(currentPath === "/travel-insurance"
        ? "Hello Sohal Insurance, I would like to know more about Travel Insurance. Please guide me regarding available plans, coverage, premium and required documents."
        : "Hello Sohal Insurance, I would like to discuss an enquiry.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </nav>
  );
}
