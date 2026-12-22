
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Menu,
  X,
  ChevronDown,
  LogOut,
  User,
} from "lucide-react";

import { useSession, signOut } from "@/lib/auth-client";
import { toast } from "react-toastify";

const publicLinks = [
  { name: "Home", href: "/" },
  { name: "All Books", href: "/books" },
];

const privateLinks = [
  { name: "Add Book", href: "/add-book" },
  { name: "My Books", href: "/my-books" },
  { name: "My Borrows", href: "/my-borrows" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = useSession();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const user = session?.user;
  const isLoggedIn = !!user;

  const navLinks = isLoggedIn
    ? [...publicLinks, ...privateLinks]
    : publicLinks;

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenus = () => {
    setMobileOpen(false);
    setProfileOpen(false);
  };

  const handleLogout = async () => {
    try {
      const { error } = await signOut();

      if (error) {
        toast.error(error.message || "Logout failed");
        return;
      }

      closeMenus();
      toast.success("Logged out successfully!");
      router.push("/");
      router.refresh();
    } catch (error) {
      toast.error("Something went wrong during logout.");
    }
  };

  const linkStyle = (href) =>
    `rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
      isActive(href)
        ? "bg-[#d9a66b] text-[#26352d] shadow-sm"
        : "text-white/80 hover:bg-white/10 hover:text-[#e8bd8b]"
    }`;

  const ProfileAvatar = ({ size = "h-9 w-9" }) => (
    <div
      className={`${size} flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#d9a66b] text-[#26352d]`}
    >
      {user?.image ? (
        <img
          src={user.image}
          alt={user.name || "User"}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="font-bold">
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </span>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#26352d] shadow-md">
      <div className="mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenus}
          className="flex shrink-0 items-center gap-2.5"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d9a66b] text-[#26352d]">
            <BookOpen size={25} strokeWidth={2.2} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              BookNook<span className="text-[#d9a66b]">.</span>
            </h1>

            <p className="text-[9px] font-medium uppercase tracking-[1.7px] text-white/60">
              Your little reading corner
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={linkStyle(link.href)}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Auth */}
        <div className="hidden items-center gap-3 lg:flex">
          {!isPending && !isLoggedIn && (
            <>
              <Link
                href="/login"
                className="rounded-full px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-[#e8bd8b]"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-full bg-[#d9a66b] px-6 py-2.5 text-sm font-bold text-[#26352d] transition hover:bg-white"
              >
                Register
              </Link>
            </>
          )}

          {isLoggedIn && (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-full border border-white/20 p-1.5 pr-3 text-white transition hover:bg-white/10"
              >
                <ProfileAvatar />

                <span className="max-w-28 truncate text-sm font-semibold">
                  {user.name || "My Account"}
                </span>

                <ChevronDown size={16} />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-14 w-48 rounded-xl border border-[#e5dfd2] bg-white p-2 text-[#26352d] shadow-xl">
                  <Link
                    href="/profile"
                    onClick={closeMenus}
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm transition hover:bg-[#f1ede4]"
                  >
                    <User size={17} />
                    My Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-red-600 transition hover:bg-red-50"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition hover:bg-white/10 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#26352d] px-4 py-5 shadow-xl lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenus}
                className={linkStyle(link.href)}
              >
                {link.name}
              </Link>
            ))}

            {!isPending && !isLoggedIn && (
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Link
                  href="/login"
                  onClick={closeMenus}
                  className="rounded-full border border-[#d9a66b] py-3 text-center text-sm font-semibold text-[#e8bd8b] transition hover:bg-white/10"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={closeMenus}
                  className="rounded-full bg-[#d9a66b] py-3 text-center text-sm font-bold text-[#26352d] transition hover:bg-white"
                >
                  Register
                </Link>
              </div>
            )}

            {isLoggedIn && (
              <>
                <div className="flex items-center gap-3 border-t border-white/10 px-4 py-4">
                  <ProfileAvatar size="h-10 w-10" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-white/60">
                      {user.email}
                    </p>
                  </div>
                </div>

                <Link
                  href="/profile"
                  onClick={closeMenus}
                  className="flex items-center gap-2 rounded-lg px-4 py-3 text-white transition hover:bg-white/10"
                >
                  <User size={18} />
                  My Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 rounded-lg px-4 py-3 text-left text-red-300 transition hover:bg-white/10"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
