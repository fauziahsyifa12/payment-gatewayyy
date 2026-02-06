"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

const services = [
  {
    id: 1,
    title: "Website Development",
    desc: "Professional websites for company profiles, landing pages, and business needs.",
    price: 500,
  },
  {
    id: 2,
    title: "UI/UX Design",
    desc: "Modern and user-friendly UI/UX design ready for development.",
    price: 150,
  },
  {
    id: 3,
    title: "SEO Optimization",
    desc: "Improve your website ranking and visibility on Google.",
    price: 200,
  },
  {
    id: 4,
    title: "E-Commerce Solution",
    desc: "Complete online store with admin dashboard and payment-ready setup.",
    price: 700,
  },
  {
    id: 5,
    title: "Landing Page",
    desc: "High-converting landing page for marketing campaigns.",
    price: 100,
  },
  {
    id: 6,
    title: "Mobile App Design",
    desc: "Professional UI/UX design for Android & iOS apps.",
    price: 300,
  },
  {
    id: 7,
    title: "Branding & Identity",
    desc: "Logo design, color palette, and brand identity system.",
    price: 250,
  },
  {
    id: 8,
    title: "Website Maintenance",
    desc: "Monthly maintenance, updates, and security monitoring.",
    price: 100,
  },
];

export default function ServiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const serviceId = Number(params.id);

  const service = services.find((s) => s.id === serviceId);

  const [quantity, setQuantity] = useState(1);

  if (!service) {
    return <div className="p-10">Service not found</div>;
  }

  const total = service.price * quantity;

  return (
    <main className="min-h-screen bg-gray-100 p-10 font-sans">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        
        {/* LEFT - DETAIL */}
        <section className="md:col-span-2 bg-white p-8 rounded-2xl shadow">
          <h1 className="text-4xl font-bold mb-4">{service.title}</h1>
          <p className="text-gray-700 leading-relaxed mb-6">
            {service.desc}
          </p>

          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Professional workflow</li>
            <li>Business-ready output</li>
            <li>Support & documentation</li>
          </ul>
        </section>

        {/* RIGHT - ORDER CARD */}
        <aside className="bg-white p-6 rounded-2xl shadow h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          <p className="text-gray-700 mb-2">
            Price: <span className="font-semibold">${service.price}</span>
          </p>

          <label className="block text-sm mb-1 mt-4">Quantity</label>
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full border rounded px-3 py-2 mb-4"
          />

          <p className="text-lg font-bold mb-6">
            Total: ${total}
          </p>

          <button
            onClick={() =>
              router.push(`/checkout?serviceId=${service.id}&quantity=${quantity}`)
            }
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition"
          >
            Continue to Checkout
          </button>
        </aside>
      </div>
    </main>
  );
}
