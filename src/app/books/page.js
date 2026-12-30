
"use client";
import { API_URL } from "@/lib/api";
import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Search, Eye, LoaderCircle } from "lucide-react";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
     const response = await fetch(`${API_URL}/books`);

        if (!response.ok) {
          throw new Error("Failed to load books");
        }

        const data = await response.json();
        setBooks(Array.isArray(data) ? data : data.books || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const categories = [
    "All",
    "Fiction",
    "Science",
    "History",
    "Kids",
    "Others",
  ];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title?.toLowerCase().includes(search.toLowerCase()) ||
      book.author?.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || book.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#faf8f3] px-4 py-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <span className="mb-3 inline-block rounded-full bg-[#285943]/10 px-5 py-2 text-xs font-bold tracking-widest text-[#285943]">
            EXPLORE OUR COLLECTION
          </span>

          <h1 className="text-3xl font-extrabold text-[#26352d] sm:text-5xl">
            Discover All Books
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Explore our collection of books and find your next favorite read.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 md:flex-row">
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-[#e5dfd2] bg-white px-4">
            <Search className="text-[#285943]" size={20} />
            <input
              type="text"
              placeholder="Search by book title or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent py-3 text-[#26352d] outline-none"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-[#e5dfd2] bg-white px-5 py-3 text-[#26352d] outline-none"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Categories" : item}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <LoaderCircle className="animate-spin text-[#285943]" size={40} />
          </div>
        ) : filteredBooks.length === 0 ? (
          <div className="rounded-2xl border border-[#e5dfd2] bg-white py-20 text-center">
            <BookOpen className="mx-auto mb-4 text-[#b68b5c]" size={48} />
            <h2 className="text-xl font-bold text-[#26352d]">
              No Books Found
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Try another search or category.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-5 text-sm text-gray-500">
              Showing <strong className="text-[#285943]">{filteredBooks.length}</strong> books
            </p>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBooks.map((book) => (
                <div
                  key={book._id}
                  className="group overflow-hidden rounded-2xl border border-[#e5dfd2] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="h-64 overflow-hidden bg-[#f1ede4]">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <span className="rounded-full bg-[#285943]/10 px-3 py-1 text-xs font-semibold text-[#285943]">
                      {book.category}
                    </span>

                    <h2 className="mt-4 line-clamp-1 text-xl font-bold text-[#26352d]">
                      {book.title}
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                      By {book.author}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#e5dfd2] pt-4">
                      <span className={`text-sm font-semibold ${
                        (book.availableCopies ?? book.totalCopies ?? 0) > 0
                          ? "text-[#285943]"
                          : "text-red-500"
                      }`}>
                        {(book.availableCopies ?? book.totalCopies ?? 0) > 0
                          ? `${book.availableCopies ?? book.totalCopies} Available`
                          : "Not Available"}
                      </span>

                      <Link
                        href={`/books/${book._id}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#285943] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#26352d]"
                      >
                        <Eye size={16} />
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
