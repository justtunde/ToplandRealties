import { useState } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { submitInquiry } from "../services";
import "./ContactForm.css";

export default function ContactForm({ propertyId, propertyTitle }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: propertyTitle
      ? `I'm interested in "${propertyTitle}". Please contact me with more details.`
      : "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[\d\s+()-]{7,}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid phone number";
    }
    if (!form.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setStatus("loading");
    try {
      const success = await submitInquiry({
        ...form,
        propertyId: propertyId || null,
        propertyTitle: propertyTitle || null,
      });
      if (success) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="contact-form__success">
        <CheckCircle size={48} />
        <h3>Message Sent!</h3>
        <p>Thank you for reaching out. Our team will contact you within 24 hours.</p>
        <button className="btn btn-outline" onClick={() => setStatus("idle")}>
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className={`contact-form__group ${errors.name ? "contact-form__group--error" : ""}`}>
        <label htmlFor="contact-name">Full Name</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && (
          <span className="contact-form__error">
            <AlertCircle size={14} /> {errors.name}
          </span>
        )}
      </div>

      <div className={`contact-form__group ${errors.email ? "contact-form__group--error" : ""}`}>
        <label htmlFor="contact-email">Email Address</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && (
          <span className="contact-form__error">
            <AlertCircle size={14} /> {errors.email}
          </span>
        )}
      </div>

      <div className={`contact-form__group ${errors.phone ? "contact-form__group--error" : ""}`}>
        <label htmlFor="contact-phone">Phone Number</label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          placeholder="+234 800 000 0000"
          value={form.phone}
          onChange={handleChange}
        />
        {errors.phone && (
          <span className="contact-form__error">
            <AlertCircle size={14} /> {errors.phone}
          </span>
        )}
      </div>

      <div className={`contact-form__group ${errors.message ? "contact-form__group--error" : ""}`}>
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="Tell us what you're looking for..."
          value={form.message}
          onChange={handleChange}
          rows={5}
        />
        {errors.message && (
          <span className="contact-form__error">
            <AlertCircle size={14} /> {errors.message}
          </span>
        )}
      </div>

      {status === "error" && (
        <div className="contact-form__alert contact-form__alert--error">
          <AlertCircle size={16} />
          Something went wrong. Please try again.
        </div>
      )}

      <button
        type="submit"
        className="btn btn-primary btn-lg contact-form__submit"
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <>
            <Loader2 size={18} className="spin" /> Sending...
          </>
        ) : (
          <>
            <Send size={18} /> Send Message
          </>
        )}
      </button>
    </form>
  );
}
