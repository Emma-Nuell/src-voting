/* eslint-disable no-unused-vars */
import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Crown,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  CheckCircle2,
  Users,
} from "lucide-react";
import {
  useCategories,
  useCastVote,
  hasVotedForCategory,
  markCategoryAsVoted,
} from "../hooks/useVote";
import NomineeCard from "../components/NomineeCard";
import LiveResults from "../components/LiveResults";
import Loader from "../components/Loader";

const VotingPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, isLoading } = useCategories();
  const castVoteMutation = useCastVote();
  const categories = useMemo(() => data?.data || [], [data]);

  // Currently selected category — driven by URL param or manual navigation
  const [selectedIndex, setSelectedIndex] = useState(() => {
    // Lazy initializer doesn't help with async categories, but sets a safe default
    return 0;
  });

  // Derive index from URL slug whenever categories or searchParams change
  const resolvedIndex = useMemo(() => {
    if (categories.length === 0) return selectedIndex;
    const slugParam = searchParams.get("category");
    if (slugParam) {
      const idx = categories.findIndex((c) => c.slug === slugParam);
      if (idx !== -1) return idx;
    }
    // Clamp to valid range in case categories shrunk
    return Math.min(selectedIndex, categories.length - 1);
  }, [categories, searchParams, selectedIndex]);

  // Toggle for live results — set to false to hide by default, easy to toggle
  const [showResults, setShowResults] = useState(false);

  // Derive voted categories from localStorage (recomputed when categories change)
  const [votedCategoriesExtra, setVotedCategoriesExtra] = useState({});
  const votedCategories = useMemo(() => {
    const voted = {};
    categories.forEach((cat) => {
      if (hasVotedForCategory(cat._id)) {
        voted[cat._id] = true;
      }
    });
    return { ...voted, ...votedCategoriesExtra };
  }, [categories, votedCategoriesExtra]);

  const selectedCategory = categories[resolvedIndex];

  const handleVote = (nomineeId) => {
    if (!selectedCategory || votedCategories[selectedCategory._id]) return;

    castVoteMutation.mutate(
      { categoryId: selectedCategory._id, nomineeId },
      {
        onSuccess: () => {
          markCategoryAsVoted(selectedCategory._id);
          setVotedCategoriesExtra((prev) => ({
            ...prev,
            [selectedCategory._id]: true,
          }));
        },
      }
    );
  };

  const navigateCategory = (direction) => {
    setSelectedIndex((prev) => {
      const next = prev + direction;
      if (next < 0) return categories.length - 1;
      if (next >= categories.length) return 0;
      return next;
    });
  };

  const votedCount = Object.keys(votedCategories).length;
  const maxVotes = selectedCategory
    ? Math.max(...selectedCategory.nominees.map((n) => n.voteCount), 1)
    : 1;

  if (isLoading) {
    return (
      <div className="page-container" style={{ paddingTop: "100px" }}>
        <Loader />
      </div>
    );
  }

  return (
    <div className="page-container" style={{ paddingTop: "90px" }}>
      <div className="content-container" style={{ paddingBottom: "60px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          <h1
            className="font-display gradient-text"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              fontWeight: 700,
              marginBottom: "8px",
            }}
          >
            Cast Your Vote
          </h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
            Select a category and vote for your favorite nominee
          </p>

          {/* Progress */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              marginTop: "16px",
              color: "var(--color-text-dim)",
              fontSize: "0.85rem",
            }}
          >
            <CheckCircle2 size={16} color="#d4af37" />
            <span>
              <span style={{ color: "var(--color-gold)", fontWeight: 600 }}>
                {votedCount}
              </span>{" "}
              / {categories.length} categories voted
            </span>
          </div>
        </motion.div>

        {/* Main layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "280px 1fr",
            gap: "30px",
            alignItems: "start",
          }}
          className="voting-layout"
        >
          {/* ===== SIDEBAR — Category List ===== */}
          <div
            className="voting-sidebar"
            style={{
              background: "var(--color-bg-elevated)",
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--color-border)",
              overflow: "hidden",
              position: "sticky",
              top: "90px",
            }}
          >
            <div
              style={{
                padding: "16px 20px",
                borderBottom: "1px solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "var(--color-gold)",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
              }}
            >
              <Users size={14} />
              Categories
            </div>

            <div
              style={{
                maxHeight: "calc(100vh - 220px)",
                overflowY: "auto",
              }}
            >
              {categories.map((cat, i) => (
                <button
                  key={cat._id}
                  onClick={() => setSelectedIndex(i)}
                  style={{
                    width: "100%",
                    padding: "12px 20px",
                    background:
                      i === resolvedIndex
                        ? "rgba(212, 175, 55, 0.1)"
                        : "transparent",
                    border: "none",
                    borderLeft:
                      i === resolvedIndex
                        ? "3px solid #d4af37"
                        : "3px solid transparent",
                    color:
                      i === resolvedIndex
                        ? "var(--color-gold)"
                        : "var(--color-text-muted)",
                    fontSize: "0.85rem",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {cat.name}
                  </span>
                  {votedCategories[cat._id] && (
                    <CheckCircle2
                      size={14}
                      color="#d4af37"
                      style={{ flexShrink: 0 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* ===== MAIN CONTENT — Nominees ===== */}
          <div>
            {selectedCategory && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCategory._id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Category header */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "24px",
                      flexWrap: "wrap",
                      gap: "16px",
                    }}
                  >
                    <div>
                      <h2
                        className="font-display"
                        style={{
                          fontSize: "1.5rem",
                          fontWeight: 700,
                          color: "var(--color-champagne)",
                          marginBottom: "4px",
                        }}
                      >
                        {selectedCategory.name}
                      </h2>
                      <p
                        style={{
                          color: "var(--color-text-dim)",
                          fontSize: "0.85rem",
                        }}
                      >
                        {selectedCategory.nominees.length} nominees
                        {votedCategories[selectedCategory._id] && (
                          <span
                            style={{
                              color: "var(--color-gold)",
                              marginLeft: "8px",
                            }}
                          >
                            • You've voted
                          </span>
                        )}
                      </p>
                    </div>

                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      {/* Toggle results */}
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowResults(!showResults)}
                        className="btn-outline btn-sm"
                        style={{
                          fontSize: "0.8rem",
                          padding: "6px 14px",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        {showResults ? <EyeOff size={14} /> : <Eye size={14} />}
                        {showResults ? "Hide Results" : "Show Results"}
                      </motion.button>

                      {/* Prev / Next */}
                      <div style={{ display: "flex", gap: "4px" }}>
                        <button
                          onClick={() => navigateCategory(-1)}
                          style={{
                            width: "36px",
                            height: "36px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: "var(--radius-sm)",
                            background: "var(--color-bg-card)",
                            border: "1px solid var(--color-border)",
                            color: "var(--color-text-muted)",
                            transition: "all 0.2s",
                          }}
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          onClick={() => navigateCategory(1)}
                          style={{
                            width: "36px",
                            height: "36px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: "var(--radius-sm)",
                            background: "var(--color-bg-card)",
                            border: "1px solid var(--color-border)",
                            color: "var(--color-text-muted)",
                            transition: "all 0.2s",
                          }}
                        >
                          <ChevronRight size={18} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Category image */}
                  {selectedCategory.image && (
                    <div
                      style={{
                        width: "100%",
                        height: "200px",
                        borderRadius: "var(--radius-lg)",
                        overflow: "hidden",
                        marginBottom: "24px",
                        position: "relative",
                      }}
                    >
                      <img
                        src={selectedCategory.image}
                        alt={selectedCategory.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(to top, rgba(10,10,10,0.8) 0%, transparent 50%)",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          bottom: "16px",
                          left: "20px",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <Crown size={18} color="#d4af37" />
                        <span
                          className="font-display"
                          style={{
                            color: "var(--color-champagne)",
                            fontSize: "1.1rem",
                            fontWeight: 600,
                          }}
                        >
                          {selectedCategory.name}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Nominee list */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    {selectedCategory.nominees.map((nominee, i) => (
                      <NomineeCard
                        key={nominee._id}
                        nominee={nominee}
                        index={i}
                        hasVoted={!!votedCategories[selectedCategory._id]}
                        onVote={handleVote}
                        isVoting={castVoteMutation.isPending}
                        showResults={showResults}
                        maxVotes={maxVotes}
                      />
                    ))}
                  </div>

                  {/* Live results panel */}
                  {showResults && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{ marginTop: "24px" }}
                    >
                      <LiveResults nominees={selectedCategory.nominees} />
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>

      {/* ===== MOBILE CATEGORY NAV ===== */}
      <div
        className="mobile-category-nav"
        style={{
          display: "none",
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          background: "rgba(10, 10, 10, 0.95)",
          backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(212, 175, 55, 0.15)",
          padding: "12px 16px",
          zIndex: 50,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <button
            onClick={() => navigateCategory(-1)}
            className="btn-outline btn-sm"
            style={{ padding: "8px 12px" }}
          >
            <ChevronLeft size={16} />
          </button>

          <div style={{ textAlign: "center", flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: "0.8rem",
                color: "var(--color-gold)",
                fontWeight: 600,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {selectedCategory?.name}
            </div>
            <div style={{ fontSize: "0.7rem", color: "var(--color-text-dim)" }}>
              {resolvedIndex + 1} / {categories.length}
            </div>
          </div>

          <button
            onClick={() => navigateCategory(1)}
            className="btn-outline btn-sm"
            style={{ padding: "8px 12px" }}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .voting-layout {
            grid-template-columns: 1fr !important;
          }
          .voting-sidebar {
            display: none !important;
          }
          .mobile-category-nav {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
};

export default VotingPage;
