'use client'

import { useEffect, useRef, useState } from "react";

interface SquareCheckoutProps {
  price: number;
  quantity?: number;
  shipping?: { name: string; address: string };
  onPaymentSuccess: () => void;
}

export default function SquareCheckout({
  price,
  quantity = 1,
  shipping = { name: '', address: '' },
  onPaymentSuccess
}: SquareCheckoutProps) {
  const paymentFormRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const totalPrice = price * quantity;

  useEffect(() => {
    if (!paymentFormRef.current) return;

    const script = document.createElement("script");
    script.src = "https://sandbox.web.squarecdn.com/v1/square.js";
    script.async = true;
    script.onload = async () => {
      // @ts-ignore
      const payments = window.Square.payments("sandbox-sq0idb-ebV20E1ORGuXS3r-xFGKKQ", "EAAAlxx3BxdRhgbdYZRztnB50S_SpYERpsBN0JPjP9BP1HFAy_pklF2Bw16ORa9s");
      const card = await payments.card();
      await card.attach("#card-container");

      const button = document.getElementById("sq-pay-button");
      button?.addEventListener("click", async () => {
        const result = await card.tokenize();
        if (result.status === "OK") {
          alert("Payment successful!");
          onPaymentSuccess();
        } else {
          alert("Payment failed");
        }
      });

      setLoaded(true);
    };

    document.body.appendChild(script);
  }, [onPaymentSuccess, quantity, shipping, totalPrice]);

  return (
    <div className="mt-4">
      <div id="card-container" className="mb-2"></div>
      <button
        id="sq-pay-button"
        disabled={!loaded}
        className={`w-full px-6 py-2 rounded font-bold text-white ${loaded ? 'bg-red hover:bg-white hover:text-red transition' : 'bg-grey cursor-not-allowed'}`}
      >
        Pay ${totalPrice}
      </button>
    </div>
  );
}
