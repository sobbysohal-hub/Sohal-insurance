import { useEffect, useState } from "react";
import Home from "./pages/Home";
import "./styles/global.css";
import "./styles/animations.css";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setLeaving(true), 900);
    const removeTimer = window.setTimeout(() => setLoading(false), 1400);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  return (
    <>
      {loading && (
        <div className={`page-loader${leaving ? " leaving" : ""}`} role="status" aria-label="Loading Sohal Insurance">
          <div className="page-loader-content">
            <img src="/images/Sohal-Insurance-Hero-Logo.webp" alt="" />
            <span>SOHAL <strong>INSURANCE</strong></span>
            <div className="page-loader-line"><span /></div>
          </div>
        </div>
      )}
      <Home />
    </>
  );
}
