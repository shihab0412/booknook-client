
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import { toast } from "react-toastify";
import { BookOpen, User, Mail, Image, Lock } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    image: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!/[A-Z]/.test(formData.password)) {
      toast.error("Password must contain an uppercase letter");
      return;
    }

    if (!/[a-z]/.test(formData.password)) {
      toast.error("Password must contain a lowercase letter");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const { error } = await signUp.email({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        image: formData.image || undefined,
      });

      if (error) {
        toast.error(error.message || "Registration failed");
        return;
      }

      toast.success("Account created successfully!");
      router.push("/login");
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    backgroundColor: "#f1ede4",
    color: "#26352d",
    colorScheme: "light",
  };

  const inputClass =
    "w-full rounded-lg px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-[#285943]";

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-[#faf8f3] px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-[#e5dfd2] bg-white p-7 shadow-xl sm:p-10">

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#26352d] text-[#d9a66b]">
            <BookOpen size={34} />
          </div>

          <h1 className="text-3xl font-extrabold text-[#26352d]">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Join BookNook and start your reading journey.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#26352d]">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-[#e5dfd2] bg-[#f1ede4] px-4">
              <User size={18} className="shrink-0 text-[#285943]" />
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
                style={inputStyle}
                required
              />
            </div>
          </div>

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
                style={inputStyle}
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#26352d]">
              Profile Photo URL (Optional)
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-[#e5dfd2] bg-[#f1ede4] px-4">
              <Image size={18} className="shrink-0 text-[#285943]" />
              <input
                type="url"
                name="image"
                placeholder="https://example.com/photo.jpg"
                value={formData.image}
                onChange={handleChange}
                className={inputClass}
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#26352d]">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-[#e5dfd2] bg-[#f1ede4] px-4">
              <Lock size={18} className="shrink-0 text-[#285943]" />
              <input
                type="password"
                name="password"
                placeholder="Enter a strong password"
                value={formData.password}
                onChange={handleChange}
                className={inputClass}
                style={inputStyle}
                required
                minLength={6}
              />
            </div>

            <p className="mt-2 text-xs text-gray-500">
              At least 6 characters, including uppercase and lowercase letters.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#285943] py-3.5 font-bold text-white transition hover:bg-[#26352d] disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-[#285943] hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
