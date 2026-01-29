"use client";
import { useState } from "react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import UseCases from "@/components/UseCases";
import HowItWorks from "@/components/HowItWorks";
import PricingSection from "@/components/PricingSection";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Navbar />

      <Hero />
      <UseCases />
      <HowItWorks />
      <PricingSection />
      <CTA />

      {/* Newsletter (MongoDB subscribe) */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="rounded-3xl border p-8 md:p-12 bg-zinc-50">
          <h2 className="text-3xl font-extrabold">Get CopyGen Updates</h2>
          <p className="text-gray-600 mt-2">
            Subscribe to our newsletter and get tips, templates and product updates.
          </p>

          <NewsletterForm />
        </div>
      </section>

      <FAQ />
      <Footer />
    </main>
  );
}

/* Newsletter Form */
function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg(data.message || "Something went wrong");
      } else {
        setMsg(data.message);
        setEmail("");
      }
    } catch (err) {
      setMsg("Network error");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubscribe} className="mt-6 flex flex-col md:flex-row gap-3">
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full md:flex-1 px-4 py-3 rounded-xl border outline-none bg-white"
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold disabled:opacity-60 hover:bg-indigo-700"
      >
        {loading ? "Subscribing..." : "Subscribe"}
      </button>

      {msg && (
        <p className="text-sm text-gray-700 md:ml-4 mt-2 md:mt-3">
          {msg}
        </p>
      )}
    </form>
  );
}
