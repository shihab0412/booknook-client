
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  LibraryBig,
  Users,
  Heart,
  BookMarked,
  Sparkles,
} from "lucide-react";

import HeroSlider from "./Components/HeroSlider";

const API_URL = "http://localhost:5000";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLatestBooks = async () => {
      try {
        const response = await fetch(`${API_URL}/books`);

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data = await response.json();

        const latestBooks = [...data]
          .sort(
            (a, b) =>
              new Date(b.addedAt).getTime() -
              new Date(a.addedAt).getTime()
          )
          .slice(0, 6);

        setBooks(latestBooks);
      } catch (error) {
        console.error("Error loading latest books:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLatestBooks();
  }, []);

  return (
    <div className="min-h-screen bg-[#faf8f3]">

      {/* Hero Slider */}
      <HeroSlider />

      {/* New Arrivals Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
            <div>
              <p className="text-sm font-bold uppercase tracking-[3px] text-[#b68b5c] mb-3">
                <Sparkles size={16} className="inline mr-2" />
                Discover Something New
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-[#26352d]">
                New Arrivals
              </h2>

              <p className="text-gray-600 mt-3 max-w-xl">
                Explore the latest additions to our library
                and discover your next favorite book.
              </p>
            </div>

            <Link
              href="/books"
              className="inline-flex items-center gap-2 text-[#285943] font-bold hover:text-[#b68b5c] transition"
            >
              See All Books
              <ArrowRight size={19} />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="bg-white rounded-2xl overflow-hidden border border-[#e5dfd2] animate-pulse"
                >
                  <div className="h-64 bg-[#e5dfd2]" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-[#e5dfd2] rounded w-3/4" />
                    <div className="h-4 bg-[#e5dfd2] rounded w-1/2" />
                    <div className="h-10 bg-[#e5dfd2] rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : books.length === 0 ? (
            <div className="text-center bg-white border border-[#e5dfd2] rounded-2xl py-16 px-5">
              <BookOpen
                size={45}
                className="mx-auto text-[#b68b5c] mb-4"
              />

              <h3 className="text-xl font-bold text-[#26352d]">
                No Books Available Yet
              </h3>

              <p className="text-gray-500 mt-2">
                New books will appear here when they are added to our library.
              </p>

              <Link
                href="/books"
                className="inline-flex mt-6 bg-[#285943] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#1d4432] transition"
              >
                Explore Library
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {books.map((book) => (
                <div
                  key={book._id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#e5dfd2] shadow-sm hover:shadow-xl transition duration-300 group"
                >
                  <div className="relative h-64 overflow-hidden bg-[#f1ede4]">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />

                    <span className="absolute top-4 left-4 bg-[#285943] text-white text-xs font-semibold px-3 py-2 rounded-full">
                      {book.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-xl font-bold text-[#26352d] line-clamp-1">
                      {book.title}
                    </h3>

                    <p className="text-gray-500 text-sm mt-2">
                      By {book.author}
                    </p>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#eee9df]">
                      <span className="text-sm text-gray-500">
                        Available Copies
                      </span>

                      <span className="text-sm font-bold text-[#285943]">
                        {book.availableCopies ?? 0}
                      </span>
                    </div>

                    <Link
                      href={`/books/${book._id}`}
                      className="mt-5 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#285943] hover:bg-[#1d4432] text-white font-semibold transition"
                    >
                      View Details
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Link
              href="/books"
              className="inline-flex items-center gap-2 border-2 border-[#285943] text-[#285943] hover:bg-[#285943] hover:text-white px-8 py-3 rounded-xl font-bold transition"
            >
              Explore All Books
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why BookNook Section */}
      <section className="py-20 px-4 md:px-8 bg-[#26352d] text-white">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-bold uppercase tracking-[3px] text-[#d9a66b] mb-3">
              Why Choose Us
            </p>

            <h2 className="text-3xl md:text-4xl font-bold">
              Your Little Reading Corner
            </h2>

            <p className="text-gray-300 mt-4 leading-relaxed">
              BookNook makes discovering, sharing and borrowing
              books simple. Everything you need for your reading
              journey is in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition">
              <div className="w-16 h-16 rounded-2xl bg-[#d9a66b] text-[#26352d] flex items-center justify-center mx-auto mb-6">
                <LibraryBig size={30} />
              </div>

              <h3 className="text-xl font-bold mb-3">
                Explore a Growing Library
              </h3>

              <p className="text-gray-300 leading-relaxed">
                Discover books from different categories
                and find stories that inspire you.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition">
              <div className="w-16 h-16 rounded-2xl bg-[#d9a66b] text-[#26352d] flex items-center justify-center mx-auto mb-6">
                <BookMarked size={30} />
              </div>

              <h3 className="text-xl font-bold mb-3">
                Borrow with Ease
              </h3>

              <p className="text-gray-300 leading-relaxed">
                Borrow your favorite books and manage
                your reading collection effortlessly.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition">
              <div className="w-16 h-16 rounded-2xl bg-[#d9a66b] text-[#26352d] flex items-center justify-center mx-auto mb-6">
                <Heart size={30} />
              </div>

              <h3 className="text-xl font-bold mb-3">
                Share Your Favorites
              </h3>

              <p className="text-gray-300 leading-relaxed">
                Add your favorite books and help others
                discover wonderful reading experiences.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Reading Community Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#e9eee7] rounded-3xl p-8 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10">

            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[3px] text-[#b68b5c] mb-3">
                Read. Share. Connect.
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-[#26352d] leading-tight">
                Every Book Opens a New World
              </h2>

              <p className="text-gray-600 mt-5 leading-relaxed">
                Whether you love exciting adventures,
                inspiring stories or learning something new,
                there is always another book waiting for you.
                Join BookNook and make reading part of your everyday life.
              </p>

              <Link
                href="/books"
                className="inline-flex items-center gap-2 mt-7 bg-[#285943] hover:bg-[#1d4432] text-white px-7 py-3 rounded-xl font-semibold transition"
              >
                Start Exploring
                <ArrowRight size={19} />
              </Link>
            </div>

            <div className="shrink-0 w-48 h-48 md:w-64 md:h-64 rounded-full bg-[#285943] flex items-center justify-center shadow-xl">
              <div className="w-36 h-36 md:w-48 md:h-48 rounded-full border-2 border-dashed border-[#d9a66b] flex items-center justify-center">
                <div className="text-center">
                  <Users size={48} className="mx-auto text-[#d9a66b]" />
                  <p className="text-white font-bold mt-3 text-lg">
                    BookNook
                  </p>
                  <p className="text-gray-300 text-xs">
                    Reading Community
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
