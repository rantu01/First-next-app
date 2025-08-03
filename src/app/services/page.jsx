"use client";
import React from "react";
import { useRouter } from "next/navigation";

// Fake services data
const services = [
  { id: 1, name: "Web Design", description: "Professional web design service" },
  { id: 2, name: "SEO Optimization", description: "Boost your Google ranking" },
  { id: 3, name: "App Development", description: "Mobile and web app solutions" },
];

export default function ServicesPage() {
  const router = useRouter();
  const handleViewDetails = (id) => {
    router.push(`/services/${id}`);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Services</h1>

      <div className="grid gap-4">
        {services.map((service) => (
          <div key={service.id} className="p-4 border rounded shadow">
            <h2 className="text-xl font-semibold">{service.name}</h2>
            <p className="text-gray-600">{service.description}</p>
            <button
              className="mt-2 px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
              onClick={() => handleViewDetails(service.id)}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
