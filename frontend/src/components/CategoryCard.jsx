// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Users } from "lucide-react";

const CategoryCard = ({ category, index, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      style={{
        cursor: "pointer",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        border: "1px solid rgba(212, 175, 55, 0.15)",
        background: "var(--color-bg-card)",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(212, 175, 55, 0.5)";
        e.currentTarget.style.boxShadow =
          "0 10px 40px rgba(212, 175, 55, 0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(212, 175, 55, 0.15)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Image */}
      {category.image ? (
        <div
          style={{
            width: "100%",
            height: "180px",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <img
            src={category.image}
            alt={category.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.5s ease",
            }}
            onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 60%)",
            }}
          />
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            height: "180px",
            background:
              "linear-gradient(135deg, #1a1a1a 0%, #111 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: "rgba(212, 175, 55, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              className="font-display"
              style={{
                fontSize: "1.5rem",
                color: "#d4af37",
                fontWeight: 700,
              }}
            >
              {category.name.charAt(0)}
            </span>
          </div>
        </div>
      )}

      {/* Content */}
      <div style={{ padding: "20px" }}>
        <h3
          className="font-display"
          style={{
            fontSize: "1rem",
            fontWeight: 600,
            color: "var(--color-champagne)",
            marginBottom: "8px",
            lineHeight: 1.3,
          }}
        >
          {category.name}
        </h3>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            color: "var(--color-text-muted)",
            fontSize: "0.8rem",
          }}
        >
          <Users size={14} />
          <span>
            {category.nominees?.length || 0}{" "}
            {category.nominees?.length === 1 ? "nominee" : "nominees"}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default CategoryCard;
