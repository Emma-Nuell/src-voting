// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Check, Vote } from "lucide-react";

const NomineeCard = ({
  nominee,
  index,
  hasVoted,
  onVote,
  isVoting,
  showResults,
  maxVotes,
}) => {
  const percentage =
    maxVotes > 0 ? Math.round((nominee.voteCount / maxVotes) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "10px",
        padding: "12px 14px",
        background: hasVoted
          ? "rgba(212, 175, 55, 0.06)"
          : "var(--color-bg-card)",
        border: `1px solid ${
          hasVoted ? "rgba(212, 175, 55, 0.3)" : "var(--color-border)"
        }`,
        borderRadius: "var(--radius-md)",
        transition: "all 0.3s ease",
        position: "relative",
        overflow: "hidden",
        maxWidth: "100%",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Results bar (background) */}
      {showResults && (
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut", delay: index * 0.1 }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            bottom: 0,
            background:
              "linear-gradient(90deg, rgba(212, 175, 55, 0.08), rgba(212, 175, 55, 0.03))",
            borderRadius: "var(--radius-md)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Left section */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          flex: 1,
          zIndex: 1,
          minWidth: 0,
          overflow: "hidden",
        }}
      >
        {/* Number */}
        <span
          className="font-display"
          style={{
            fontSize: "0.85rem",
            color: "var(--color-text-dim)",
            minWidth: "24px",
            fontWeight: 600,
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Name */}
        <span
          style={{
            fontSize: "0.95rem",
            fontWeight: 500,
            color: hasVoted ? "var(--color-gold)" : "var(--color-text)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            maxWidth: "150px",
          }}
        >
          {nominee.name}
        </span>
      </div>

      {/* Right section */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          zIndex: 1,
          flexShrink: 0,
        }}
      >
        {/* Vote count */}
        {showResults && (
          <span
            style={{
              fontSize: "0.8rem",
              color: "var(--color-gold)",
              fontWeight: 600,
              minWidth: "40px",
              textAlign: "right",
            }}
          >
            {nominee.voteCount}
          </span>
        )}

        {/* Vote button */}
        {hasVoted ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 14px",
              background: "rgba(212, 175, 55, 0.15)",
              borderRadius: "var(--radius-sm)",
              color: "var(--color-gold)",
              fontSize: "0.8rem",
              fontWeight: 600,
            }}
          >
            <Check size={14} />
            <span>Voted</span>
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onVote(nominee._id)}
            disabled={isVoting}
            className="btn-gold btn-sm"
            style={{
              fontSize: "0.8rem",
              padding: "6px 14px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Vote size={14} />
            <span>Vote</span>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default NomineeCard;
