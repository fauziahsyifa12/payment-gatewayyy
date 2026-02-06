"use client";
import Script from "next/script";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const services = [
  { id: 1, title: "Website Development", price: 500 },
  { id: 2, title: "UI/UX Design", price: 150 },
  { id: 3, title: "SEO Optimization", price: 200 },
  { id: 4, title: "E-Commerce Solution", price: 700 },
  { id: 5, title: "Landing Page", price: 100 },
  { id: 6, title: "Mobile App Design", price: 300 },
  { id: 7, title: "Branding & Identity", price: 250 },
  { id: 8, title: "Website Maintenance", price: 100 },
];

export default function CheckoutPage() {
  const params = useSearchParams();
  const serviceId = Number(params.get("serviceId"));
  const quantity = Number(params.get("quantity")) || 1;

  const service = services.find((s) => s.id === serviceId);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  if (!service) {
    return <div className="p-10">Service not found</div>;
  }

  const total = service.price * quantity;
const handlePay = async () => {
  if (!name || !email || !phone) {
    alert("Please complete your data");
    return;
  }

  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      serviceId: service.id,
      customer: {
        name,
        email,
        phone,
      },
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.error || "Checkout failed");
    return;
  }

  // 🔥 PANGGIL POPUP MIDTRANS
  window.snap.pay(data.token);
};

  return (
    <main className="min-h-screen bg-gray-100 p-10 font-sans">
      <Script
      src="https://app.sandbox.midtrans.com/snap/snap.js"
      data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
      strategy="afterInteractive"
    />

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        
        {/* LEFT - FORM */}
        <section className="md:col-span-2 bg-white p-8 rounded-2xl shadow">
          <h1 className="text-3xl font-bold mb-8">Checkout</h1>

          <div className="space-y-5">
            <div>
              <label className="block text-sm mb-1">Full Name</label>
              <input
                className="w-full border rounded-lg px-4 py-2"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Email Address</label>
              <input
                className="w-full border rounded-lg px-4 py-2"
                placeholder="john@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Phone Number</label>
              <input
                className="w-full border rounded-lg px-4 py-2"
                placeholder="+62 xxxx xxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* RIGHT - SUMMARY */}
        <aside className="bg-white p-6 rounded-2xl shadow h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          <div className="space-y-2 text-gray-700">
            <p>
              Service: <span className="font-medium">{service.title}</span>
            </p>
            <p>
              Price: <span className="font-medium">${service.price}</span>
            </p>
            <p>
              Quantity: <span className="font-medium">{quantity}</span>
            </p>
          </div>

          <div className="border-t my-4"></div>

          <p className="text-xl font-bold mb-6">
            Total: ${total}
          </p>

          <button
  className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition"
  onClick={handlePay}
>
  Proceed to Payment
</button>


          <p className="text-xs text-gray-500 text-center mt-4">
            Secure checkout • No payment processed yet
          </p>
        </aside>
      </div>
    </main>
  );
}
