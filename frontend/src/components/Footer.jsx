import { Crown } from "lucide-react";
import { useLocation } from "react-router-dom";

const Footer = () => {
  const { pathname } = useLocation();
  const hideWatermark = pathname === "/vote" || pathname === "/admin";
  return (
    <>
      <footer
        style={{
          borderTop: "1px solid rgba(212, 175, 55, 0.15)",
          padding: "40px 0",
          background: "rgba(10, 10, 10, 0.9)",
          position: "relative",
        }}
      >
        <div
          className="content-container"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Crown size={20} color="#d4af37" />
            <span
              className="font-display gradient-text"
              style={{ fontSize: "1.1rem", fontWeight: 700, letterSpacing: "2px" }}
            >
              VOGUE AWARDS
            </span>
          </div>

          <p
            style={{
              color: "#666",
              fontSize: "0.85rem",
              letterSpacing: "0.5px",
            }}
          >
            SRC Dinner & Awards Night 2026
          </p>

          <div className="gold-divider" style={{ width: "60px" }} />

          <p
            style={{
              color: "#444",
              fontSize: "0.75rem",
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            Celebrating Excellence
          </p>
        </div>
      {/* mg-k Watermark */}
      {!hideWatermark && (
        <a
          href="#!"
          style={{
            position: "absolute",
            bottom: "3px",
            right: "3px",
            zIndex: 90,
            opacity: 0.25,
            transition: "opacity 0.3s ease",
            pointerEvents: "auto",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.5")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.25")}
          title="Developed by mg-k"
        >
          <img
            src="/mg-k-italic.svg"
            alt="mg-k"
            style={{
              width: "100px",
              height: "auto",
              display: "block",
              filter: "invert(78%) sepia(40%) saturate(600%) hue-rotate(10deg) brightness(90%)",
            }}
          />
        </a>
      )}
      </footer>

    </>
  );
};

export default Footer;
