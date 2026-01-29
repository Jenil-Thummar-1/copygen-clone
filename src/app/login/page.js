"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LoginPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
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

  const handleLogin = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg(data.message || "Login failed ❌");
      } else {
        setMsg(data.message || "Login successful ✅");

        // ✅ token save
        if (data.token) {
          if (form.remember) {
            localStorage.setItem("copygen_token", data.token);
            localStorage.setItem("copygen_user", JSON.stringify(data.user));
          } else {
            sessionStorage.setItem("copygen_token", data.token);
            sessionStorage.setItem("copygen_user", JSON.stringify(data.user));
          }
        }

        // ✅ clear form
        setForm({ email: "", password: "", remember: false });

        // ✅ optional redirect
        setTimeout(() => {
          window.location.href = "/";
        }, 800);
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
              Welcome Back!
            </p>
            <h1 className="mt-2 text-4xl md:text-5xl font-extrabold text-gray-900">
              Login to continue
            </h1>
          </div>

          {/* Card */}
          <div className="mt-12 flex justify-center">
            <form
              onSubmit={handleLogin}
              className="w-full max-w-md rounded-3xl bg-white shadow-lg border p-8"
            >
              {/* Email */}
              <label className="block text-sm font-semibold text-gray-700">
                Email
              </label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="Enter Email"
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
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPass ? "🙈" : "👁"}
                </button>
              </div>

              {/* Remember + Forgot */}
              <div className="mt-5 flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-gray-600">
                  <input
                    name="remember"
                    checked={form.remember}
                    onChange={handleChange}
                    type="checkbox"
                    className="h-4 w-4"
                  />
                  Remember Me
                </label>
                <a
                  href="#"
                  className="text-indigo-600 font-semibold hover:underline"
                >
                  Forgot Password?
                </a>
              </div>

              {/* Login button */}
              <button
                disabled={loading}
                type="submit"
                className="mt-6 w-full rounded-xl bg-indigo-600 text-white py-3 font-semibold hover:bg-indigo-700 disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Login"}
              </button>

              {/* Message */}
              {msg && (
                <p className="mt-4 text-center text-sm text-gray-700">{msg}</p>
              )}

              {/* Social */}
              <div className="mt-8 text-center text-sm text-gray-500">
                or login with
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
              </div>

              {/* Register */}
              <p className="mt-8 text-center text-sm text-gray-600">
                Don&apos;t have an account?{" "}
                <a
                  href="/register"
                  className="text-indigo-600 font-semibold hover:underline"
                >
                  Register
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
