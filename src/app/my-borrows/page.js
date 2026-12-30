
"use client";
import { API_URL } from "@/lib/api";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { BookOpen, CalendarDays, RotateCcw } from "lucide-react";
import { toast } from "react-toastify";
import { useSession, authFetch } from "@/lib/auth-client";

export default function MyBorrowsPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [returningId, setReturningId] = useState(null);

  const user = session?.user;

  const fetchBorrows = useCallback(async () => {
    if (!user?.email) return;

    try {
      setLoading(true);

      const response = await authFetch(
       `${API_URL}/borrows?email=${encodeURIComponent(user.email)}`
      );

      if (!response.ok) {
        throw new Error("Failed to load borrowed books");
      }

      const data = await response.json();
      setBorrows(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      toast.error("Could not load your borrowed books.");
    } finally {
      setLoading(false);
    }
  }, [user?.email]);

  useEffect(() => {
    if (isPending) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    fetchBorrows();
  }, [isPending, user, router, fetchBorrows]);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const handleReturn = async (borrowId) => {
    try {
      setReturningId(borrowId);

      const response = await authFetch(
      `${API_URL}/borrows/${borrowId}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to return book");
      }

      toast.success("Book returned successfully!");

      setBorrows((previous) =>
        previous.filter((borrow) => borrow._id !== borrowId)
      );
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Could not return the book.");
    } finally {
      setReturningId(null);
    }
  };

  if (isPending || loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#faf8f3] px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <p className="text-[#b68b5c] font-semibold uppercase tracking-widest text-sm">
            Your Reading Collection
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#26352d] mt-2">
            My Borrowed Books
          </h1>

          <p className="text-gray-500 mt-3">
            Manage your borrowed books and return them when you finish reading.
          </p>
        </div>

        <div className="bg-white border border-[#e5dfd2] rounded-2xl p-5 mb-8 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Total Borrowed Books</p>
            <h2 className="text-3xl font-bold text-[#285943] mt-1">
              {borrows.length}
            </h2>
          </div>

          <div className="w-14 h-14 rounded-full bg-[#e8f0e9] flex items-center justify-center">
            <BookOpen size={28} className="text-[#285943]" />
          </div>
        </div>

        {borrows.length === 0 ? (
          <div className="bg-white border border-[#e5dfd2] rounded-2xl p-12 text-center">
            <BookOpen size={55} className="mx-auto text-[#b68b5c]" />

            <h2 className="text-2xl font-bold text-[#26352d] mt-5">
              No Borrowed Books Yet
            </h2>

            <p className="text-gray-500 mt-3">
              You haven't borrowed any books. Explore our library and find your next read.
            </p>

            <Link
              href="/books"
              className="inline-block mt-7 px-7 py-3 bg-[#285943] text-white rounded-lg font-semibold hover:bg-[#1e4433] transition"
            >
              Browse Books
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-[#e5dfd2] rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="bg-[#f1ede4] text-[#26352d]">
                    <th className="py-5">Book</th>
                    <th>Borrow Date</th>
                    <th>Return Date</th>
                    <th>Status</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {borrows.map((borrow) => (
                    <tr key={borrow._id} className="hover:bg-[#faf8f3]">
                      <td>
                        <div className="flex items-center gap-4 min-w-[200px]">
                          <img
                            src={borrow.bookImage}
                            alt={borrow.bookTitle}
                            className="w-14 h-20 object-cover rounded-lg bg-[#f1ede4]"
                          />

                          <div>
                            <h3 className="font-bold text-[#26352d]">
                              {borrow.bookTitle}
                            </h3>
                            <p className="text-xs text-gray-500 mt-1">
                              BookNook Library
                            </p>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div className="flex items-center gap-2 text-gray-600 whitespace-nowrap">
                          <CalendarDays size={15} />
                          {formatDate(borrow.borrowDate)}
                        </div>
                      </td>

                      <td>
                        <div className="flex items-center gap-2 text-gray-600 whitespace-nowrap">
                          <CalendarDays size={15} />
                          {formatDate(borrow.returnDate)}
                        </div>
                      </td>

                      <td>
                        <span className="px-3 py-1 rounded-full bg-[#e8f0e9] text-[#285943] text-xs font-semibold">
                          Borrowed
                        </span>
                      </td>

                      <td className="text-center">
                        <button
                          onClick={() => handleReturn(borrow._id)}
                          disabled={returningId === borrow._id}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#285943] text-white text-sm font-semibold hover:bg-[#1e4433] disabled:opacity-50 transition"
                        >
                          {returningId === borrow._id ? (
                            <span className="loading loading-spinner loading-xs"></span>
                          ) : (
                            <RotateCcw size={15} />
                          )}

                          Return Book
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
