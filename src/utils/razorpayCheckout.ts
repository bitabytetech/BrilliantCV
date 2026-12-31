'use client';

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
  };
  theme?: {
    color?: string;
  };
  handler: (response: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open: () => void };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve(false);
    if (window.Razorpay) return resolve(true);

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function startRazorpayProCheckout(callbacks: {
  onSuccess: () => void;
  onError: (msg: string) => void;
  onRequireLogin: () => void;
}) {
  try {
    const orderRes = await fetch('/api/payments/create-order', { method: 'POST' });
    const orderData = await orderRes.json();

    if (orderRes.status === 401) {
      callbacks.onRequireLogin();
      return;
    }

    if (!orderRes.ok) {
      callbacks.onError(orderData.error || 'Unable to start Razorpay checkout.');
      return;
    }

    const loaded = await loadRazorpayScript();
    if (!loaded || !window.Razorpay) {
      callbacks.onError('Failed to load Razorpay Checkout SDK.');
      return;
    }

    const rzp = new window.Razorpay({
      key: orderData.keyId,
      amount: orderData.amount,
      currency: orderData.currency,
      name: 'BrilliantCV — A BitaByte Product',
      description: 'Pro Plan (Monthly) — All 10 Templates & Unlimited Exports',
      order_id: orderData.orderId,
      prefill: {
        name: orderData.user?.name,
        email: orderData.user?.email,
      },
      theme: {
        color: '#0B2B59',
      },
      handler: async (response) => {
        const verifyRes = await fetch('/api/payments/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(response),
        });
        const verifyData = await verifyRes.json();
        if (!verifyRes.ok) {
          callbacks.onError(verifyData.error || 'Payment verification failed.');
          return;
        }
        callbacks.onSuccess();
      },
    });

    rzp.open();
  } catch {
    callbacks.onError('Payment failed. Please try again.');
  }
}
