"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  UserRound,
  Layers,
  CalendarDays,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { useSession, authFetch } from "@/lib/auth-client";

export default function BookDetailsClient() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [borrowDate, setBorrowDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [borrowing, setBorrowing] = useState(false);

  const user = session?.user;

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  useEffect(() => {
    if (!id) return;

    const fetchBook = async () => {
      try {
        setLoading(true);

        const response = await fetch(`${API_URL}/books/${id}`);

        if (!response.ok) {
          throw new Error("Book not found");
        }

        const data = await response.json();
        setBook(data);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Unable to load book details.");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  useEffect(() => {
    const today = new Date();
    const afterSevenDays = new Date();
    afterSevenDays.setDate(today.getDate() + 7);

    const toLocalDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    setBorrowDate(toLocalDate(today));
    setReturnDate(toLocalDate(afterSevenDays));
  }, []);

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-GB");
  };

  const handleBorrow = async (e) => {
    e.preventDefault();

    if (!user?.email) {
      toast.error("Please login first.");
      router.push("/login");
      return;
    }

    if (!borrowDate || !returnDate || returnDate <= borrowDate) {
      toast.error("Please select a valid return date.");
      return;
    }

    try {
      setBorrowing(true);

      const response = await authFetch(`${API_URL}/borrows`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookId: id,
          userEmail: user.email,
          userName: user.name || "",
          borrowDate,
          returnDate,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to borrow book");
      }

      toast.success("Book borrowed successfully!");

      setBook((previous) => ({
        ...previous,
        availableCopies: Math.max(
          0,
          Number(previous.availableCopies) - 1
        ),
      }));

      setShowModal(false);
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Could not borrow this book.");
    } finally {
      setBorrowing(false);
    }
  };

  if (loading || isPending) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!user) return null;

  if (error || !book) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <BookOpen size={55} className="text-[#285943] mb-4" />

        <h2 className="text-2xl font-bold text-[#26352d]">
          Book Not Found
        </h2>

        <p className="text-gray-500 mt-2">{error}</p>

        <Link
          href="/books"
          className="mt-6 px-6 py-3 rounded-lg bg-[#285943] text-white"
        >
          Back to All Books
        </Link>
      </div>
    );
  }

  const availableCopies = Number(book.availableCopies ?? 0);
  const totalCopies = Number(book.totalCopies ?? 0);
  const isAvailable = availableCopies > 0;

  return (
    <div className="min-h-screen bg-[#faf8f3] py-12 px-4">
      <div className="max-w-6xl mx-auto">

        <Link
          href="/books"
          className="flex items-center gap-2 text-[#285943] font-semibold mb-8"
        >
          <ArrowLeft size={19} />
          Back to All Books
        </Link>

        <div className="grid md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-sm border border-[#e5dfd2] p-6 md:p-10">

          <div className="min-h-[350px] md:min-h-[500px] rounded-xl overflow-hidden bg-[#f1ede4] flex items-center justify-center">
            {book.image && (
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-full max-h-[500px] object-contain p-4"
              />
            )}
          </div>

          <div className="flex flex-col justify-center">

            <span className="w-fit px-4 py-1.5 rounded-full bg-[#e8f0e9] text-[#285943] text-sm font-semibold">
              {book.category}
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-[#26352d] mt-5">
              {book.title}
            </h1>

            <p className="flex items-center gap-2 text-gray-500 mt-4">
              <UserRound size={18} />
              {book.author}
            </p>

            <div className="border-y border-[#e5dfd2] py-6 my-7 space-y-4">

              <div className="flex justify-between">
                <span className="flex items-center gap-2 text-gray-600">
                  <Layers size={18} />
                  Total Copies
                </span>
                <strong>{totalCopies}</strong>
              </div>

              <div className="flex justify-between">
                <span className="flex items-center gap-2 text-gray-600">
                  <BookOpen size={18} />
                  Available Copies
                </span>

                <strong className={isAvailable ? "text-green-700" : "text-red-600"}>
                  {availableCopies}
                </strong>
              </div>

              {book.addedAt && (
                <div className="flex justify-between">
                  <span className="flex items-center gap-2 text-gray-600">
                    <CalendarDays size={18} />
                    Added Date
                  </span>
                  <strong>{formatDate(book.addedAt)}</strong>
                </div>
              )}

            </div>

            <h3 className="text-lg font-bold text-[#26352d] mb-2">
              About This Book
            </h3>

            <p className="text-gray-600 leading-7">
              {book.description}
            </p>

            <button
              disabled={!isAvailable}
              onClick={() => setShowModal(true)}
              className={`mt-8 w-full py-3.5 rounded-lg font-semibold transition ${
                isAvailable
                  ? "bg-[#285943] text-white hover:bg-[#1e4433]"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {isAvailable ? "Borrow This Book" : "Not Available"}
            </button>

          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 md:p-8 relative">

            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 text-gray-500 hover:text-red-500"
              disabled={borrowing}
            >
              <X size={22} />
            </button>

            <h2 className="text-2xl font-bold text-[#26352d]">
              Borrow This Book
            </h2>

            <p className="text-gray-500 mt-2 mb-6">
              Confirm your information and select your borrowing dates.
            </p>

            <form onSubmit={handleBorrow} className="space-y-4">

              <div>
                <label className="block text-sm font-semibold mb-2 text-[#26352d]">
                  Book Title
                </label>
                <input
                  value={book.title}
                  readOnly
                  className="w-full p-3 rounded-lg bg-[#f1ede4] border border-[#e5dfd2] text-[#26352d]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-[#26352d]">
                  Your Name
                </label>
                <input
                  value={user.name || ""}
                  readOnly
                  className="w-full p-3 rounded-lg bg-[#f1ede4] border border-[#e5dfd2] text-[#26352d]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-[#26352d]">
                  Your Email
                </label>
                <input
                  value={user.email || ""}
                  readOnly
                  className="w-full p-3 rounded-lg bg-[#f1ede4] border border-[#e5dfd2] text-[#26352d]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-[#26352d]">
                  Borrow Date
                </label>
                <input
                  type="date"
                  value={borrowDate}
                  min={borrowDate}
                  onChange={(e) => setBorrowDate(e.target.value)}
                  required
                  className="w-full p-3 rounded-lg border border-[#e5dfd2] bg-[#faf8f3] text-[#26352d]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-[#26352d]">
                  Return Date
                </label>
                <input
                  type="date"
                  value={returnDate}
                  min={borrowDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  required
                  className="w-full p-3 rounded-lg border border-[#e5dfd2] bg-[#faf8f3] text-[#26352d]"
                />
              </div>

              <button
                type="submit"
                disabled={borrowing || !isAvailable}
                className="w-full py-3.5 rounded-lg bg-[#285943] text-white font-semibold hover:bg-[#1e4433] disabled:opacity-50"
              >
                {borrowing ? "Processing..." : "Confirm Borrow"}
              </button>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}