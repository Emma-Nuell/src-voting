import { Link, useLocation } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Crown, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "/vote", label: "Vote Now" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "rgba(10, 10, 10, 0.8)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(212, 175, 55, 0.15)",
      }}
    >
      <div
        className="content-container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "70px",
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <Crown size={28} color="#d4af37" />
          <span
            className="font-display gradient-text"
            style={{
              fontSize: "1.4rem",
              fontWeight: 700,
              letterSpacing: "2px",
            }}
          >
            VOGUE
          </span>
        </Link>

        {/* Desktop Links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
          }}
          className="nav-desktop"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                fontSize: "0.9rem",
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color:
                  location.pathname === link.to
                    ? "#d4af37"
                    : "#888",
                transition: "color 0.3s ease",
                position: "relative",
              }}
            >
              {link.label}
              {location.pathname === link.to && (
                <motion.div
                  layoutId="nav-indicator"
                  style={{
                    position: "absolute",
                    bottom: "-6px",
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: "linear-gradient(90deg, #d4af37, #f0d060)",
                    borderRadius: "2px",
                  }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="nav-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: "none",
            background: "none",
            color: "#d4af37",
            padding: "8px",
          }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="nav-mobile-menu"
          style={{
            display: "none",
            flexDirection: "column",
            gap: "16px",
            padding: "20px",
            borderTop: "1px solid rgba(212, 175, 55, 0.1)",
          }}
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              style={{
                fontSize: "1rem",
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color:
                  location.pathname === link.to
                    ? "#d4af37"
                    : "#888",
                padding: "8px 0",
              }}
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: block !important; }
          .nav-mobile-menu { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  );
};

export default Navbar;
