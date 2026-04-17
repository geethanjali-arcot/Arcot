import { useEffect, useState } from "react";

export default function RDSection() {
  const slides = [
    {
      title: "Smart Pole",
      subtitle: "Where Connectivity Meets Design",
      desktop: "/img/randd/1.png",
      mobile: "/img/randd/7.png",
    },
    {
      title: "Smart Bollard",
      subtitle: "Elegant Outdoor Intelligence",
      desktop: "/img/randd/2.png",
      mobile: "/img/randd/8.png",
    },
    {
      title: "Smart Conference Table",
      subtitle: "Smarter Meetings, Better Spaces",
      desktop: "/img/randd/3.png",
      mobile: "/img/randd/9.png",
    },
    {
      title: "Smart Window Leaf AC",
      subtitle: "Cooling Reinvented for Modern Spaces",
      desktop: "/img/randd/4.png",
      mobile: "/img/randd/10.png",
    },
    {
      title: "Smart Bar Counter",
      subtitle: "Innovation for Premium Hospitality",
      desktop: "/img/randd/5.png",
      mobile: "/img/randd/11.png",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const updateImageByScreen = () => {
      return window.innerWidth < 768;
    };

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    window.addEventListener("resize", updateImageByScreen);

    return () => {
      clearInterval(timer);
      window.removeEventListener("resize", updateImageByScreen);
    };
  }, [slides.length]);

  return (
    <section className="w-full bg-[#f3f3f3]">
      {/* Header */}
      <div className="px-4 py-6 mt-1 md:px-8 lg:px-10">
        <h2 className="text-[22px] font-medium leading-tight text-black md:text-[30px] lg:text-[36px]">
          Research & Development
        </h2>
        <p className="mt-2 max-w-[520px] text-[12px] leading-[1.6] text-[#444] md:text-[14px]">
          At Arcot India, innovation isn’t a department — it’s our DNA.
        </p>
      </div>

      {/* Slider */}
      <div className="relative h-[420px] w-full overflow-hidden bg-black md:h-[560px] lg:h-[730px]">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ${
              current === index ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
          >
            <picture>
              <source media="(max-width: 767px)" srcSet={slide.mobile} />
              <img
                src={slide.desktop}
                alt={slide.title}
                className="h-full w-full object-cover"
              />
            </picture>

            <div className="absolute inset-0 bg-black/35" />
          </div>
        ))}

        {/* Content */}
        <div className="absolute inset-0 z-20 flex items-center">
  <div className="w-full px-6 md:px-10 lg:px-16 text-white">

    <h1 className="text-[22px] md:text-[32px] lg:text-[42px] font-medium text-white">
  {slides[current].title}
</h1>

<p className="mt-4 text-[12px] md:text-[14px] text-white/80">
  {slides[current].subtitle}
</p>
    <div className="mt-5 flex gap-3">
      {slides.map((_, i) => (
        <button
          key={i}
          onClick={() => setCurrent(i)}
          className={`h-[10px] w-[10px] rounded-full ${
            current === i ? "bg-white" : "bg-white/40"
          }`}
        />
      ))}
    </div>

  </div>
</div>
      </div>
    </section>
  );
}