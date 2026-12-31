
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth-client";
import { toast } from "react-toastify";
import { BookOpen, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Email and Password Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await signIn.email({
        email: formData.email,
        password: formData.password,
      });

      if (error) {
        toast.error(error.message || "Login failed");
        return;
      }

      toast.success("Login successful!");

      router.push("/");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const handleGoogleLogin = async () => {
    setGoogleLoading(true);

    try {
      const { error } = await signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/`,
      });

      if (error) {
        toast.error(error.message || "Google login failed");
        setGoogleLoading(false);
      }
    } catch (error) {
      toast.error(error.message || "Google login failed");
      setGoogleLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg bg-[#f1ede4] px-4 py-3 text-sm text-[#26352d] placeholder:text-gray-400 outline-none transition focus:ring-2 focus:ring-[#285943]";

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-[#faf8f3] px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-[#e5dfd2] bg-white p-7 shadow-xl sm:p-10">

        {/* Header */}
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#26352d] text-[#d9a66b]">
            <BookOpen size={34} />
          </div>

          <h1 className="text-3xl font-extrabold text-[#26352d]">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Login to BookNook and continue your reading journey.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#26352d]">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-[#e5dfd2] bg-[#f1ede4] px-4">
              <Mail size={18} className="shrink-0 text-[#285943]" />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#26352d]">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-[#e5dfd2] bg-[#f1ede4] px-4">
              <Lock size={18} className="shrink-0 text-[#285943]" />

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <p className="mt-2 text-right text-xs text-gray-400">
              Forgot Password?
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full rounded-xl bg-[#285943] py-3.5 font-bold text-white transition duration-300 hover:bg-[#26352d] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#e5dfd2]" />

          <span className="text-xs font-medium text-gray-400">
            OR CONTINUE WITH
          </span>

          <div className="h-px flex-1 bg-[#e5dfd2]" />
        </div>

        {/* Google Login */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={googleLoading || loading}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#e5dfd2] bg-white py-3.5 font-semibold text-[#26352d] transition hover:bg-[#faf8f3] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {googleLoading ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              className="h-5 w-5"
            >
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.04 13.22l7.98 6.19C11.94 13.72 17.55 9.5 24 9.5Z"
              />
              <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.93 46.98 31.78 46.98 24.55Z"
              />
              <path
                fill="#FBBC05"
                d="M10.02 28.59A14.4 14.4 0 0 1 9.25 24c0-1.59.27-3.13.77-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.04 10.78l7.98-6.19Z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.91 2.3-8.18 2.3-6.45 0-12.06-4.22-14.02-10.09l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
              />
            </svg>
          )}

          {googleLoading
            ? "Connecting to Google..."
            : "Continue with Google"}
        </button>

        {/* Register Link */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-bold text-[#285943] hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}
