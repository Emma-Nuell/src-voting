import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  LayoutDashboard,
  TrendingUp,
  Trophy,
  LogOut,
  ToggleLeft,
  ToggleRight,
  Save,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  useAdminLogin,
  useDashboard,
  useUpdateVote,
  useToggleCategory,
  isAdminAuthenticated,
  adminLogout,
} from "../hooks/useAdmin";
import Loader from "../components/Loader";

const AdminPage = () => {
  const [isAuth, setIsAuth] = useState(isAdminAuthenticated());
  const [password, setPassword] = useState("");
  const loginMutation = useAdminLogin();

  const handleLogin = (e) => {
    e.preventDefault();
    loginMutation.mutate(password, {
      onSuccess: () => setIsAuth(true),
    });
  };

  const handleLogout = () => {
    adminLogout();
    setIsAuth(false);
  };

  if (!isAuth) {
    return <LoginView password={password} setPassword={setPassword} onSubmit={handleLogin} isLoading={loginMutation.isPending} />;
  }

  return <DashboardView onLogout={handleLogout} />;
};

// ===== LOGIN VIEW =====
const LoginView = ({ password, setPassword, onSubmit, isLoading }) => (
  <div
    className="page-container"
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      padding: "20px",
    }}
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{
        width: "100%",
        maxWidth: "400px",
        padding: "40px",
        background: "var(--color-bg-elevated)",
        borderRadius: "var(--radius-xl)",
        border: "1px solid var(--color-border-gold)",
        textAlign: "center",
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
          margin: "0 auto 24px",
        }}
      >
        <Lock size={24} color="#d4af37" />
      </div>

      <h1
        className="font-display gradient-text"
        style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: "8px" }}
      >
        Admin Access
      </h1>
      <p
        style={{
          color: "var(--color-text-muted)",
          fontSize: "0.9rem",
          marginBottom: "32px",
        }}
      >
        Enter the admin password to continue
      </p>

      <form onSubmit={onSubmit}>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          className="input-dark"
          style={{ marginBottom: "16px", textAlign: "center" }}
        />
        <button
          type="submit"
          className="btn-gold"
          disabled={isLoading || !password}
          style={{ width: "100%" }}
        >
          {isLoading ? "Authenticating..." : "Enter"}
        </button>
      </form>
    </motion.div>
  </div>
);

