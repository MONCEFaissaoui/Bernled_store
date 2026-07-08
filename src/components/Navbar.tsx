'use client';

import Link from 'next/link';
import { ShoppingCart, Lightbulb } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tighter">
          <Lightbulb className="h-6 w-6 text-yellow-400" />
          <span>BERN<span className="text-zinc-500">LED</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <Link href="/" className="transition-colors hover:text-white">Home</Link>
          <Link href="/products" className="transition-colors hover:text-white">Products</Link>
          <Link href="/about" className="transition-colors hover:text-white">About</Link>
        </div>

        <Link href="/cart" className="relative p-2 text-zinc-400 transition-colors hover:text-white">
          <ShoppingCart className="h-6 w-6" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-bold text-black">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
