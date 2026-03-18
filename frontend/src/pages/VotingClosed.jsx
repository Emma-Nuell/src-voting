// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Sparkles, Star, Award } from "lucide-react";
import dinnerPoster from "../assets/SRC DINNER POSTER-FORMAL.jpg";

const VotingClosed = () => {
  return (
    <div className="page-container">
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* Background image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${dinnerPoster})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.3)",
          }}
        />

        {/* Gold vignette overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, transparent 30%, rgba(10,10,10,0.95) 80%)",
          }}
        />

        {/* Floating decorations */}
        <motion.div
          animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{
            position: "absolute",
            top: "15%",
            left: "10%",
            opacity: 0.1,
          }}
        >
          <Star size={60} color="#d4af37" />
        </motion.div>

        <motion.div
          animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          style={{
            position: "absolute",
            bottom: "25%",
            right: "8%",
            opacity: 0.08,
          }}
        >
          <Sparkles size={80} color="#d4af37" />
        </motion.div>

        {/* Content */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            textAlign: "center",
            padding: "0 20px",
            maxWidth: "700px",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="badge-gold" style={{ marginBottom: "24px", display: "inline-flex" }}>
              <Award size={14} style={{ marginRight: "6px" }} />
              VOTING CLOSED
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display"
            style={{
              fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: "20px",
            }}
          >
            <span className="gradient-text">Thank You</span>
            <br />
            <span style={{ color: "var(--color-champagne)", fontSize: "0.5em" }}>
              FOR YOUR PARTICIPATION
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              fontSize: "1.1rem",
              color: "var(--color-text-muted)",
              maxWidth: "550px",
              margin: "0 auto 36px",
              lineHeight: 1.7,
            }}
          >
            The polls are now officially closed. We appreciate everyone who took
            the time to cast their votes. The winners will be announced live at the{" "}
            <span className="text-gold" style={{ fontWeight: 600 }}>SRC Dinner & Awards Night</span>.
            We look forward to celebrating with you!
          </motion.p>
        </div>
      </section>
    </div>
  );
};

export default VotingClosed;
