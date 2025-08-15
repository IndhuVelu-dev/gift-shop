"use client";
import { useState } from "react";

// Inline SVG icons for quick info
const QuickInfoIcon = ({ type }) => {
  if (type === "location") {
    return (
      <svg className="w-5 h-5 text-theme-brown" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4.418 0-8-5.373-8-10A8 8 0 1 1 20 11c0 4.627-3.582 10-8 10zm0-8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
      </svg>
    );
  }
  if (type === "clock") {
    return (
      <svg className="w-5 h-5 text-theme-brown" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2"/>
      </svg>
    );
  }
  if (type === "message") {
    return (
      <svg className="w-5 h-5 text-theme-brown" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    );
  }
  return null;
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  // Use icon type string for quickInfo
  const quickInfo = [
    { icon: "location", label: "Location", value: "Chennai, India" },
    { icon: "clock", label: "Availability", value: "Mon-Sat, 10am-8pm" },
    { icon: "message", label: "Response Time", value: "Within 24 hours" }
  ];

  const socialLinks = [
    { name: "Instagram", icon: "/instagram.svg", url: "https://instagram.com/", color: "hover:text-[#C13584]" },
    { name: "WhatsApp", icon: "/whatsapp.svg", url: "https://wa.me/919876543210", color: "hover:text-[#25D366]" },
    { name: "Email", icon: "/mail.svg", url: "mailto:support@giftshop.com", color: "hover:text-theme-primary" }
  ];

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="min-h-screen bg-[#f9fafb] py-8 md:py-16 px-2 sm:px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-theme-primary-darker mb-2">
            Contact <span className="text-theme-brown">Us</span>
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-theme-brown to-theme-primary mx-auto mb-4 sm:mb-6 rounded"></div>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Have a question, want to place a custom order, or just want to say hi? Fill out the form or reach us directly!
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-start">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg border border-[#e7d7c9] p-4 sm:p-6 md:p-8 flex-1 w-full max-w-xl mx-auto md:mx-0">
            <h3 className="text-lg sm:text-xl font-bold text-theme-brown mb-4 sm:mb-6">Send a Message</h3>
            {submitted ? (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 my-6 text-center font-semibold">
                Thank you! We have received your message and will contact you soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-theme-primary-darker mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 sm:py-3 bg-[#f9f6f2] border border-[#e7d7c9] rounded-lg focus:ring-2 focus:ring-theme-primary focus:outline-none text-theme-primary-darker text-sm sm:text-base"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-theme-primary-darker mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 sm:py-3 bg-[#f9f6f2] border border-[#e7d7c9] rounded-lg focus:ring-2 focus:ring-theme-primary focus:outline-none text-theme-primary-darker text-sm sm:text-base"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-theme-primary-darker mb-2">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2 sm:py-3 bg-[#f9f6f2] border border-[#e7d7c9] rounded-lg focus:ring-2 focus:ring-theme-primary focus:outline-none text-theme-primary-darker text-sm sm:text-base"
                    placeholder="What's this about?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-theme-primary-darker mb-2">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 sm:py-3 bg-[#f9f6f2] border border-[#e7d7c9] rounded-lg focus:ring-2 focus:ring-theme-primary focus:outline-none text-theme-primary-darker resize-none text-sm sm:text-base"
                    placeholder="Type your message here"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-theme-brown text-white font-semibold py-2 sm:py-3 rounded-lg hover:bg-theme-brown-dark transition"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
          {/* Info & Social */}
          <div className="space-y-6 sm:space-y-8 flex-1 w-full max-w-xl mx-auto md:mx-0">
            {/* Quick Info */}
            <div className="bg-white rounded-2xl shadow border border-[#e7d7c9] p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-bold text-theme-brown mb-3 sm:mb-4">Quick Info</h3>
              <div className="space-y-3 sm:space-y-4">
                {quickInfo.map((info, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <QuickInfoIcon type={info.icon} />
                    <div>
                      <div className="text-xs sm:text-sm text-gray-500">{info.label}</div>
                      <div className="text-theme-primary-darker text-sm sm:text-base">{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Social Links */}
            <div className="bg-white rounded-2xl shadow border border-[#e7d7c9] p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-bold text-theme-primary mb-3 sm:mb-4">Connect with Us</h3>
              <div className="flex gap-3 sm:gap-4 flex-wrap">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center space-x-2 p-2 sm:p-3 rounded-lg bg-[#f9f6f2] border border-[#e7d7c9] transition-all duration-300 ${social.color} hover:scale-105`}
                  >
                    <img src={social.icon} alt={social.name} className="w-5 h-5" />
                    <span className="font-medium text-theme-primary-darker text-sm sm:text-base">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
            {/* Store Location */}
            <div className="bg-white rounded-2xl shadow border border-[#e7d7c9] p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-bold text-theme-primary mb-3 sm:mb-4">Store Location</h3>
              <div className="rounded-xl overflow-hidden border border-gray-200 h-40 sm:h-48 w-full mb-2">
                <iframe
                  title="GiftShop Location"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.964899771839!2d80.2209772152995!3d13.04748791684708!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267d2e2e2e2e3%3A0x1234567890abcdef!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                ></iframe>
              </div>
              <a
                href="https://goo.gl/maps/yourstorelocation"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-theme-primary hover:underline text-xs"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
