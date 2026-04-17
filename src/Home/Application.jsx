import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Minus } from "lucide-react";

export default function Home() {
  const applicationSlides = [
    {
      title: "Power Systems",
      desc: "Reliable power infrastructure covering generation, transmission and distribution with advanced LT and HT panels.",
      image:
        "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&q=80",
    },
    {
      title: "Industrial Automation",
      desc: "Precision-driven automation systems that improve efficiency, reduce downtime and support smarter operations.",
      image:
        "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1600&q=80",
    },
    {
      title: "Smart Lighting",
      desc: "Modern lighting solutions crafted to enhance ambience, performance and sustainability across every space.",
      image:
        "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=80",
    },
    {
      title: "Home Automation",
      desc: "Seamless control of lighting, comfort and security through elegant smart home technologies.",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
    },
  ];

  const faqData = [
    {
      q: "What industries does Arcot India serve?",
      a: "We specialize in Power, Energy, Lighting, Automation, Smart City solutions and advanced R&D services tailored for industrial and commercial needs.",
    },
    {
      q: "What makes Arcot’s smart lighting and energy solutions unique?",
      a: "Our solutions combine design, efficiency and intelligent control. We focus on reliability, aesthetics and future-ready performance across different environments.",
    },
    {
      q: "Do you offer custom solutions for energy generation and distribution?",
      a: "Yes. We provide project-specific custom solutions based on client requirements, infrastructure scale and performance goals.",
    },
    {
      q: "How can I get a quote or technical consultation for my project?",
      a: "You can contact our team through the website contact form, phone or email. We will review your requirement and guide you with the right solution.",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % applicationSlides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [applicationSlides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? applicationSlides.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % applicationSlides.length);
  };

  return (
    <div className="w-full overflow-hidden bg-white">
      {/* ================= APPLICATIONS SECTION ================= */}
      <section className="w-full bg-[#f2f2f2]">
        <div className="mx-auto max-w-[1400px] px-5 py-10 md:px-8 lg:px-10">
          <div className="max-w-[500px]">
            <h2 className="text-[30px] font-light tracking-tight text-black md:text-[40px] lg:text-[44px]">
              Applications
            </h2>
            <p className="mt-3 text-[14px] leading-6 text-[#444] md:text-[16px] md:leading-7">
              From power to automation, we deliver end-to-end smart
              infrastructure applications built for the future.
            </p>
          </div>
        </div>

        <div className="relative h-[400px] w-full md:h-[500px] lg:h-[580px]">
          {applicationSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ${
                currentSlide === index
                  ? "opacity-100 scale-100"
                  : "pointer-events-none opacity-0 scale-[1.02]"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-black/45" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-black/20 to-black/55" />

              <div className="absolute right-5 top-1/2 w-[88%] -translate-y-1/2 text-right text-white sm:right-8 sm:w-[70%] md:right-12 md:w-[46%] lg:right-20 lg:w-[34%]">
                <h3 className="text-[24px] font-light leading-tight md:text-[34px] lg:text-[44px]">
                  {slide.title}
                </h3>
                <p className="mt-3 text-[13px] leading-6 text-white/90 md:text-[15px] md:leading-7 lg:text-[16px]">
                  {slide.desc}
                </p>
              </div>
            </div>
          ))}

          <div className="absolute bottom-5 right-5 flex items-center gap-3 md:bottom-8 md:right-8 lg:bottom-10 lg:right-10">
            <button
              onClick={prevSlide}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-md transition hover:scale-105"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={nextSlide}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-md transition hover:scale-105"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ================= MAGIC OF ILLUMINATION ================= */}
      <section className="relative h-[360px] w-full md:h-[500px] lg:h-[580px]">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80"
          alt="Magic of illumination"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#020b16] via-[#020b16]/92 to-[#081525]/35" />
        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute left-6 top-1/2 -translate-y-1/2 sm:left-10 md:left-16 lg:left-24">
          <h2 className="text-[28px] font-extralight uppercase leading-[1.15] tracking-[2px] text-white sm:text-[38px] md:text-[48px] md:tracking-[4px] lg:text-[60px] lg:tracking-[5px]">
            Magic Of
          </h2>
          <h2 className="mt-1 text-[28px] font-extralight uppercase leading-[1.15] tracking-[2px] text-white sm:text-[38px] md:text-[48px] md:tracking-[4px] lg:text-[60px] lg:tracking-[5px]">
            Illumination
          </h2>
        </div>
      </section>

     {/* ================= FAQ SECTION ================= */}
<section className="relative overflow-hidden">
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1600&q=80')",
    }}
  />
  <div className="absolute inset-0 bg-[#0b111a]/65" />
  <div className="absolute inset-0 bg-gradient-to-r from-[#3d1f1a]/25 via-[#111827]/35 to-[#031c2d]/55" />

  <div className="relative mx-auto grid min-h-[320px] max-w-[1200px] grid-cols-1 items-center gap-8 px-6 py-10 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-12 lg:py-12">
    
    {/* LEFT */}
    <div className="flex flex-col justify-center text-white">
      <p className="text-[14px] font-medium text-white/80 md:text-[16px]">
        Some Important FAQ&apos;s
      </p>

      <h2 className="mt-2 max-w-[500px] text-[28px] font-extralight leading-[1.2] text-white md:text-[36px] lg:text-[44px]">
        Common Frequently Asked Questions?
      </h2>

      <p className="mt-4 max-w-[520px] text-[12.5px] leading-6 text-white/75 md:text-[13px]">
        Power: Efficient power transmission & distribution. Energy: Clean
        solar, wind and biomass solutions. Lighting: Smart lighting for
        every space. Automation: Intelligent automation for industry and
        home.
      </p>
    </div>

    {/* RIGHT FAQ */}
    <div className="flex flex-col gap-2.5">
      {faqData.map((item, index) => {
        const isOpen = openFaq === index;

        return (
          <div
            key={index}
            className="overflow-hidden rounded-[8px] bg-white/95 shadow-md"
          >
            <button
              onClick={() => setOpenFaq(isOpen ? -1 : index)}
              className={`flex min-h-[38px] w-full items-center justify-between px-4 py-2 text-left md:px-5 ${
                isOpen ? "bg-[#0b0b0b] text-white" : "bg-white text-black"
              }`}
            >
              <span className="text-[12px] font-medium whitespace-nowrap overflow-hidden text-ellipsis md:text-[13px]">
                Q: {item.q}
              </span>

              {isOpen ? <Minus size={14} /> : <Plus size={14} />}
            </button>

            <div
              className={`grid transition-all duration-300 ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="bg-[#111] px-4 py-3 text-[12.5px] leading-6 text-white/85 md:px-5">
                  A: {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>
    </div>
  );
}