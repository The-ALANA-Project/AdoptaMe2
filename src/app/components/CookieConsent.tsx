import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Cookie, X } from "lucide-react";

const CONSENT_KEY = "adoptame_cookie_consent";
const GA_ID = "G-T3C0K5GXJK";

function loadGtag() {
  // Prevent double-loading
  if (document.getElementById("gtag-script")) return;

  const script = document.createElement("script");
  script.id = "gtag-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  // @ts-ignore
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: any[]) {
    // @ts-ignore
    window.dataLayer.push(args);
  }
  gtag("js", new Date());
  gtag("config", GA_ID);
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (consent === "accepted") {
      // User already accepted — load GA immediately
      loadGtag();
    } else if (consent === "rejected") {
      // User already rejected — don't show banner, don't load GA
    } else {
      // No choice yet — show the banner after a short delay
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setVisible(false);
    loadGtag();
  };

  const handleReject = () => {
    localStorage.setItem(CONSENT_KEY, "rejected");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6"
      style={{ pointerEvents: "none" }}
    >
      <div
        className="max-w-lg mx-auto sm:mx-4 sm:ml-auto sm:mr-4 bg-background border border-border rounded-2xl shadow-lg p-5 sm:p-6"
        style={{
          pointerEvents: "auto",
          animation: "slideUp 0.4s ease-out",
        }}
      >
        {/* Close button */}
        <button
          onClick={handleReject}
          className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Cerrar"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
            <Cookie className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3
              className="text-foreground mb-1"
              style={{ fontSize: "0.9375rem", fontWeight: 600 }}
            >
              Cookies y privacidad
            </h3>
            <p
              className="text-muted-foreground"
              style={{ fontSize: "0.8125rem", lineHeight: 1.6 }}
            >
              Usamos cookies de Google Analytics para entender como se usa
              AdoptaMe y mejorar la experiencia. No recopilamos datos personales
              con fines comerciales.{" "}
              <Link
                to="/privacidad"
                className="text-primary hover:underline"
                onClick={() => setVisible(false)}
              >
                Politica de privacidad
              </Link>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 justify-end">
          <button
            onClick={handleReject}
            className="px-4 py-2 text-muted-foreground hover:text-foreground transition-colors rounded-xl"
            style={{ fontSize: "0.8125rem", fontWeight: 500 }}
          >
            Rechazar
          </button>
          <button
            onClick={handleAccept}
            className="px-5 py-2 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity"
            style={{ fontSize: "0.8125rem", fontWeight: 500 }}
          >
            Aceptar cookies
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
