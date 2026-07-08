import Link from 'next/link';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { products } from '../lib/data';
import { ArrowRight, Zap, Shield, Sparkles } from 'lucide-react';

export default function Home() {
  const featuredProducts = products.filter(p => p.featured);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden py-20">
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-blue-900/20 via-black to-black" />
          <div className="absolute inset-0 z-0 opacity-30 bg-[radial-gradient(circle_at_50%_-20%,#3b82f6,transparent_60%)]" />

          <div className="container relative z-10 mx-auto px-4 text-center sm:px-6">
            <div className="mx-auto max-w-4xl">
              <span className="mb-4 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-400">
                Next Generation Lighting
              </span>
              <h1 className="mb-8 text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
                Illuminating <br />
                <span className="bg-gradient-to-r from-white via-zinc-400 to-zinc-600 bg-clip-text text-transparent">
                  Pure Excellence
                </span>
              </h1>
              <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-400 sm:text-xl">
                Experience the precision engineering of BERN LED. Professional architectural lighting and smart home solutions designed for those who demand more from their space.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/products"
                  className="flex h-14 items-center justify-center gap-2 rounded-full bg-white px-8 text-base font-bold text-black transition-all hover:bg-zinc-200"
                >
                  Shop the Collection
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="flex h-14 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/50 px-8 text-base font-bold text-white backdrop-blur-sm transition-all hover:bg-zinc-800"
                >
                  Our Philosophy
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-y border-zinc-900 bg-zinc-950 py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid gap-12 md:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 ring-1 ring-zinc-800">
                  <Zap className="h-8 w-8 text-blue-500" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">Unrivaled Efficiency</h3>
                <p className="text-zinc-500">Industry-leading lumens per watt, reducing energy consumption without compromising on intensity.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 ring-1 ring-zinc-800">
                  <Shield className="h-8 w-8 text-blue-500" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">5-Year Warranty</h3>
                <p className="text-zinc-500">Every BERN LED product is built to last. We stand behind our engineering with a comprehensive guarantee.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 ring-1 ring-zinc-800">
                  <Sparkles className="h-8 w-8 text-blue-500" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">Spectrum Precision</h3>
                <p className="text-zinc-500">Advanced CRI 95+ technology ensures colors look natural, vibrant, and exactly as intended.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-32">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="mb-16 flex flex-col items-end justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="mb-4 text-3xl font-bold sm:text-4xl">The Signature Series</h2>
                <p className="text-zinc-400">Our most acclaimed lighting solutions, trusted by architects and designers worldwide.</p>
              </div>
              <Link href="/products" className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-zinc-400 transition-colors hover:text-white">
                View All Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-32 px-4 sm:px-6">
          <div className="container mx-auto">
            <div className="relative overflow-hidden rounded-3xl bg-zinc-900 px-8 py-20 text-center sm:px-16">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#1e3a8a,transparent_80%)] opacity-30" />
              <div className="relative z-10 mx-auto max-w-2xl">
                <h2 className="mb-6 text-3xl font-bold sm:text-4xl">Transform Your Space Today</h2>
                <p className="mb-10 text-zinc-400">Join thousands of homeowners and professionals who have switched to the superior quality of BERN LED.</p>
                <Link
                  href="/products"
                  className="inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-base font-bold text-black transition-all hover:bg-zinc-200"
                >
                  Explore the Catalog
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-900 bg-black py-12">
        <div className="container mx-auto px-4 text-center text-sm text-zinc-600 sm:px-6">
          <p>&copy; {new Date().getFullYear()} BERN LED. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
