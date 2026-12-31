import { Suspense } from "react";
import BookDetailsClient from "./BookDetailsClient";

export default function BookDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      }
    >
      <BookDetailsClient />
    </Suspense>
  );
}