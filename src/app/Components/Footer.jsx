import Link from "next/link";

import { BookOpen, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "All Books", href: "/books" },
    { name: "Add Book", href: "/add-book" },
    { name: "My Books", href: "/my-books" },
    { name: "My Borrows", href: "/my-borrows" },
  ];

  const socialLinks = [
    {
      icon: FaFacebookF,
      href: "https://facebook.com",
      label: "Facebook",
    },
    {
      icon: FaInstagram,
      href: "https://instagram.com",
      label: "Instagram",
    },
    {
      icon: FaLinkedinIn,
      href: "https://linkedin.com",
      label: "LinkedIn",
    },
    {
      icon: FaXTwitter,
      href: "https://x.com",
      label: "X",
    },
  ];

  return (
    <footer className="bg-[#26352d] text-[#faf8f3]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand Section */}
          <div>
            <Link href="/" className="mb-5 inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d9a66b] text-[#26352d]">
                <BookOpen size={25} />
              </span>

              <span className="text-2xl font-bold tracking-tight">
                Book<span className="text-[#d9a66b]">Nook</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-white/65">
              Your little reading corner. Discover new stories, explore
              different worlds, and share your love for books with everyone.
            </p>

            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition duration-300 hover:border-[#d9a66b] hover:bg-[#d9a66b] hover:text-[#26352d]"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-[#d9a66b]"
                  >
                    {link.name}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Contact Us
            </h3>

            <ul className="space-y-5">
              <li className="flex items-start gap-3 text-sm text-white/65">
                <Mail size={19} className="mt-0.5 shrink-0 text-[#d9a66b]" />
                <span>hello@booknook.com</span>
              </li>

              <li className="flex items-start gap-3 text-sm text-white/65">
                <Phone size={19} className="mt-0.5 shrink-0 text-[#d9a66b]" />
                <span>+880 1234-567890</span>
              </li>

              <li className="flex items-start gap-3 text-sm text-white/65">
                <MapPin size={19} className="mt-0.5 shrink-0 text-[#d9a66b]" />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              About BookNook
            </h3>

            <p className="text-sm leading-7 text-white/65">
              BookNook is a small online library where readers can discover,
              add, borrow, and return books. Our goal is to make reading
              accessible and enjoyable for everyone.
            </p>

            <Link
              href="/books"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#d9a66b] transition hover:gap-3"
            >
              Explore Books
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-white/15 pt-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-white/55">
              © 2026 BookNook. All rights reserved.
            </p>
            <p className="text-sm text-white/90">
              Made with <span className="text-amber-300">♥</span> by{" "}
              <a
                href="https://www.facebook.com/saiful.islam.shihab.426258"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 font-semibold text-white  border-white/50 hover:text-amber-300 hover:border-amber-300 transition-colors duration-300"
              >
                Saiful Islam Shihab
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
