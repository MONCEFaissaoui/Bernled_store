import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { CartItem } from '../../../types';

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      // @ts-expect-error - Stripe versioning in this environment is non-standard
      apiVersion: '2025-01-27.acacia',
    })
  : null;

export async function POST(req: Request) {
  try {
    const { cart } = (await req.json()) as { cart: CartItem[] };

    if (!cart || cart.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    const origin = req.headers.get('origin');

    // If Stripe is not configured, provide a mock success URL for demonstration
    if (!stripe) {
      console.warn('STRIPE_SECRET_KEY is not set. Using mock checkout.');
      return NextResponse.json({
        url: `${origin}/checkout/success`,
      });
    }

    const lineItems = cart.map((item) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          description: item.description,
          images: [item.image],
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${origin}/checkout/success`,
      cancel_url: `${origin}/checkout/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: unknown) {
    console.error('Stripe error:', err);
    const errorMessage = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
