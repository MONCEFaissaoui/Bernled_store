'use client';

import { useState } from 'react';
import Navbar from '../../components/Navbar';
import ProductCard from '../../components/ProductCard';
import { products } from '../../lib/data';
import { Category } from '../../types';
import { Search, SlidersHorizontal } from 'lucide-react';

const categories: (Category | 'All')[] = ['All', 'Bulbs', 'Smart Strips', 'Architectural'];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<(Category | 'All')>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar />
      <main className="min-h-screen flex-1 bg-black py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <h1 className="mb-4 text-4xl font-bold">Product Catalog</h1>
            <p className="text-zinc-400">Discover our range of premium LED lighting solutions.</p>
          </div>

          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                    activeCategory === category
                      ? 'bg-white text-black'
                      : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative max-w-md lg:w-96">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-zinc-800 bg-zinc-900/50 py-3 pl-12 pr-6 text-sm text-white placeholder-zinc-500 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50"
              />
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-zinc-900">
                <SlidersHorizontal className="h-10 w-10 text-zinc-700" />
              </div>
              <h3 className="mb-2 text-xl font-bold">No products found</h3>
              <p className="text-zinc-500">Try adjusting your filters or search query.</p>
              <button
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-6 text-sm font-bold text-white underline underline-offset-4"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
