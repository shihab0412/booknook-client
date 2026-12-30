
"use client";
import { API_URL } from "@/lib/api";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, authFetch } from "@/lib/auth-client";
import { toast } from "react-toastify";
import {
  BookOpen,
  UserRound,
  Mail,
  ImagePlus,
  Upload,
  LoaderCircle,
  Plus,
} from "lucide-react";

const categories = ["Fiction", "Science", "History", "Kids", "Others"];

export default function AddBookPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const user = session?.user;

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "Fiction",
    description: "",
    totalCopies: "1",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5 MB.");
      return;
    }

    setPreview(URL.createObjectURL(file));
  };

  const uploadImage = async (file) => {
    const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

    if (!apiKey) {
      throw new Error("Image upload API key is not configured.");
    }

    const imageData = new FormData();
    imageData.append("image", file);

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${apiKey}`,
      {
        method: "POST",
        body: imageData,
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error?.message || "Image upload failed.");
    }

    return result.data.url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please login to add a book.");
      router.push("/login");
      return;
    }

    const file = e.currentTarget.image.files?.[0];

    if (!file) {
      toast.error("Please select a book image.");
      return;
    }

    if (Number(formData.totalCopies) < 1) {
      toast.error("Total copies must be at least 1.");
      return;
    }

    setLoading(true);

    try {
      setUploading(true);

      const imageUrl = await uploadImage(file);

      setUploading(false);

      const bookData = {
        title: formData.title.trim(),
        author: formData.author.trim(),
        category: formData.category,
        image: imageUrl,
        description: formData.description.trim(),
        totalCopies: Number(formData.totalCopies),
        addedBy: {
          name: user.name,
          email: user.email,
        },
      };

      // Send JWT token with protected API request
      const response = authFetch(`${API_URL}/books`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bookData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || result.error || "Could not add book."
        );
      }

      toast.success("Book added successfully!");

      router.push("/books");
      router.refresh();
    } catch (error) {
      console.error("Add Book Error:", error);
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
      setUploading(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#faf8f3]">
        <LoaderCircle className="animate-spin text-[#285943]" size={40} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#faf8f3] px-4">
        <div className="rounded-3xl border border-[#e5dfd2] bg-white p-10 text-center shadow-lg">
          <BookOpen className="mx-auto mb-4 text-[#285943]" size={45} />

          <h2 className="text-2xl font-bold text-[#26352d]">
            Login Required
          </h2>

          <p className="mt-2 text-gray-500">
            Please login to add a new book.
          </p>

          <button
            onClick={() => router.push("/login")}
            className="mt-6 rounded-xl bg-[#285943] px-7 py-3 font-bold text-white hover:bg-[#26352d]"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f3] px-4 py-12">
      <div className="mx-auto max-w-3xl">

        <div className="mb-9 text-center">
          <span className="inline-block rounded-full bg-[#285943]/10 px-5 py-2 text-xs font-bold tracking-widest text-[#285943]">
            SHARE YOUR FAVORITE READS
          </span>

          <h1 className="mt-4 text-3xl font-extrabold text-[#26352d] sm:text-5xl">
            Add a New Book
          </h1>

          <p className="mt-3 text-gray-500">
            Add a book to our library and share the joy of reading.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#e5dfd2] bg-white p-6 shadow-xl sm:p-10"
        >
          <div className="mb-8 flex items-center gap-3 border-b border-[#e5dfd2] pb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#285943]/10 text-[#285943]">
              <BookOpen size={25} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#26352d]">
                Book Information
              </h2>

              <p className="text-sm text-gray-500">
                Fill in the details below.
              </p>
            </div>
          </div>

          <div className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#26352d]">
                Book Title *
              </label>

              <input
                type="text"
                name="title"
                placeholder="Enter book title"
                value={formData.title}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#e5dfd2] bg-[#f1ede4] px-4 py-3 text-[#26352d] outline-none focus:ring-2 focus:ring-[#285943]"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#26352d]">
                Author Name *
              </label>

              <input
                type="text"
                name="author"
                placeholder="Enter author name"
                value={formData.author}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#e5dfd2] bg-[#f1ede4] px-4 py-3 text-[#26352d] outline-none focus:ring-2 focus:ring-[#285943]"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#26352d]">
                Category *
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#e5dfd2] bg-[#f1ede4] px-4 py-3 text-[#26352d] outline-none focus:ring-2 focus:ring-[#285943]"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#26352d]">
                Book Image *
              </label>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#b8c7bb] bg-[#faf8f3] p-6 transition hover:border-[#285943]">
                {preview ? (
                  <img
                    src={preview}
                    alt="Book preview"
                    className="mb-4 h-52 w-full rounded-xl object-contain"
                  />
                ) : (
                  <ImagePlus size={42} className="mb-3 text-[#285943]" />
                )}

                <span className="font-bold text-[#285943]">
                  <Upload className="mr-2 inline" size={17} />
                  Choose Book Image
                </span>

                <span className="mt-2 text-xs text-gray-500">
                  JPG, PNG or WEBP · Maximum 5 MB
                </span>

                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  required
                />
              </label>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#26352d]">
                Short Description *
              </label>

              <textarea
                name="description"
                rows={4}
                placeholder="Write a short description about this book..."
                value={formData.description}
                onChange={handleChange}
                className="w-full resize-none rounded-xl border border-[#e5dfd2] bg-[#f1ede4] px-4 py-3 text-[#26352d] outline-none focus:ring-2 focus:ring-[#285943]"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#26352d]">
                Total Copies *
              </label>

              <input
                type="number"
                name="totalCopies"
                min="1"
                value={formData.totalCopies}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#e5dfd2] bg-[#f1ede4] px-4 py-3 text-[#26352d] outline-none focus:ring-2 focus:ring-[#285943]"
                required
              />
            </div>
          </div>

          <div className="mt-8 border-t border-[#e5dfd2] pt-6">
            <h3 className="mb-4 font-bold text-[#26352d]">
              Added By
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-500">
                  User Name
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-[#e5dfd2] bg-[#f1ede4] px-4 py-3 text-sm text-[#26352d]">
                  <UserRound size={18} className="text-[#285943]" />
                  <span className="truncate">{user.name}</span>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-500">
                  User Email
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-[#e5dfd2] bg-[#f1ede4] px-4 py-3 text-sm text-[#26352d]">
                  <Mail size={18} className="shrink-0 text-[#285943]" />
                  <span className="truncate">{user.email}</span>
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || uploading}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#285943] py-4 font-bold text-white transition hover:bg-[#26352d] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle size={20} className="animate-spin" />
                {uploading ? "Uploading Image..." : "Adding Book..."}
              </>
            ) : (
              <>
                <Plus size={20} />
                Add Book to Library
              </>
            )}
          </button>

        </form>
      </div>
    </div>
  );
}
