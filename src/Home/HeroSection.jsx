import { useEffect, useState } from "react";

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  const slides = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=80",
      title: "SHAPING SPACES THROUGH",
      subtitle: "INTELLIGENT ILLUMINATION",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
      title: "DESIGNING THE FUTURE OF",
      subtitle: "ARCHITECTURAL LIGHTING",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            current === index ? "z-10 opacity-100" : "z-0 opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.subtitle}
            className={`h-full w-full object-cover transition-transform duration-[4000ms] ease-linear ${
              current === index ? "scale-110" : "scale-100"
            }`}
          />
          <div className="absolute inset-0 bg-black/45" />

          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-16">
              <h2 className="text-[22px] tracking-[4px] text-white md:text-[34px]">
                {slide.title}
              </h2>
              <h3 className="mt-2 text-[22px] tracking-[4px] text-white md:text-[34px]">
                {slide.subtitle}
              </h3>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}