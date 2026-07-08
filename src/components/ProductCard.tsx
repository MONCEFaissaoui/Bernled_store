'use client';

import Image from 'next/image';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-zinc-700">
      <div className="aspect-square relative overflow-hidden bg-zinc-800">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Plus className="h-6 w-6" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
            {product.category}
          </span>
          <h3 className="text-lg font-semibold leading-tight text-white">{product.name}</h3>
        </div>
        <p className="mb-4 line-clamp-2 text-sm text-zinc-400">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold">${product.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
