'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import Navbar from '../../components/Navbar';
import { useCart } from '../../context/CartContext';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ cart }),
      });

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      } else {
        console.error('Failed to create checkout session');
        setIsCheckingOut(false);
      }
    } catch (error) {
      console.error('Error during checkout:', error);
      setIsCheckingOut(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen flex-1 bg-black py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <h1 className="mb-12 text-4xl font-bold">Shopping Cart</h1>

          {cart.length > 0 ? (
            <div className="grid gap-12 lg:grid-cols-3">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-6 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4 sm:p-6"
                    >
                      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-zinc-800 sm:h-32 sm:w-32">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-bold text-white sm:text-xl">{item.name}</h3>
                            <p className="text-sm text-zinc-500">{item.category}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-zinc-500 transition-colors hover:text-red-400"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-4">
                          <div className="flex items-center rounded-lg bg-black p-1 ring-1 ring-zinc-800">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-10 text-center text-sm font-bold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          <span className="text-lg font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 rounded-3xl bg-zinc-900 p-8">
                  <h2 className="mb-6 text-xl font-bold">Order Summary</h2>
                  <div className="space-y-4 border-b border-zinc-800 pb-6">
                    <div className="flex justify-between text-zinc-400">
                      <span>Subtotal ({cart.length} items)</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Shipping</span>
                      <span className="text-green-500 font-medium">Free</span>
                    </div>
                  </div>
                  <div className="mt-6 flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                    className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 text-base font-bold text-black transition-all hover:bg-zinc-200 disabled:opacity-50"
                  >
                    {isCheckingOut ? 'Processing...' : 'Checkout'}
                    {!isCheckingOut && <ArrowRight className="h-5 w-5" />}
                  </button>
                  <p className="mt-4 text-center text-[10px] uppercase tracking-widest text-zinc-500">
                    Secure checkout powered by Stripe.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-zinc-900">
                <ShoppingBag className="h-10 w-10 text-zinc-700" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Your cart is empty</h3>
              <p className="mb-8 text-zinc-500">Looks like you haven&apos;t added any products to your cart yet.</p>
              <Link
                href="/products"
                className="flex h-14 items-center justify-center gap-2 rounded-full bg-white px-8 text-base font-bold text-black transition-all hover:bg-zinc-200"
              >
                Go to Shop
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