// ===== DASHBOARD VIEW =====
const DashboardView = ({ onLogout }) => {
  const { data, isLoading } = useDashboard();
  const updateVoteMutation = useUpdateVote();
  const toggleCategoryMutation = useToggleCategory();
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [editValues, setEditValues] = useState({});

  if (isLoading) {
    return (
      <div className="page-container" style={{ paddingTop: "100px" }}>
        <Loader />
      </div>
    );
  }

  const dashboard = data?.data;
  const categories = dashboard?.categories || [];

  const handleSaveVote = (categoryId, nomineeId) => {
    const key = `${categoryId}_${nomineeId}`;
    const val = editValues[key];
    if (val === undefined) return;

    updateVoteMutation.mutate({
      categoryId,
      nomineeId,
      voteCount: Number(val),
    });
  };

  return (
    <div className="page-container" style={{ paddingTop: "90px" }}>
      <div className="content-container" style={{ paddingBottom: "60px" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "40px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <h1
              className="font-display gradient-text"
              style={{ fontSize: "2rem", fontWeight: 700 }}
            >
              Admin Dashboard
            </h1>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
              Manage votes and categories
            </p>
          </div>
          <button
            onClick={onLogout}
            className="btn-outline btn-sm"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              color: "var(--color-danger)",
              borderColor: "var(--color-danger)",
            }}
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>

        {/* Stats cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            marginBottom: "40px",
          }}
        >
          {[
            {
              icon: <TrendingUp size={20} />,
              label: "Total Votes",
              value: dashboard?.totalVotes || 0,
            },
            {
              icon: <LayoutDashboard size={20} />,
              label: "Categories",
              value: dashboard?.totalCategories || 0,
            },
            {
              icon: <Trophy size={20} />,
              label: "Active",
              value: dashboard?.activeCategories || 0,
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{
                padding: "24px",
                background: "var(--color-bg-card)",
                borderRadius: "var(--radius-lg)",
                border: "1px solid var(--color-border)",
              }}
            >
              <div
                style={{
                  color: "var(--color-gold)",
                  marginBottom: "12px",
                }}
              >
                {stat.icon}
              </div>
              <div
                className="font-display"
                style={{
                  fontSize: "2rem",
                  fontWeight: 700,
                  color: "var(--color-champagne)",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "var(--color-text-dim)",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  marginTop: "4px",
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Top nominees */}
        {dashboard?.topNominees?.length > 0 && (
          <div
            style={{
              marginBottom: "40px",
              padding: "24px",
              background: "var(--color-bg-card)",
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--color-border-gold)",
            }}
          >
            <h3
              className="font-display"
              style={{
                fontSize: "1.1rem",
                color: "var(--color-champagne)",
                marginBottom: "16px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <Trophy size={18} color="#d4af37" />
              Top Nominees
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {dashboard.topNominees.map((n, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 16px",
                    background: i === 0 ? "rgba(212, 175, 55, 0.08)" : "transparent",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span
                      className="font-display"
                      style={{
                        color: i === 0 ? "var(--color-gold)" : "var(--color-text-dim)",
                        fontWeight: 700,
                        minWidth: "24px",
                      }}
                    >
                      #{i + 1}
                    </span>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>{n.name}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--color-text-dim)" }}>
                        {n.category}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      color: "var(--color-gold)",
                      fontWeight: 700,
                      fontSize: "0.95rem",
                    }}
                  >
                    {n.voteCount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Categories management */}
        <h3
          className="font-display"
          style={{
            fontSize: "1.3rem",
            color: "var(--color-champagne)",
            marginBottom: "20px",
          }}
        >
          Manage Categories
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {categories.map((cat) => (
            <div
              key={cat._id}
              style={{
                background: "var(--color-bg-card)",
                borderRadius: "var(--radius-lg)",
                border: "1px solid var(--color-border)",
                overflow: "hidden",
              }}
            >
              {/* Category header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 20px",
                  cursor: "pointer",
                  gap: "12px",
                }}
                onClick={() =>
                  setExpandedCategory(
                    expandedCategory === cat._id ? null : cat._id
                  )
                }
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1, minWidth: 0 }}>
                  <span
                    style={{
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {cat.name}
                  </span>
                  <span
                    className="badge-gold"
                    style={{ fontSize: "0.65rem", flexShrink: 0 }}
                  >
                    {cat.nominees.length} nominees
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
                  {/* Toggle active */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCategoryMutation.mutate(cat._id);
                    }}
                    style={{
                      background: "none",
                      color: cat.isActive ? "var(--color-success)" : "var(--color-danger)",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "0.8rem",
                    }}
                    title={cat.isActive ? "Active (click to deactivate)" : "Inactive (click to activate)"}
                  >
                    {cat.isActive ? (
                      <ToggleRight size={20} />
                    ) : (
                      <ToggleLeft size={20} />
                    )}
                  </button>

                  {expandedCategory === cat._id ? (
                    <ChevronUp size={18} color="#888" />
                  ) : (
                    <ChevronDown size={18} color="#888" />
                  )}
                </div>
              </div>

              {/* Expanded nominees */}
              <AnimatePresence>
                {expandedCategory === cat._id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: "hidden" }}
                  >
                    <div
                      style={{
                        padding: "0 20px 20px",
                        borderTop: "1px solid var(--color-border)",
                        paddingTop: "16px",
                      }}
                    >
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        {cat.nominees.map((nominee) => {
                          const key = `${cat._id}_${nominee._id}`;
                          return (
                            <div
                              key={nominee._id}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "12px",
                                padding: "10px 14px",
                                background: "var(--color-bg)",
                                borderRadius: "var(--radius-sm)",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: "0.9rem",
                                  flex: 1,
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {nominee.name}
                              </span>

                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "8px",
                                  flexShrink: 0,
                                }}
                              >
                                <input
                                  type="number"
                                  min="0"
                                  value={
                                    editValues[key] !== undefined
                                      ? editValues[key]
                                      : nominee.voteCount
                                  }
                                  onChange={(e) =>
                                    setEditValues((prev) => ({
                                      ...prev,
                                      [key]: e.target.value,
                                    }))
                                  }
                                  className="input-dark"
                                  style={{
                                    width: "80px",
                                    padding: "6px 10px",
                                    textAlign: "center",
                                    fontSize: "0.85rem",
                                  }}
                                />
                                <motion.button
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() =>
                                    handleSaveVote(cat._id, nominee._id)
                                  }
                                  className="btn-gold btn-sm"
                                  style={{
                                    padding: "6px 10px",
                                    fontSize: "0.8rem",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "4px",
                                  }}
                                  disabled={
                                    updateVoteMutation.isPending ||
                                    editValues[key] === undefined
                                  }
                                >
                                  <Save size={12} />
                                </motion.button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
