// app/services/[id]/page.jsx
import React from "react";

// Fake data (can be replaced with API call)
const services = [
  { id: 1, name: "Web Design", description: "Professional web design service" },
  { id: 2, name: "SEO Optimization", description: "Boost your Google ranking" },
  { id: 3, name: "App Development", description: "Mobile and web app solutions" },
];

export default function ServiceDetailPage({ params }) {
  const id = params._id;
  const service = services.find((s) => s.id === parseInt(id));

  if (!service) {
    return <p className="text-red-500 p-4">Service not found!</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{service.name}</h1>
      <p className="mt-2 text-lg">{service.description}</p>
      <p className="mt-4 text-gray-500">Service ID: {service.id}</p>
    </div>
  );
}
