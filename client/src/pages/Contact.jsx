import { useState } from "react";
import { FiMail, FiPhone, FiMapPin, FiCheckCircle } from "react-icons/fi";
import api from "../services/api.js";

const initialState = { name: "", email: "", phone: "", subject: "General Inquiry", message: "" };

const Contact = () => {
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await api.post("/contact", form);
      setSubmitted(true);
      setForm(initialState);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-px mx-auto max-w-7xl py-14">
      <span className="eyebrow">Get in touch</span>
      <h1 className="mt-4 text-3xl md:text-5xl font-medium max-w-xl text-balance">
        Let's talk about your space.
      </h1>

      <div className="mt-12 grid lg:grid-cols-[1fr_1.3fr] gap-10">
        <div className="flex flex-col gap-6">
          <a href="mailto:tanveerrabi1122@gmail.com" className="card-relief p-6 flex items-center gap-4">
            <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center text-lg shrink-0">
              <FiMail />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-clay-muted">Email</p>
              <p className="text-mold font-medium break-all">tanveerrabi1122@gmail.com</p>
            </div>
          </a>
          <a href="tel:03267498636" className="card-relief p-6 flex items-center gap-4">
            <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center text-lg shrink-0">
              <FiPhone />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-clay-muted">Phone</p>
              <p className="text-mold font-medium">0326 7498636</p>
            </div>
          </a>
          <div className="card-relief p-6 flex items-center gap-4">
            <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center text-lg shrink-0">
              <FiMapPin />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-clay-muted">Studio</p>
              <p className="text-mold font-medium">Pakistan · ships nationwide</p>
            </div>
          </div>
        </div>

        <div className="card-relief p-8">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-10">
              <FiCheckCircle className="text-bronze text-4xl" />
              <h3 className="font-display text-xl">Message received</h3>
              <p className="text-clay-text/75 max-w-sm">
                Thank you for reaching out — we read every message and reply within a day or two.
              </p>
              <button onClick={() => setSubmitted(false)} className="btn-outline btn-sm mt-2">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="field-label">Full name</label>
                  <input name="name" required value={form.name} onChange={handleChange} className="field-input" placeholder="Your name" />
                </div>
                <div>
                  <label className="field-label">Email</label>
                  <input type="email" name="email" required value={form.email} onChange={handleChange} className="field-input" placeholder="you@example.com" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="field-label">Phone (optional)</label>
                  <input name="phone" value={form.phone} onChange={handleChange} className="field-input" placeholder="03xx xxxxxxx" />
                </div>
                <div>
                  <label className="field-label">Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange} className="field-input">
                    <option>General Inquiry</option>
                    <option>Custom Order</option>
                    <option>Order Support</option>
                    <option>Wholesale</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="field-label">Message</label>
                <textarea name="message" required rows="5" value={form.message} onChange={handleChange} className="field-textarea" placeholder="Tell us a little about what you're looking for..." />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button type="submit" disabled={submitting} className="btn-primary self-start">
                {submitting ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
