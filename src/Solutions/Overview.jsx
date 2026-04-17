import React from "react";

export default function Overview() {
  const steps = [
    { id: 1, title: "Design" },
    { id: 2, title: "Development" },
    { id: 3, title: "Manufacturing" },
    { id: 4, title: "Installation" },
    { id: 5, title: "Testing" },
    { id: 6, title: "Commissioning" },
  ];

  return (
    <section className="py-16 bg-black text-center">
      {/* Title */}
      <h2 className="text-white text-2xl md:text-3xl font-semibold mb-10">
        6 Stages of Turnkey Delivery
      </h2>

      {/* Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-4">
        {steps.map((step) => (
          <div
            key={step.id}
            className="flex flex-col items-center justify-center p-6 rounded-xl transition hover:bg-white/10"
          >
            {/* Number */}
            <div
              className="text-5xl font-bold text-transparent"
              style={{ WebkitTextStroke: "1px white" }}
            >
              {String(step.id).padStart(2, "0")}
            </div>

            {/* Title */}
            <div className="mt-2 text-gray-300 text-lg font-medium">
              {step.title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}