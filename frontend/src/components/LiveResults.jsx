// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";

const LiveResults = ({ nominees }) => {
  const maxVotes = Math.max(...nominees.map((n) => n.voteCount), 1);

  return (
    <div
      style={{
        padding: "20px",
        background: "var(--color-bg-card)",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--color-border)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "16px",
          color: "var(--color-gold)",
          fontSize: "0.85rem",
          fontWeight: 600,
          letterSpacing: "1px",
          textTransform: "uppercase",
        }}
      >
        <BarChart3 size={16} />
        <span>Live Results</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {nominees
          .slice()
          .sort((a, b) => b.voteCount - a.voteCount)
          .map((nominee, i) => {
            const pct =
              maxVotes > 0
                ? Math.round((nominee.voteCount / maxVotes) * 100)
                : 0;

            return (
              <div key={nominee._id}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "4px",
                    fontSize: "0.8rem",
                  }}
                >
                  <span
                    style={{
                      color:
                        i === 0 ? "var(--color-gold)" : "var(--color-text-muted)",
                      fontWeight: i === 0 ? 600 : 400,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      maxWidth: "70%",
                    }}
                  >
                    {nominee.name}
                  </span>
                  <span
                    style={{
                      color: "var(--color-text-dim)",
                      fontWeight: 600,
                    }}
                  >
                    {nominee.voteCount}
                  </span>
                </div>
                <div
                  style={{
                    height: "4px",
                    background: "var(--color-border)",
                    borderRadius: "4px",
                    overflow: "hidden",
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, ease: "easeOut", delay: i * 0.1 }}
                    style={{
                      height: "100%",
                      background:
                        i === 0
                          ? "linear-gradient(90deg, #d4af37, #f0d060)"
                          : "rgba(212, 175, 55, 0.3)",
                      borderRadius: "4px",
                    }}
                  />
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default LiveResults;
