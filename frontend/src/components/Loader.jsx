// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px",
        minHeight: "300px",
      }}
    >
      {/* Spinning ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          border: "3px solid rgba(212, 175, 55, 0.15)",
          borderTopColor: "#d4af37",
        }}
      />

      {/* Text */}
      <motion.span
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="font-display"
        style={{
          color: "var(--color-gold)",
          fontSize: "0.9rem",
          letterSpacing: "3px",
          textTransform: "uppercase",
        }}
      >
        Loading
      </motion.span>
    </div>
  );
};

export default Loader;
