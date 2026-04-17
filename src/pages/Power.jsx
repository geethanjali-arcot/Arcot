import { useEffect, useState } from "react";
import { Clock3, Zap, CheckCheck } from "lucide-react";

export default function PowerHero() {
  const slides = [
    {
      img: "/img/powerimg/1.png",
      text: "High-voltage solutions\nfor a connected grid",
    },
    {
      img: "/img/powerimg/4.png",
      text: "Smart distribution\nfor efficient energy flow",
    },
    {
      img: "/img/powerimg/7.png",
      text: "The backbone of safe\npower management",
    },
    {
      img: "/img/powerimg/8.png",
      text: "Complete Control.\nZero Compromise",
    },
  ];

  const duration = 4000;
  const [current, setCurrent] = useState(0);
  const [animateBar, setAnimateBar] = useState(false);

  useEffect(() => {
    setAnimateBar(false);

    const startTimer = setTimeout(() => {
      setAnimateBar(true);
    }, 50);

    const slideTimer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setAnimateBar(false);

      setTimeout(() => {
        setAnimateBar(true);
      }, 50);
    }, duration);

    return () => {
      clearTimeout(startTimer);
      clearInterval(slideTimer);
    };
  }, [slides.length]);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 z-[1]">
          <img
            key={current}
            src={slides[current].img}
            alt={slides[current].text}
            className="h-full w-full animate-[zoomBg_6s_linear_forwards] object-cover"
          />
        </div>

        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-black/75 via-black/35 to-black/10" />

        <div className="relative z-[3] flex h-full items-center px-6 md:px-10 lg:px-16">
          <div className="max-w-[430px] animate-[fadeUp_.8s_ease]">
            <h1 className="whitespace-pre-line text-[28px] font-extralight leading-[1.18] tracking-[0.2px] text-white sm:text-[34px] md:text-[42px] lg:text-[48px]">
              {slides[current].text}
            </h1>
          </div>
        </div>

        <div className="absolute bottom-10 left-6 z-[4] flex items-center gap-3 md:left-10 lg:bottom-14 lg:left-16">
          <div className="text-[12px] font-light text-white/80">
            {String(current + 1).padStart(2, "0")}
          </div>

          <div className="h-[2px] w-[110px] overflow-hidden bg-white/25 md:w-[130px]">
            <div
              className="h-full bg-white"
              style={{
                width: animateBar ? "100%" : "0%",
                transition: animateBar ? `width ${duration}ms linear` : "none",
              }}
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f3f3f3] px-4 py-10 md:px-6 lg:px-8 lg:py-14">
  <div className="mx-auto grid max-w-[1000px] items-center gap-8 lg:grid-cols-[400px_1fr] lg:gap-10">
    <div className="overflow-hidden rounded-[8px]">
      <img
        src="https://arcotindia.com/img/powerimg/aboutss.png"
        alt="Power segment"
        className="h-[260px] w-full object-cover md:h-[320px] lg:h-[380px]"
      />
    </div>

    <div className="max-w-[540px] pt-1">
      <h2 className="text-[16px] font-normal leading-[1.3] tracking-[0.2px] text-[#1f1f1f] md:text-[18px] lg:text-[20px]">
        Power Segment – Complete EPC &amp; System Solutions
      </h2>

      <p className="mt-4 text-[11px] leading-[2] text-[#4b4b4b] md:text-[12px]">
        We deliver end-to-end power transmission, distribution, panel boards,
        and control panel solutions across extra-high, high, and medium voltage
        levels. From design &amp; engineering to execution, testing, and
        commissioning, we provide reliable, scalable, and future-ready power
        infrastructure.
      </p>

      <p className="mt-4 text-[11px] leading-[2] text-[#4b4b4b] md:text-[12px]">
        We have successfully completed multiple large-scale projects and are
        currently executing a{" "}
        <span className="font-semibold text-[#222]">
          765 kV transmission project
        </span>{" "}
        demonstrating our capability to handle India&apos;s highest voltage class
        systems.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d7d7d7] text-purple-600">
            <Clock3 size={11} strokeWidth={1.8} />
          </div>
          <span className="text-[10.5px] text-[#333]">
            Ontime Services
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d7d7d7] text-orange-500">
            <Zap size={11} strokeWidth={1.8} />
          </div>
          <span className="text-[10.5px] text-[#333]">
            24/7 Support
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d7d7d7] text-purple-600">
            <CheckCheck size={11} strokeWidth={1.8} />
          </div>
          <span className="text-[10.5px] text-[#333]">
            Verified Professionals
          </span>
        </div>
      </div>
    </div>
  </div>
</section>

     {/* ================= WHY CHOOSE US ================= */}
