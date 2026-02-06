"use client";
import React from "react";
import { useRouter } from "next/navigation";

const services = [
  { id: 1, title: "Website Development", desc: "Professional websites for company profiles & landing pages.", price: 500, popular: true },
  { id: 2, title: "UI/UX Design", desc: "Modern, user-friendly design ready for development.", price: 150 },
  { id: 3, title: "SEO Optimization", desc: "Boost your website ranking on Google.", price: 200 },
  { id: 4, title: "E-Commerce Solution", desc: "Complete online store with payment system.", price: 700 },
  { id: 5, title: "Landing Page", desc: "Fast and attractive promotional pages.", price: 100 },
  { id: 6, title: "Mobile App Design", desc: "UI/UX design for mobile apps.", price: 300, popular: true },
  { id: 7, title: "Branding & Identity", desc: "Logo, color palette, and brand guidelines.", price: 250 },
  { id: 8, title: "Website Maintenance", desc: "Regular content updates and security.", price: 100 },
];

export default function Page() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-100 p-10 font-sans">
      <section className="text-center py-20">
        <h1 className="text-5xl font-bold mb-4 text-black">Build Professional Digital Products</h1>
        <p className="text-gray-700 text-lg max-w-3xl mx-auto">
          Our software house helps businesses grow with websites, apps, design, and ready-to-use digital strategies.
        </p>
      </section>

      <section className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
        {services.map((service) => (
          <div
            key={service.id}
            className="relative p-6 border rounded-2xl bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-transform duration-300 cursor-pointer"
            onClick={() => router.push(`/services/${service.id}`)}
          >
            {service.popular && (
              <span className="absolute -top-3 right-4 bg-black text-white text-xs px-3 py-1 rounded-full">Popular</span>
            )}

            <h3 className="text-xl font-semibold mb-2 text-black">{service.title}</h3>
            <p className="text-gray-700 mb-4">{service.desc}</p>
            <p className="font-bold text-black mb-4">${service.price}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
