'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import { useCart } from '../../../context/CartContext';
import { CheckCircle, ArrowRight } from 'lucide-react';

export default function SuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-1 flex-col items-center justify-center bg-black p-4">
        <div className="w-full max-w-md rounded-3xl bg-zinc-900 p-12 text-center">
          <div className="mb-6 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20">
              <CheckCircle className="h-12 w-12 text-green-500" />
            </div>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-white">Payment Successful!</h1>
          <p className="mb-10 text-zinc-400">
            Thank you for your purchase. Your premium BERN LED lighting is being prepared for shipment.
          </p>
          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 text-base font-bold text-black transition-all hover:bg-zinc-200"
          >
            Return Home
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </main>
    </>
  );
}