<section className="bg-[#f3f3f3] px-4 pb-12 pt-2 md:px-6 lg:px-8 lg:pb-14">
  <div className="mx-auto max-w-[980px]">
    <div className="text-center">
      <h2 className="text-[20px] font-light leading-none text-[#222] md:text-[28px] lg:text-[34px]">
        So, why choose us?
      </h2>
      <div className="mx-auto mt-3 h-[2px] w-[52px] bg-[#f97316]" />
    </div>

    <div className="mt-7 grid grid-cols-1 gap-[5px] md:grid-cols-3">
      <div className="relative overflow-hidden md:h-[170px]">
        <img
          src="https://arcotindia.com/img/powerimg/t1.png"
          alt="Reliable transmission"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-4 left-4 pr-3 text-white">
          <p className="max-w-[190px] text-[11px] font-light leading-5 md:text-[12px]">
            Engineering Reliable Transmission Up to 765kV
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center bg-[#18201c] px-5 text-center md:h-[170px]">
        <p className="max-w-[200px] text-[11px] font-light leading-5 text-white md:text-[12px]">
          Powering Nations Through High-Voltage Excellence
        </p>
      </div>

      <div className="relative overflow-hidden md:row-span-2 md:h-[345px]">
        <img
          src="https://arcotindia.com/img/powerimg/p1.png"
          alt="Distribution"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute bottom-4 left-4 pr-3 text-white">
          <p className="max-w-[200px] text-[11px] font-light leading-5 md:text-[12px]">
            Efficient Distribution. Reliable Delivery
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden md:col-span-2 md:h-[170px]">
        <img
          src="https://arcotindia.com/img/powerimg/d1.png"
          alt="Built for control"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute bottom-4 left-4 pr-3 text-white">
          <p className="max-w-[220px] text-[11px] font-light leading-5 md:text-[12px]">
            Built for Control. Designed for Safety
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center bg-[#18201c] px-5 text-center md:h-[170px]">
        <p className="max-w-[180px] text-[11px] font-light leading-5 text-white md:text-[12px]">
          Power Management with Precision
        </p>
      </div>

      <div className="relative overflow-hidden md:col-span-2 md:h-[170px]">
        <img
          src="https://arcotindia.com/img/powerimg/c1.png"
          alt="Integrated control"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-4 left-4 pr-3 text-white">
          <p className="max-w-[240px] text-[11px] font-light leading-5 md:text-[12px]">
            Integrated Control. Seamless Operations
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

{/* ================= TRANSMISSION ================= */}
    <section className="mb-5 flex min-h-[90vh] items-center bg-[#f4f4f4] max-[992px]:flex-col">
      {/* LEFT IMAGE */}
      <div
        className="h-[90vh] w-1/2 bg-cover bg-center bg-no-repeat max-[992px]:h-[45vh] max-[992px]:w-full max-[576px]:h-[35vh]"
        style={{ backgroundImage: "url('/img/powerimg/abouttrans.png')" }}
      />

      {/* RIGHT CONTENT */}
      <div className="w-1/2 px-[100px] py-20 text-[#333] max-[992px]:w-full max-[992px]:px-10 max-[992px]:py-[50px] max-[576px]:px-[22px] max-[576px]:py-[35px]">
        <h1 className="mb-[25px] text-[28px] font-semibold tracking-[3px] max-[576px]:text-[22px]">
          TRANSMISSION
        </h1>

        <p className="mb-10 max-w-[520px] text-[15px] leading-[1.9] max-[576px]:text-[14px] max-[576px]:leading-[1.7]">
          We execute high-voltage transmission projects from 66kV to 765kV,
          delivering reliable EPC solutions with precision engineering,
          structural strength, and timely execution.
        </p>

        <a
          href="transmission.html"
          className="inline-block bg-[#111] px-9 py-[14px] text-white no-underline tracking-[1px] transition duration-300 ease-in-out hover:bg-black max-[576px]:block max-[576px]:w-full max-[576px]:text-center"
        >
          LEARN MORE
        </a>
      </div>
    </section>

{/* ================= POWER DISTRIBUTION ================= */}
<section className="bg-[#7c8287] py-16 md:py-20 lg:py-24">
  <div className="mx-auto grid max-w-[800px] items-center gap-12 px-4 md:px-6 lg:grid-cols-[280px_1fr] lg:gap-20">
    
    {/* Left Image */}
    <div className="mx-auto w-[200px] md:w-[240px]">
      <img
        src="https://arcotindia.com/img/powerimg/distributionss.png"   // your image path
        alt="Power Distribution"
        className="h-[250px] w-full object-cover shadow-lg md:h-[350px]"
      />
    </div>

    {/* Right Content */}
    <div className="max-w-[420px] text-center lg:text-left">
      
      {/* Heading */}
      <h2 className="text-[22px] font-light tracking-[2px] text-white md:text-[28px] lg:text-[32px]">
        POWER DISTRIBUTION
      </h2>

      {/* Small Line */}
      <div className="mx-auto mt-3 h-[2px] w-[45px] bg-white lg:mx-0" />

      {/* Paragraph */}
      <p className="mt-5 text-[12px] leading-[1.9] text-white/80 md:text-[13px]">
        Power Distribution delivers electricity safely and efficiently from
        substations to end users, ensuring reliability, protection, and optimal
        energy management across diverse applications.
      </p>

      {/* Button */}
      <button className="mt-6 border border-white/70 px-5 py-2 text-[11px] tracking-[1px] text-white transition hover:bg-white hover:text-[#333]">
        READ MORE
      </button>
    </div>

  </div>
</section>


{/* ================= CONTROL PANELS ================= */}
<section className="bg-[#f3f3f3] py-14 md:py-16 lg:py-20">
  <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 md:px-6 lg:grid-cols-[1fr_0.95fr] lg:items-start lg:gap-10">
    
    {/* Left Content */}
    <div className="max-w-[760px]">
      <h2 className="text-[24px] font-light tracking-[1px] text-[#222] md:text-[30px] lg:text-[36px]">
        CONTROL PANELS
      </h2>

      <p className="mt-6 text-[12px] leading-[1.95] text-[#4b4b4b] md:text-[13px]">
        Control Panels form the backbone of modern electrical and automation
        systems by providing centralized control, monitoring, and protection of
        equipment and processes. Designed with precision engineering and
        high-quality components, they ensure safe power distribution, fault
        protection, and smooth operation of machinery across industrial,
        commercial, and infrastructure applications.
      </p>

      <p className="mt-6 text-[12px] leading-[1.95] text-[#4b4b4b] md:text-[13px]">
        Incorporating advanced control logic, automation, and communication
        capabilities, modern control panels enable efficient energy management,
        system diagnostics, and seamless integration with smart technologies.
        Their robust construction, scalability, and compliance with
        international standards make them reliable solutions for continuous and
        mission-critical operations.
      </p>

      <button className="mt-7 bg-[#7a7572] px-7 py-3 text-[11px] tracking-[1px] text-white transition hover:bg-[#625d5a]">
        LEARN MORE
      </button>
    </div>

    {/* Right Image Columns */}
    <div className="group flex h-[320px] gap-[4px] overflow-hidden md:h-[420px] lg:h-[490px]">
      <div className="flex-1 overflow-hidden transition-all duration-500 group-hover:flex-[0.8] hover:!flex-[1.25]">
        <img
          src="https://arcotindia.com/img/powerimg/cp1.png"
          alt="Control panel 1"
          className="h-[400px] w-full object-cover transition duration-500 hover:scale-[1.02]"
        />
      </div>

      <div className="flex-1 overflow-hidden transition-all duration-500 group-hover:flex-[0.8] hover:!flex-[1.25]">
        <img
          src="https://arcotindia.com/img/powerimg/cp2.png"
          alt="Control panel 2"
          className="h-[400px] w-full object-cover transition duration-500 hover:scale-[1.02]"
        />
      </div>

      <div className="flex-1 overflow-hidden transition-all duration-500 group-hover:flex-[0.8] hover:!flex-[1.25]">
        <img
          src="https://arcotindia.com/img/powerimg/cp3.png"
          alt="Control panel 3"
          className="h-[400px] w-full object-cover transition duration-500 hover:scale-[1.02]"
        />
      </div>
    </div>
  </div>
</section>
{/* ================= PANEL BOARDS ================= */}
<section className="bg-black">
  <div className="grid grid-cols-1 md:grid-cols-[34%_66%] min-h-[720px]">
    
    {/* Left Content (Black panel) */}
    <div className="flex items-center px-6 py-12 md:px-10 lg:px-14">
      <div className="max-w-[340px]">
        
        {/* Heading */}
        <h2 className="text-[18px] md:text-[22px] lg:text-[26px] font-semibold tracking-[1px] text-white">
          PANEL BOARDS
        </h2>

        {/* Small line */}
        <div className="mt-4 h-[2px] w-[45px] bg-white/40" />

        {/* Paragraph */}
        <p className="text-[9px] md:text-[10px] leading-[1.8] text-white/75">
          Panel Boards are essential components of electrical distribution
          systems, designed to safely receive, control, and distribute
          electrical power to multiple circuits. Engineered with robust
          construction and precision design, they ensure reliable power flow,
          effective circuit protection, and operational safety across
          residential, commercial, industrial, and infrastructure installations.
        </p>

        {/* Button */}
        <button className="mt-6 border border-white/50 px-3 py-1 text-[10px] tracking-[1px] text-white transition hover:bg-white hover:text-black">
          READ MORE →
        </button>
      </div>
    </div>

    {/* Right Image */}
    <div className="min-h-[320px] md:min-h-full">
      <img
        src="/img/powerimg/panel-board.jpg"   // your image
        alt="Panel Boards"
        className="h-full w-full object-cover"
      />
    </div>

  </div>
</section>

      <style>{`
        @keyframes zoomBg {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(1.08);
          }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}