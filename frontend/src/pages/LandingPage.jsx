// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Crown, ArrowRight, Sparkles, Star } from "lucide-react";
import { useCategories } from "../hooks/useVote";
import CategoryCard from "../components/CategoryCard";
import Loader from "../components/Loader";
import dinnerPoster from "../assets/SRC DINNER POSTER-FORMAL.jpg";

const LandingPage = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useCategories();
  const categories = data?.data || [];

  return (
    <div className="page-container">
      {/* ===== HERO SECTION ===== */}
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
            filter: "brightness(0.25)",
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

        {/* Bottom gradient */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "200px",
            background:
              "linear-gradient(to top, var(--color-bg) 0%, transparent 100%)",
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

        {/* Hero content */}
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
              <Sparkles size={12} style={{ marginRight: "6px" }} />
              ABUAD 2026
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display"
            style={{
              fontSize: "clamp(2.5rem, 8vw, 5rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: "20px",
            }}
          >
            <span className="gradient-text">VOGUE</span>
            <br />
            <span style={{ color: "var(--color-champagne)", fontSize: "0.6em" }}>
              AWARDS
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              fontSize: "1.1rem",
              color: "var(--color-text-muted)",
              maxWidth: "500px",
              margin: "0 auto 36px",
              lineHeight: 1.7,
            }}
          >
            Cast your vote for the most outstanding nominees at the
            Dinner & Awards Night. Your voice matters.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-gold"
              onClick={() => navigate("/vote")}
              style={{ fontSize: "1rem", padding: "14px 36px" }}
            >
              <Crown size={18} />
              Vote Now
              <ArrowRight size={18} />
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "40px",
              marginTop: "60px",
            }}
          >
            {[
              { num: categories.length || "20", label: "Categories" },
              {
                num:
                  categories.reduce(
                    (sum, c) => sum + (c.nominees?.length || 0),
                    0
                  ) || "130+",
                label: "Nominees",
              },
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div
                  className="font-display gradient-text"
                  style={{ fontSize: "2rem", fontWeight: 700 }}
                >
                  {stat.num}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--color-text-dim)",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    marginTop: "4px",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== CATEGORIES SECTION ===== */}
      <section style={{ padding: "80px 0 100px" }}>
        <div className="content-container">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "60px" }}
          >
            <span
              className="badge-gold"
              style={{ marginBottom: "16px", display: "inline-flex" }}
            >
              CATEGORIES
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                fontWeight: 700,
                color: "var(--color-champagne)",
                marginTop: "12px",
              }}
            >
              Choose Your Favorites
            </h2>
            <p
              style={{
                color: "var(--color-text-muted)",
                marginTop: "12px",
                fontSize: "0.95rem",
              }}
            >
              Explore all categories and cast your votes
            </p>
          </motion.div>

          {/* Category grid */}
          {isLoading ? (
            <Loader />
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "24px",
              }}
            >
              {categories.map((cat, i) => (
                <CategoryCard
                  key={cat._id}
                  category={cat}
                  index={i}
                  onClick={() => navigate(`/vote?category=${cat.slug}`)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
