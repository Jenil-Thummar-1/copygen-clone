"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    agree: false,
  });

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMsg("");

    if (!form.agree) {
      setMsg("Please agree to privacy policy & terms ❌");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg(data.message || "Register failed ❌");
      } else {
        setMsg(data.message || "Account created ✅");
        setForm({ name: "", email: "", password: "", agree: false });
      }
    } catch (err) {
      setMsg("Network error ❌");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Background */}
      <section className="relative overflow-hidden">
        {/* dotted bg */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(99,102,241,0.20) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 py-16">
          <div className="text-center">
            <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
              Start Your Journey
            </p>
            <h1 className="mt-2 text-4xl md:text-5xl font-extrabold text-gray-900">
              Create copygen account
            </h1>
          </div>

          {/* Card */}
          <div className="mt-12 flex justify-center">
            <form
              onSubmit={handleRegister}
              className="w-full max-w-md rounded-3xl bg-white shadow-lg border p-8"
            >
              {/* Full Name */}
              <label className="block text-sm font-semibold text-gray-700">
                Full Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Your Name"
                className="mt-2 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200"
                required
              />

              {/* Email */}
              <label className="block text-sm font-semibold text-gray-700 mt-6">
                Email Address
              </label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="name@copygen.com"
                className="mt-2 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200"
                required
              />

              {/* Password */}
              <label className="block text-sm font-semibold text-gray-700 mt-6">
                Password
              </label>
              <div className="mt-2 relative">
                <input
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  type={showPass ? "text" : "password"}
                  placeholder="Enter Password"
                  className="w-full rounded-xl border px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-indigo-200"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPass ? "🙈" : "👁"}
                </button>
              </div>

              {/* Terms */}
              <div className="mt-5 text-sm text-gray-600 flex items-center gap-2">
                <input
                  name="agree"
                  checked={form.agree}
                  onChange={handleChange}
                  type="checkbox"
                  className="h-4 w-4"
                />
                <span>
                  I agree to{" "}
                  <a
                    href="#"
                    className="text-indigo-600 font-semibold hover:underline"
                  >
                    privacy policy & terms
                  </a>
                </span>
              </div>

              {/* Create Account */}
              <button
                type="submit"
                disabled={loading}
                className="mt-6 w-full rounded-xl bg-indigo-600 text-white py-3 font-semibold hover:bg-indigo-700 disabled:opacity-60"
              >
                {loading ? "Creating..." : "Create Account"}
              </button>

              {/* Message */}
              {msg && (
                <p className="mt-4 text-center text-sm text-gray-700">{msg}</p>
              )}

              {/* Social */}
              <div className="mt-8 text-center text-sm text-gray-500">
                or signup with
              </div>

              <div className="mt-4 flex justify-center gap-3">
                <button
                  type="button"
                  className="h-11 w-11 rounded-xl border flex items-center justify-center font-bold"
                >
                  f
                </button>
                <button
                  type="button"
                  className="h-11 w-11 rounded-xl border flex items-center justify-center font-bold"
                >
                  G
                </button>
                <button
                  type="button"
                  className="h-11 w-11 rounded-xl border flex items-center justify-center font-bold"
                >
                  
                </button>
              </div>

              {/* Already account */}
              <p className="mt-8 text-center text-sm text-gray-600">
                Already have an account?{" "}
                <a
                  href="/login"
                  className="text-indigo-600 font-semibold hover:underline"
                >
                  Login
                </a>
              </p>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
