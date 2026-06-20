"use client";

import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail("");
      }
    } catch {
      // ignore
    }
  };

  const scrollTo = (id: string) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <button onClick={() => scrollTo("home")} className="inline-block mb-6 cursor-pointer">
              <img
                src="https://manomayasparkles.com/wp-content/uploads/2025/08/cropped-MANOMAYA-LOGO.png"
                alt="Manomaya Sparkles"
                className="w-24 h-24 object-contain"
              />
            </button>
            <div className="space-y-3 text-gray-400 text-sm">
              <p className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                B-31, Krishna Nagar 1st, Lalkothi Gandhinagar Mode, Jaipur
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91-7690866666
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                manomayasparkles@gmail.com
              </p>
            </div>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              {["facebook", "twitter", "instagram", "linkedin"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:bg-gold hover:border-gold hover:text-white transition-all duration-300"
                >
                  <span className="text-xs capitalize">{s[0].toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3
              className="text-lg font-semibold mb-6 text-gold"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Newsletter
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Get the newest styles, offers and events by signing up to our
              awesome newsletter.
            </p>
            {subscribed ? (
              <p className="text-gold text-sm">✓ Thank you for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="bg-dark-lighter border border-gray-700 rounded px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-gold focus:outline-none transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="bg-gold hover:bg-gold-dark text-white text-sm font-medium py-2.5 px-6 rounded transition-colors duration-300"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

          {/* Information */}
          <div>
            <h3
              className="text-lg font-semibold mb-6 text-gold"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Information
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              {["FAQs", "Custom Service", "Ordering Tracking", "Delivery Infomation"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-gold transition-colors duration-300">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3
              className="text-lg font-semibold mb-6 text-gold"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Useful Links
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              {["Privacy Policy", "Terms & Condition", "Shipping Methods"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-gold transition-colors duration-300">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-gray-500">
          Copyright © 2024 Mano Maya Sparkles – All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
