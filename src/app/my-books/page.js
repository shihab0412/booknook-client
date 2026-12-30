
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Edit,
  Trash2,
  X,
  Plus,
  Loader2,
  Save,
  Library,
} from "lucide-react";
import { toast } from "react-toastify";
import { useSession, authFetch } from "@/lib/auth-client";

const API_URL = "http://localhost:5000";

const categories = ["Fiction", "Science", "History", "Kids", "Others"];

export default function MyBooksPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const user = session?.user;

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingBook, setEditingBook] = useState(null);
  const [deletingBook, setDeletingBook] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "Fiction",
    image: "",
    description: "",
    totalCopies: 1,
  });

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  // Fetch user's books (GET is public)
  const fetchMyBooks = async () => {
    if (!user?.email) return;

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/books`);

      if (!response.ok) {
        throw new Error("Failed to load books");
      }

      const data = await response.json();

      const myBooks = data.filter(
        (book) =>
          book.addedBy?.email?.toLowerCase() ===
          user.email.toLowerCase()
      );

      setBooks(myBooks);
    } catch (error) {
      console.error(error);
      toast.error("Could not load your books.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.email) {
      fetchMyBooks();
    }
  }, [user?.email]);

  const openEditModal = (book) => {
    setEditingBook(book);

    setFormData({
      title: book.title || "",
      author: book.author || "",
      category: book.category || "Fiction",
      image: book.image || "",
      description: book.description || "",
      totalCopies: book.totalCopies || 1,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: name === "totalCopies" ? Number(value) : value,
    }));
  };

  // Update book with JWT
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.author.trim() ||
      !formData.image.trim() ||
      !formData.description.trim()
    ) {
      toast.error("Please fill in all fields.");
      return;
    }

    if (
      !Number.isInteger(formData.totalCopies) ||
      formData.totalCopies < 1
    ) {
      toast.error("Total copies must be at least 1.");
      return;
    }

    try {
      setSaving(true);

      const response = await authFetch(
        `${API_URL}/books/${editingBook._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not update book.");
      }

      toast.success("Book updated successfully!");

      setEditingBook(null);
      fetchMyBooks();
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  // Delete book with JWT
  const handleDelete = async () => {
    if (!deletingBook) return;

    try {
      setDeleting(true);

      const response = await authFetch(
        `${API_URL}/books/${deletingBook._id}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not delete book.");
      }

      toast.success("Book deleted successfully!");

      setBooks((previous) =>
        previous.filter((book) => book._id !== deletingBook._id)
      );

      setDeletingBook(null);
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Something went wrong.");
    } finally {
      setDeleting(false);
    }
  };

  if (isPending || !user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="w-9 h-9 animate-spin text-[#285943]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f3] px-4 py-12">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#b68b5c] uppercase tracking-widest mb-2">
              Your Reading Collection
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-[#26352d]">
              My Books
            </h1>

            <p className="text-gray-600 mt-2">
              Manage the books you have added to BookNook.
            </p>
          </div>

          <Link
            href="/add-book"
            className="inline-flex items-center justify-center gap-2 bg-[#285943] hover:bg-[#1d4432] text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            <Plus size={19} />
            Add New Book
          </Link>
        </div>

        {/* Book Count */}
        <div className="bg-white border border-[#e5dfd2] rounded-2xl p-6 mb-8 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#eaf1eb] flex items-center justify-center text-[#285943]">
              <Library size={25} />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Total Books Added
              </p>

              <h2 className="text-2xl font-bold text-[#26352d]">
                {books.length}
              </h2>
            </div>
          </div>
        </div>

        {/* Loading and Books */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-9 h-9 animate-spin text-[#285943]" />
          </div>
        ) : books.length === 0 ? (
          <div className="bg-white border border-[#e5dfd2] rounded-2xl text-center py-20 px-5">
            <div className="w-20 h-20 rounded-full bg-[#eaf1eb] flex items-center justify-center mx-auto mb-5">
              <BookOpen size={38} className="text-[#285943]" />
            </div>

            <h2 className="text-2xl font-bold text-[#26352d] mb-3">
              No Books Added Yet
            </h2>

            <p className="text-gray-500 max-w-md mx-auto mb-7">
              You haven't added any books to your collection.
              Start sharing your favorite books with BookNook!
            </p>

            <Link
              href="/add-book"
              className="inline-flex items-center gap-2 bg-[#285943] hover:bg-[#1d4432] text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              <Plus size={19} />
              Add Your First Book
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {books.map((book) => (
              <div
                key={book._id}
                className="bg-white border border-[#e5dfd2] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
              >
                <div className="relative h-64 bg-[#f1ede4]">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />

                  <span className="absolute top-4 left-4 bg-[#285943] text-white text-xs font-semibold px-3 py-2 rounded-full">
                    {book.category}
                  </span>
                </div>

                <div className="p-5">
                  <h2 className="text-xl font-bold text-[#26352d] mb-1 line-clamp-1">
                    {book.title}
                  </h2>

                  <p className="text-gray-500 text-sm mb-4">
                    By {book.author}
                  </p>

                  <div className="flex justify-between text-sm border-t border-[#eee9df] pt-4 mb-5">
                    <span className="text-gray-500">
                      Total Copies
                    </span>

                    <span className="font-semibold text-[#26352d]">
                      {book.totalCopies}
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => openEditModal(book)}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#285943] hover:bg-[#1d4432] text-white py-3 rounded-xl font-semibold transition"
                    >
                      <Edit size={17} />
                      Edit
                    </button>

                    <button
                      onClick={() => setDeletingBook(book)}
                      className="flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-3 rounded-xl font-semibold transition"
                      aria-label={`Delete ${book.title}`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingBook && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#faf8f3] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">

            <div className="flex items-center justify-between p-6 border-b border-[#e5dfd2]">
              <div>
                <h2 className="text-2xl font-bold text-[#26352d]">
                  Edit Book
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Update your book information.
                </p>
              </div>

              <button
                onClick={() => setEditingBook(null)}
                className="p-2 rounded-full hover:bg-[#e5dfd2] text-[#26352d]"
                aria-label="Close edit modal"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="p-6 space-y-5">

              <div>
                <label className="block text-sm font-semibold text-[#26352d] mb-2">
                  Book Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl border border-[#e5dfd2] bg-white text-[#26352d] outline-none focus:ring-2 focus:ring-[#285943]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#26352d] mb-2">
                  Author
                </label>

                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl border border-[#e5dfd2] bg-white text-[#26352d] outline-none focus:ring-2 focus:ring-[#285943]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-[#26352d] mb-2">
                    Category
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full p-3 rounded-xl border border-[#e5dfd2] bg-white text-[#26352d] outline-none focus:ring-2 focus:ring-[#285943]"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#26352d] mb-2">
                    Total Copies
                  </label>

                  <input
                    type="number"
                    name="totalCopies"
                    min="1"
                    value={formData.totalCopies}
                    onChange={handleChange}
                    required
                    className="w-full p-3 rounded-xl border border-[#e5dfd2] bg-white text-[#26352d] outline-none focus:ring-2 focus:ring-[#285943]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#26352d] mb-2">
                  Book Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl border border-[#e5dfd2] bg-white text-[#26352d] outline-none focus:ring-2 focus:ring-[#285943]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#26352d] mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  required
                  className="w-full p-3 rounded-xl border border-[#e5dfd2] bg-white text-[#26352d] outline-none focus:ring-2 focus:ring-[#285943] resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingBook(null)}
                  className="flex-1 py-3 rounded-xl border border-[#285943] text-[#285943] font-semibold hover:bg-[#eaf1eb] transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#285943] hover:bg-[#1d4432] text-white font-semibold disabled:opacity-60 transition"
                >
                  {saving ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Save size={18} />
                  )}

                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingBook && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-7 shadow-2xl text-center">

            <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-5">
              <Trash2 size={30} className="text-red-500" />
            </div>

            <h2 className="text-2xl font-bold text-[#26352d] mb-3">
              Delete This Book?
            </h2>

            <p className="text-gray-500 mb-7">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#26352d]">
                {deletingBook.title}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setDeletingBook(null)}
                disabled={deleting}
                className="flex-1 py-3 rounded-xl border border-[#e5dfd2] text-[#26352d] font-semibold hover:bg-[#faf8f3] transition"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold disabled:opacity-60 transition"
              >
                {deleting ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Trash2 size={18} />
                )}

                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
