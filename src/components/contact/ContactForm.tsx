"use client";

import React, { useState } from "react";
import { cafeConfig } from "@/data/cafe";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { MessageSquare, Mail, Send, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    subject: "General Enquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;

    // Build prefilled WhatsApp message
    const msg = `Hi ${cafeConfig.name},\n\nI am contacting you from your website:\n• Name: ${formData.name}\n• Contact: ${formData.contact || "Not provided"}\n• Topic: ${formData.subject}\n• Message: ${formData.message}\n\nPlease get back to me when convenient.`;

    const url = createWhatsAppUrl(msg);
    window.open(url, "_blank");
    setSubmitted(true);
  };

  const handleMailto = () => {
    const subject = encodeURIComponent(`[Website Enquiry] ${formData.subject} - from ${formData.name || "Guest"}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nContact: ${formData.contact}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${cafeConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-cream-50 p-4 sm:p-10 rounded-2xl border border-espresso-900/10 shadow-card">
      <h3 className="font-serif text-2xl text-espresso-950 font-normal mb-2">
        Send us a message
      </h3>
      <p className="text-xs sm:text-sm font-sans text-espresso-600 mb-6">
        Have a question about a private gathering, custom sourdough order, or coffee beans? We answer
        directly via WhatsApp or email.
      </p>

      {submitted ? (
        <div className="bg-sage-100 border border-sage-600/30 p-6 rounded-xl text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-sage-700 mx-auto" />
          <h4 className="font-serif text-xl text-espresso-950">Thank you!</h4>
          <p className="text-xs sm:text-sm text-espresso-700 font-sans">
            Your message was prepared for WhatsApp. If you need to send an email instead, feel free to use our email link below.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-xs font-sans text-terracotta-600 hover:underline pt-2 inline-block font-medium min-h-[36px]"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-xs uppercase tracking-wider font-semibold text-espresso-800 font-sans mb-1.5"
            >
              Your Name *
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Priyanshu Sharma"
              className="w-full px-4 py-2.5 rounded-lg border border-espresso-900/15 bg-cream-100 text-espresso-950 text-base sm:text-sm font-sans focus:outline-none focus:border-terracotta-500 focus:bg-cream-50 transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact"
                className="block text-xs uppercase tracking-wider font-semibold text-espresso-800 font-sans mb-1.5"
              >
                Phone or Email *
              </label>
              <input
                id="contact"
                type="text"
                required
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                placeholder="+91 or email"
                className="w-full px-4 py-2.5 rounded-lg border border-espresso-900/15 bg-cream-100 text-espresso-950 text-base sm:text-sm font-sans focus:outline-none focus:border-terracotta-500 focus:bg-cream-50 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-xs uppercase tracking-wider font-semibold text-espresso-800 font-sans mb-1.5"
              >
                Topic
              </label>
              <select
                id="subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-espresso-900/15 bg-cream-100 text-espresso-950 text-base sm:text-sm font-sans focus:outline-none focus:border-terracotta-500 focus:bg-cream-50 transition-colors"
              >
                <option value="General Enquiry">General Enquiry</option>
                <option value="Private Gathering / Event">Private Gathering / Event</option>
                <option value="Sourdough Loaf Pre-Order">Sourdough Loaf Pre-Order</option>
                <option value="Specialty Beans Wholesale">Specialty Beans Purchase</option>
                <option value="Feedback">Feedback</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs uppercase tracking-wider font-semibold text-espresso-800 font-sans mb-1.5"
            >
              Message *
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us what you have in mind..."
              className="w-full px-4 py-2.5 rounded-lg border border-espresso-900/15 bg-cream-100 text-espresso-950 text-base sm:text-sm font-sans focus:outline-none focus:border-terracotta-500 focus:bg-cream-50 transition-colors resize-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-espresso-900 text-cream-50 font-sans text-xs uppercase tracking-wider font-semibold hover:bg-terracotta-500 transition-colors shadow-sm min-h-[44px]"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Send via WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={handleMailto}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-espresso-900/20 text-espresso-900 font-sans text-xs uppercase tracking-wider font-medium hover:bg-cream-200/60 transition-colors min-h-[44px]"
            >
              <Mail className="w-4 h-4 text-espresso-600" />
              <span>Send via Email</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
