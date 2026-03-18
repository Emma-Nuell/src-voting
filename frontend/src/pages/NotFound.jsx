// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Sparkles, Star } from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <section
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* Floating decorations */}
        <motion.div
          animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{
            position: "absolute",
            top: "20%",
            left: "15%",
            opacity: 0.05,
          }}
        >
          <Star size={50} color="#d4af37" />
        </motion.div>

        <motion.div
          animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          style={{
            position: "absolute",
            bottom: "30%",
            right: "15%",
            opacity: 0.05,
          }}
        >
          <Sparkles size={60} color="#d4af37" />
        </motion.div>

        {/* Content */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            textAlign: "center",
            padding: "0 20px",
            maxWidth: "600px",
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1
              className="font-display gradient-text"
              style={{
                fontSize: "clamp(5rem, 15vw, 8rem)",
                fontWeight: 800,
                lineHeight: 1,
                marginBottom: "10px",
              }}
            >
              404
            </h1>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display"
            style={{
              fontSize: "clamp(1.5rem, 5vw, 2rem)",
              color: "var(--color-champagne)",
              marginBottom: "16px",
            }}
          >
            Page Not Found
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontSize: "1.1rem",
              color: "var(--color-text-muted)",
              marginBottom: "40px",
            }}
          >
            The page you are looking for doesn't exist or has been moved.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button
              className="btn-gold"
              onClick={() => navigate("/")}
              style={{ padding: "12px 32px" }}
            >
              <ArrowLeft size={18} />
              Back to Home
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
