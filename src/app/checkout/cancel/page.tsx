'use client';

import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import { XCircle, ArrowRight } from 'lucide-react';

export default function CancelPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-1 flex-col items-center justify-center bg-black p-4">
        <div className="w-full max-w-md rounded-3xl bg-zinc-900 p-12 text-center">
          <div className="mb-6 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-500/20">
              <XCircle className="h-12 w-12 text-red-500" />
            </div>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-white">Payment Cancelled</h1>
          <p className="mb-10 text-zinc-400">
            The checkout process was cancelled. No charges were made to your account.
          </p>
          <div className="space-y-4">
            <Link
              href="/cart"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 text-base font-bold text-black transition-all hover:bg-zinc-200"
            >
              Back to Cart
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/"
              className="block text-sm font-medium text-zinc-500 hover:text-white"
            >
              Return Home
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
