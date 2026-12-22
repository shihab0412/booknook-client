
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
            disabled={loading}
            className="w-full rounded-xl bg-[#285943] py-3.5 font-bold text-white transition duration-300 hover:bg-[#26352d] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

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
