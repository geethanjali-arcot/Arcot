import { useState } from "react";

export default function LightingSection() {
  const categories = [
    { id: 1, name: "RESIDENTIAL", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85" },
    { id: 2, name: "COMMERCIAL", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2" },
    { id: 3, name: "INDUSTRIAL", image: "https://images.unsplash.com/photo-1565636291297-c881dcf49e35" },
    { id: 4, name: "FACADE", image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2" },
    { id: 5, name: "OFFICE", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72" },
    { id: 6, name: "HOSPITALITY", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa" },
    { id: 7, name: "STADIUM", image: "https://images.unsplash.com/photo-1547347298-4074fc3086f0" },
    { id: 8, name: "OUTDOOR", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
  ];

  const products = [
    { id: 1, name: "COB 1", image: "https://arcotindia.com/img/productsimgs/cobs/zhongshan%20yiwei%20lighting/7.png" },
    { id: 2, name: "COB 2", image: "/img/lighting/cob2.png" },
    { id: 3, name: "COB 3", image: "/img/lighting/cob3.png" },
    { id: 4, name: "Track Light", image: "/img/lighting/track1.png" },
    { id: 5, name: "Spot Light", image: "/img/lighting/spot1.png" },
    { id: 6, name: "Linear Light", image: "/img/lighting/linear1.png" },
    { id: 7, name: "Wall Light", image: "/img/lighting/wall1.png" },
    { id: 8, name: "Flood Light", image: "/img/lighting/flood1.png" },
    { id: 9, name: "High Bay", image: "/img/lighting/highbay1.png" },
    { id: 10, name: "Profile Light", image: "/img/lighting/profile1.png" },
  ];

  const [activeCategory, setActiveCategory] = useState(categories[2]);

  return (
    <section className="w-full bg-[#f3f3f3] py-8">
      <div className="mx-auto max-w-[1800px] px-4">

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">

          {/* LEFT SIDEBAR */}
          <div className="relative border-l border-gray-300 pl-6">

            <h2 className="text-[40px] font-medium text-black">Lighting</h2>
            <p className="text-gray-500 text-sm mb-6">
              Illuminate Life Intelligently
            </p>

            <div className="mb-8 flex items-center gap-4">
              <div className="h-[1px] w-10 bg-gray-300" />
              <span className="tracking-[6px] font-semibold">ARC</span>
            </div>

            <ul className="space-y-6">
              {categories.map((item) => {
                const isActive = activeCategory.id === item.id;

                return (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveCategory(item)}
                      className={`text-left text-[16px] tracking-[1px] ${
                        isActive
                          ? "text-black font-semibold"
                          : "text-gray-500 hover:text-black"
                      }`}
                    >
                      {item.name}
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* DOTS */}
            <div className="absolute left-[-8px] top-[250px] hidden lg:flex flex-col gap-3">
              {categories.map((item) => {
                const isActive = activeCategory.id === item.id;

                return (
                  <span
                    key={item.id}
                    className={`h-3 w-3 rounded-full ${
                      isActive ? "bg-black" : "bg-gray-300"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div>

            {/* BIG IMAGE */}
            <div className="mb-6 overflow-hidden">
              <img
                src={activeCategory.image}
                className="w-full h-[300px] md:h-[450px] lg:h-[650px] object-cover"
              />
            </div>

            {/* PRODUCTS GRID */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">

              {products.map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-200 p-4 flex flex-col items-center justify-center hover:shadow-md transition"
                >
                  <div className="h-[180px] flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full object-contain"
                    />
                  </div>

                  <p className="mt-3 text-sm text-gray-700">
                    {item.name}
                  </p>
                </div>
              ))}

            </div>

            {/* SEE MORE */}
            <div className="text-right mt-5">
              <button className="text-sm hover:underline">
                → See More Products
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}