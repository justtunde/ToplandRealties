import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { Spinner } from "./components/LoadingSkeleton";

import Home from "./pages/Home";
import Listings from "./pages/Listings"; // Kept exactly as you had it, though you may want to remove the "?"
import PropertyDetails from "./pages/PropertyDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import { auth, isFirebaseConfigured } from "./firebase";
import "./App.css";

const pageTitles = {
  "/": "Home",
  "/listings": "Listings",
  "/about": "About Us",
  "/contact": "Contact",
  "/admin": "Admin Dashboard",
};

function ProtectedAdminRoute() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setChecking(false);
      setUser(null);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setChecking(false);
    });

    return () => unsubscribe();
  }, []);

  if (checking) {
    return (
      <div style={{ minHeight: "70vh", display: "grid", placeItems: "center" }}>
        <Spinner text="Checking admin access…" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <Admin />;
}

function App() {
  const location = useLocation();

  useEffect(() => {
    const base = pageTitles[location.pathname] || "Page";
    document.title = `${base} · Topland Realties`;
  }, [location.pathname]);

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<ProtectedAdminRoute />} />
      </Routes>
      <Footer />
      <a
        className="whatsapp-float"
        href="https://wa.me/2348114431525"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Topland Realties on WhatsApp"
      >
        <MessageCircle size={28} strokeWidth={2.2} />
      </a>
    </>
  );
}

export default App;
