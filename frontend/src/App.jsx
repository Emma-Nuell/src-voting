import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import VotingClosed from "./pages/VotingClosed";
import AdminPage from "./pages/AdminPage";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-center"
        toastOptions={{
          className: "text-sm sm:text-base",
          style: {
            maxWidth: "500px",
            padding: "16px",
            background: "#1a1a1a",
            color: "#f5e6c8",
            border: "1px solid rgba(212, 175, 55, 0.2)",
            borderRadius: "12px",
          },
        }}
      />
      <Navbar />
      <Routes>
        <Route path="/" element={<VotingClosed />} />
        <Route path="/vote" element={<VotingClosed />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
