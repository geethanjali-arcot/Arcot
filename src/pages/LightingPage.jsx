import { useEffect, useState } from "react";

export default function LightingPage({ category = "Lighting" }) {
  // ================= HERO SLIDER =================
  const slides = [
    {
      image: "/img/lighting/lightingsectwo/0.png",
      title: "Pure Illumination. Perfect Ambience.",
    },
    {
      image: "/img/lighting/lightingsectwo/3.png",
      title: "Designed to Brighten Every Vision.",
    },
    {
      image: "/img/lighting/lightingsectwo/5.png",
      title: "Elevate Every Space with Pure Light",
    },
    {
      image: "/img/lighting/lightingsectwo/146.png",
      title: "Focus on the Light That Matters.",
    },
    {
      image: "/img/lighting/lightingsectwo/147.png",
      title: "Illuminate. Inspire. Impress.",
    },
    {
      image: "/img/lighting/lightingsectwo/148.png",
      title: "Where Brightness Meets Perfection.",
    },
    {
      image: "/img/lighting/lightingsectwo/149.png",
      title: "The Art of Modern Illumination.",
    },
    {
      image: "/img/lighting/lightingsectwo/2.png",
      title: "Glow Beyond Limits.",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  // ================= TABS SECTION =================
  const lightingData = {
    Residential: [
      "/img/lighting/lightingsectwo/1.1.png",
      "/img/lighting/lightingsectwo/1.2.png",
      "/img/lighting/lightingsectwo/1.3.png",
      "/img/lighting/lightingsectwo/1.4.png",
    ],
    Commercial: [
      "/img/lighting/lightingsectwo/3.png",
      "/img/lighting/lightingsectwo/5.png",
      "/img/lighting/lightingsectwo/146.png",
      "/img/lighting/lightingsectwo/147.png",
    ],
    Facade: [
      "/img/lighting/lightingsectwo/148.png",
      "/img/lighting/lightingsectwo/149.png",
      "/img/lighting/lightingsectwo/2.png",
      "/img/lighting/lightingsectwo/0.png",
    ],
    Industrial: [
      "/img/lighting/lightingsectwo/5.png",
      "/img/lighting/lightingsectwo/146.png",
      "/img/lighting/lightingsectwo/147.png",
      "/img/lighting/lightingsectwo/148.png",
    ],
    Outdoor: [
      "/img/lighting/lightingsectwo/1.1.png",
      "/img/lighting/lightingsectwo/1.2.png",
      "/img/lighting/lightingsectwo/1.3.png",
      "/img/lighting/lightingsectwo/1.4.png",
    ],
  };

  const tabs = Object.keys(lightingData);
  const [activeTab, setActiveTab] = useState("Outdoor");
  const [activeSlide, setActiveSlide] = useState(1);

  const currentImages = lightingData[activeTab];

  // ================= KELVIN SECTION =================
  const kelvinImages = {
    6500: "/img/lighting/kelvin/cool-white.png",
    5200: "/img/lighting/kelvin/daylight.png",
    4000: "/img/lighting/kelvin/natural-white.png",
    3000: "/img/lighting/kelvin/warm-white.png",
    2700: "/img/lighting/kelvin/soft-warm.png",
    1800: "/img/lighting/kelvin/sunset.png",
  };

  const kelvinLevels = [6500, 5200, 4000, 3000, 2700, 1800];
  const [selectedKelvin, setSelectedKelvin] = useState(1800);

  return (
    <div className="w-full bg-black">
      {/* ================= HERO SLIDER ================= */}
      <div className="relative h-screen w-full overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ${
              index === current
                ? "z-10 scale-100 opacity-100"
                : "z-0 scale-110 opacity-0"
            }`}
          >
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-black/45" />

              <div className="relative z-20 flex h-full items-center px-6 md:px-16 lg:px-24">
                <div className="max-w-3xl">
                  <p className="mb-4 text-sm uppercase tracking-[6px] text-orange-300">
                    {category}
                  </p>
                  <h1 className="text-3xl font-light leading-tight text-white md:text-5xl lg:text-6xl">
                    {slide.title}
                  </h1>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Vertical Dots */}
        <div className="absolute right-6 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-8 md:right-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-[2px] transition-all duration-300 ${
                current === index ? "w-12 bg-white" : "w-8 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ================= SECOND SECTION ================= */}
      <section className="bg-[#eeeeee] py-14">
        <div className="mx-auto max-w-[1200px] px-4">
          {/* Tabs */}
          <div className="mb-10 flex flex-wrap justify-center gap-6 text-[11px] uppercase tracking-[4px]">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setActiveSlide(0);
                }}
                className={`border-b pb-2 transition ${
                  activeTab === tab
                    ? "border-black text-black"
                    : "border-transparent text-gray-500 hover:text-black"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Image Slider */}
          <div className="relative overflow-hidden bg-white">
            <img
              src={currentImages[activeSlide]}
              alt="slide"
              className="h-[320px] w-full object-cover md:h-[520px] lg:h-[700px]"
            />

            {/* Bottom Dots */}
            <div className="absolute bottom-6 left-1/2 flex w-full max-w-[700px] -translate-x-1/2 justify-around px-4">
              {currentImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className="flex flex-col items-center"
                >
                  <div
                    className={`h-5 w-5 rounded-full border transition ${
                      activeSlide === index
                        ? "border-black bg-black"
                        : "border-black/40 bg-white"
                    }`}
                  />
                  <span className="mt-2 text-[10px] text-black md:text-[12px]">
                    Slide {index + 1}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= THIRD SECTION - KELVIN ================= */}
      <section className="bg-[linear-gradient(90deg,#000000_0%,#151515_45%,#444444_100%)] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-12 px-6 md:grid-cols-[180px_1fr] md:px-10">
          {/* Left Kelvin Selector */}
          <div className="flex justify-center">
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-end gap-12 text-[11px] tracking-[1px] text-white">
                {kelvinLevels.map((level) => (
                  <button
                    key={level}
                    onClick={() => setSelectedKelvin(level)}
                    className={`transition ${
                      selectedKelvin === level ? "text-white" : "text-white/80"
                    }`}
                  >
                    {level}K
                  </button>
                ))}
              </div>

              <div className="relative flex h-[500px] w-8 items-center justify-center">
                <div className="absolute h-full w-[4px] rounded-full bg-white/10" />

                {kelvinLevels.map((level, index) => {
                  const topPositions = [0, 20, 40, 60, 78, 100];
                  return (
                    <button
                      key={level}
                      onClick={() => setSelectedKelvin(level)}
                      className={`absolute left-1/2 h-7 w-7 -translate-x-1/2 rounded-full border-2 transition ${
                        selectedKelvin === level
                          ? "border-white bg-white shadow-[0_0_18px_rgba(255,255,255,0.5)]"
                          : "border-white/40 bg-transparent"
                      }`}
                      style={{ top: `calc(${topPositions[index]}% - 14px)` }}
                    />
                  );
                })}
              </div>

              <div className="hidden self-start pt-1 text-[11px] text-white md:block">
                1800K
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center md:justify-end">
            <img
              src={kelvinImages[selectedKelvin]}
              alt={`${selectedKelvin}K lighting`}
              className="h-[260px] w-full max-w-[760px] object-cover md:h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* ================= FOURTH SECTION - DARK LIGHTING BANNER ================= */}
      <section className="w-full bg-black">
        <div className="grid min-h-[720px] grid-cols-1 md:grid-cols-2">
          {/* Left Content */}
          <div className="flex items-center bg-black px-8 py-16 md:px-16 lg:px-24">
            <div className="max-w-[420px]">
              <h2 className="text-[42px] font-semibold uppercase leading-[1.15] tracking-[2px] text-white md:text-[56px]">
                Illuminate
                <br />
                The Darkness
              </h2>

              <p className="mt-8 text-[18px] leading-9 text-white/90 md:text-[20px]">
                Bringing brilliance to every shadow —
                redefining the art of light.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative min-h-[500px] md:min-h-[720px]">
            <img
              src="/img/lighting/dark-light-banner.png"
              alt="Illuminate the darkness"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}