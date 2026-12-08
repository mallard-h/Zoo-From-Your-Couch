"use client";
/*
 * Author: Munachi Amadike
 * Date: December 7th, 2026
 * Description: This is the error page for /animals/[id], which Next.js shows if something goes wrong while loading.
 *              It takes the error and a reset function from Next.js and logs the error to the console.
 *              It outputs a friendly message with a Try again button and a link back to the animals list.
 *              Visitors never see the actual error message.
 */

import { useEffect } from "react";
import Link from "next/link";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorPage = ({ error, reset }: ErrorPageProps) => {
  // Log for developers only
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="max-w-xl mx-auto w-full p-6">
      <div
        role="alert"
        className="rounded-xl border border-[#D6CFC1] bg-white p-6 text-center shadow-sm"
      >
        <h2 className="text-2xl font-bold text-[#2E7D32]">
          Oh no, we scared the animal off!
        </h2>

        <p className="mt-2 text-[#5D5148]">
          We couldn&apos;t load this animal&apos;s details. Please try again, or head back
          to see the rest of the zoo.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="rounded-lg bg-[#2E7D32] px-5 py-2 font-semibold text-white hover:bg-[#256528] transition-colors cursor-pointer"
          >
            Try again
          </button>

          <Link
            href="/animals"
            className="rounded-lg bg-[#FFB300] px-5 py-2 font-semibold text-[#3E342E] hover:bg-[#E6A100] transition-colors"
          >
            Back to all animals
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ErrorPage;
