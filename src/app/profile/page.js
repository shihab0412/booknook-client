
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client";
import { toast } from "react-toastify";
import {
  BookOpen,
  UserRound,
  Mail,
  CalendarDays,
  BookMarked,
  LogOut,
  ArrowLeft,
} from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const user = session?.user;

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("Logged out successfully!");
      router.push("/login");
      router.refresh();
    } catch {
      toast.error("Logout failed. Please try again.");
    }
  };

  if (isPending || !user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#faf8f3]">
        <span className="loading loading-spinner loading-lg text-[#285943]" />
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-[#faf8f3] px-4 py-12">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#285943] hover:text-[#b68b5c]"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="overflow-hidden rounded-3xl border border-[#e5dfd2] bg-white shadow-xl">

          <div className="bg-[#26352d] px-6 py-10 text-center sm:py-12">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-[#d9a66b] bg-[#f1ede4] text-[#285943]">
              {user.image ? (
                <img
                  src={user.image}
                  alt={user.name || "Profile"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={45} />
              )}
            </div>

            <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
              {user.name || "BookNook Reader"}
            </h1>

            <p className="mt-2 text-sm text-white/70">
              Welcome to your BookNook profile
            </p>
          </div>

          <div className="p-6 sm:p-10">
            <h2 className="mb-6 text-xl font-bold text-[#26352d]">
              Account Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <div className="flex items-center gap-4 rounded-2xl border border-[#e5dfd2] bg-[#faf8f3] p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#285943]/10 text-[#285943]">
                  <UserRound size={23} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-500">
                    Full Name
                  </p>
                  <p className="break-words font-bold text-[#26352d]">
                    {user.name || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-[#e5dfd2] bg-[#faf8f3] p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#285943]/10 text-[#285943]">
                  <Mail size={23} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-500">
                    Email Address
                  </p>
                  <p className="break-all font-bold text-[#26352d]">
                    {user.email || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-[#e5dfd2] bg-[#faf8f3] p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#285943]/10 text-[#285943]">
                  <CalendarDays size={23} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-500">
                    Member Since
                  </p>
                  <p className="font-bold text-[#26352d]">
                    {user.createdAt
                      ? new Date(user.createdAt).toLocaleDateString()
                      : "BookNook Member"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-[#e5dfd2] bg-[#faf8f3] p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#285943]/10 text-[#285943]">
                  <BookMarked size={23} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-500">
                    Account Status
                  </p>
                  <p className="font-bold text-[#285943]">
                    Active Member
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/my-books"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#285943] px-5 py-3 font-bold text-white transition hover:bg-[#26352d]"
              >
                <BookOpen size={18} />
                My Books
              </Link>

              <button
                onClick={handleLogout}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 font-bold text-red-600 transition hover:bg-red-100"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
