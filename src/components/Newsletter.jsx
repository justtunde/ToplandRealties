import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { subscribeNewsletter } from "../services";
import "./Newsletter.css";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle, loading, success

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus("loading");
    try {
      await subscribeNewsletter(email);
      setStatus("success");
      setEmail("");
    } catch (error) {
      console.error("Failed to subscribe:", error);
      setStatus("idle");
    }
  };

  return (
    <section className="newsletter-section">
      <div className="container">
        <motion.div
          className="newsletter__box"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="newsletter__content">
            <h2>Subscribe to Our Newsletter</h2>
            <p>
              Stay updated with the latest luxury property listings, market
              insights, and exclusive real estate opportunities in Nigeria.
            </p>
          </div>
          
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <div className="newsletter__input-group">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "loading" || status === "success"}
                required
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={status === "loading" || status === "success"}
              >
                {status === "loading" ? (
                  "Subscribing..."
                ) : status === "success" ? (
                  "Subscribed!"
                ) : (
                  <>
                    Subscribe <Send size={16} />
                  </>
                )}
              </button>
            </div>
            {status === "success" && (
              <span className="newsletter__success-msg">
                Thank you for subscribing!
              </span>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
