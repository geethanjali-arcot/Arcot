
import {
  Zap,
  BatteryCharging,
  Lightbulb,
  Home,
  Building2,
  Brain,
} from "lucide-react";

export default function About() {
  const items = [
    {
      title: "Our Vision",
      subtitle: "Future Focused",
      description:
        "To become a globally trusted industrial solutions company by setting benchmarks in quality, innovation, and sustainable manufacturing.",
    },
    {
      title: "Our Mission",
      subtitle: "Driven by Excellence",
      description:
        "To design and deliver reliable industrial products through advanced engineering, skilled expertise, and a strong commitment to customer satisfaction.",
    },
    {
      title: "Core Values",
      subtitle: "What We Stand For",
      description:
        "Quality-first approach, continuous innovation, ethical practices, and long-term partnerships form the backbone of Arcot India.",
    },
    {
      title: "Our Commitment",
      subtitle: "Industry Ready",
      description:
        "We are committed to delivering solutions that are efficient, scalable, and customer-focused to support growth and operational excellence.",
    },
  ];

  const services = [
    {
      icon: <Zap className="mx-auto mb-5 h-10 w-10 text-black" strokeWidth={2.5} />,
      title: "Power Solutions",
      description: "Advanced T&D, HT/LT Panel Boards, Substations, Power Audits.",
    },
    {
      icon: (
        <BatteryCharging
          className="mx-auto mb-5 h-10 w-10 text-black"
          strokeWidth={2.5}
        />
      ),
      title: "Energy Solutions",
      description: "Solar, Wind, Biomass, BESS, Hybrid & Smart Grid Integration.",
    },
    {
      icon: (
        <Lightbulb className="mx-auto mb-5 h-10 w-10 text-black" strokeWidth={2.5} />
      ),
      title: "Lighting Solutions",
      description: "Facade, Stadium, Commercial & Industrial Lighting Design.",
    },
    {
      icon: <Home className="mx-auto mb-5 h-10 w-10 text-black" strokeWidth={2.5} />,
      title: "Automation",
      description: "Smart Home, Industrial, IoT-based Monitoring & Controls.",
    },
    {
      icon: (
        <Building2 className="mx-auto mb-5 h-10 w-10 text-black" strokeWidth={2.5} />
      ),
      title: "Smart City",
      description: "Smart Poles, Counters, Environment Monitoring, AI Integration.",
    },
    {
      icon: <Brain className="mx-auto mb-5 h-10 w-10 text-black" strokeWidth={2.5} />,
      title: "R&D",
      description: "Custom Embedded Devices, IoT & AI Prototyping, Innovation Labs.",
    },
  ];

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section
        className="relative h-[400px] w-full bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

      
        <div className="relative z-10 flex h-full items-center justify-center">
          <h1 className="text-xl font-light tracking-[3px] text-white sm:text-2xl md:text-3xl lg:text-4xl">
            WHO WE ARE ?
          </h1>
        </div>
      </section>

      {/* OUR COMPANY */}
      <section className="w-full bg-white px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-14 text-sm font-bold uppercase tracking-[0.25em] text-black">
            Our Company Foundation
          </h2>

          <div className="relative">
            <div className="absolute left-0 right-0 top-2 hidden border-t border-gray-300 md:block"></div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
              {items.map((item, index) => (
                <div key={index} className="relative">
                  <div className="mb-6 hidden h-3 w-3 rounded-full bg-black md:block"></div>

                  <h3 className="text-[15px] font-bold text-black">{item.title}</h3>

                  <p className="mt-1 text-[13px] font-semibold text-gray-800">
                    {item.subtitle}
                  </p>

                  <p className="mt-3 max-w-[260px] text-[13px] leading-6 text-gray-500">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SMALL DIVIDER */}
      <div className="h-[10px] bg-[#e9e9e9]"></div>

      {/* CONCEPT */}
      <section className="w-full bg-[#e9e9e9] py-20">
        <div className="text-center">
          <h2 className="text-[30px] font-medium tracking-[6px]">CONCEPT</h2>
          <div className="mx-auto mt-3 h-[35px] w-[1px] bg-gray-500"></div>
        </div>

        <div className="mt-6 px-2 md:px-6 lg:px-8">
          <div className="relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80"
              alt="concept"
              className="h-[400px] w-full object-cover md:h-[500px] lg:h-[600px]"
            />

            <div className="absolute inset-0 bg-black/30"></div>

            <div className="absolute inset-0 flex items-center justify-center px-6">
              <div className="max-w-4xl text-center text-white">
                <h3 className="text-[28px] font-semibold md:text-[40px] lg:text-[48px]">
                  Innovation-Driven Engineering Excellence
                </h3>

                <p className="mt-6 text-[16px] leading-7 md:text-[18px]">
                  At Arcot India, we believe innovation is the foundation of
                  sustainable progress.
                </p>

                <p className="mt-4 text-[16px] leading-7 md:text-[18px]">
                  With a focus on smart lighting, intelligent infrastructure, and
                  automation, we deliver cutting-edge engineering solutions that
                  redefine the future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ARCOT */}
      <section className="w-full bg-[#e9e9e9] py-16">
        <div className="text-center">
          <h2 className="text-[32px] font-medium tracking-[6px] text-black md:text-[36px]">
            WHY CHOOSE ARCOT
          </h2>
          <div className="mx-auto mt-4 h-[40px] w-[1px] bg-gray-500"></div>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-10 px-4 text-center md:gap-16 lg:gap-20">
          <div>
            <h3 className="text-[48px] font-bold text-black md:text-[56px]">20+</h3>
            <p className="mt-3 text-[15px] text-gray-700">Founded Years</p>
          </div>

          <div>
            <h3 className="text-[48px] font-bold text-black md:text-[56px]">50+</h3>
            <p className="mt-3 text-[15px] text-gray-700">
              Product Sales <br /> Countries
            </p>
          </div>

          <div>
            <h3 className="text-[48px] font-bold text-black md:text-[56px]">100+</h3>
            <p className="mt-3 text-[15px] text-gray-700">
              Service Outdoor <br /> Projects
            </p>
          </div>

          <div>
            <h3 className="text-[48px] font-bold text-black md:text-[56px]">50+</h3>
            <p className="mt-3 text-[15px] text-gray-700">Production Base</p>
          </div>

          <div>
            <h3 className="text-[48px] font-bold text-black md:text-[56px]">100+</h3>
            <p className="mt-3 text-[15px] text-gray-700">R&amp;D Products</p>
          </div>
        </div>
      </section>

      {/* ================= POWERED BY PRECISION ================= */}
<section className="w-full bg-[#e9e9e9] py-14">
  <div className="mx-auto max-w-[1100px] px-4">

    {/* Heading */}
    <div className="text-center">
      <h2 className="text-[22px] md:text-[30px] font-medium tracking-[3px] text-black">
        Powered by Precision. Driven by Purpose.
      </h2>
      <div className="mx-auto mt-3 h-[30px] w-[1px] bg-gray-500"></div>
    </div>

    {/* Content Card */}
    <div className="mt-10 rounded-[16px] bg-white p-8 md:p-10 shadow-sm min-h-[320px]">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[55%_45%]">

        {/* Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
            alt="AI smart technology"
            className="h-[280px] w-full rounded-[12px] object-cover md:h-[360px]"
          />
        </div>

        {/* Text */}
        <div>
          <p className="text-[14px] leading-7 text-gray-700">
            Arcot India is built on a legacy of precision engineering and visionary
            innovation. Our brand reflects a deep commitment to quality,
            functionality, and future-ready technology across lighting, power, and
            automation domains.
          </p>

          <p className="mt-4 text-[14px] leading-7 text-gray-700">
            We combine advanced materials, wireless systems, and intelligent
            controls to create products that are not only smart, but also
            sustainable. From custom embedded solutions to city-scale
            infrastructure, Arcot is shaping the future—one breakthrough at a time.
          </p>
        </div>

      </div>
    </div>

  </div>
</section>

      {/* OUR SERVICES */}
      <section className="w-full bg-[#e9e9e9] py-12 md:py-14">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-[24px] font-medium tracking-[4px] text-[#222] md:text-[34px]">
              OUR SERVICES
            </h2>
            <div className="mx-auto mt-4 h-[40px] w-[1px] bg-gray-400"></div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <div
                key={index}
                className="rounded-[18px] bg-[#f5f5f5] px-8 py-12 text-center"
              >
                {service.icon}
                <h3 className="text-[22px] font-medium text-black">
                  {service.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.8] text-black/70">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HISTORY OF INNOVATION */}
<section className="w-full bg-[#e9e9e9] py-16">
  <div className="mx-auto w-full">
    <div className="text-center">
      <h2 className="text-[28px] font-medium tracking-[4px] text-[#222] md:text-[40px]">
        HISTORY OF INNOVATION
      </h2>
      <div className="mx-auto mt-5 h-[48px] w-[1px] bg-gray-500"></div>
    </div>

    <div className="mt-12 grid grid-cols-1 lg:grid-cols-[38%_62%] items-stretch">

  {/* TEXT */}
  <div className="flex items-center bg-[#e9e9e9] px-8 py-12 md:px-12 lg:px-16">
    <div className="max-w-[420px]">
      <p className="text-[14px] tracking-[2px] text-gray-500">Milestone</p>
      <h3 className="mt-4 text-[56px] font-light leading-none text-[#222]">
        01
      </h3>

      <div className="mt-3 h-[2px] w-[70px] bg-gray-500"></div>

      <h4 className="mt-10 text-[28px] font-medium leading-[1.4] text-[#2a2a2a] md:text-[34px]">
        Founded with a <br /> Vision to <br /> Engineer Excellence
      </h4>

      <p className="mt-8 text-[16px] leading-9 text-[#4a4a4a] md:text-[18px]">
        Established in 2008, Arcot India began as a precision engineering company...
      </p>
    </div>
  </div>

  {/* IMAGE */}
  <div className="relative h-full">
    <img
      src="https://arcotindia.com/img/abouimg/feature-1%20(2).png"
      alt="vision"
      className="absolute inset-0 h-full w-full object-cover"
    />
  </div>

</div>
    <div className="grid grid-cols-1 lg:grid-cols-[62%_38%] items-stretch">

  {/* IMAGE */}
  <div className="relative h-full">
    <img
      src="https://arcotindia.com/img/abouimg/feature-1%20(1).png"
      alt="global expansion"
      className="absolute inset-0 h-full w-full object-cover"
    />
  </div>

  {/* TEXT */}
  <div className="flex items-center bg-[#e9e9e9] px-8 py-12 md:px-12 lg:px-16">
    <div className="max-w-[420px]">
      <p className="text-[14px] tracking-[2px] text-gray-500">Milestone</p>

      <h3 className="mt-4 text-[56px] font-light leading-none text-[#222]">
        02
      </h3>

      <div className="mt-3 h-[2px] w-[70px] bg-gray-500"></div>

      <h4 className="mt-10 text-[28px] font-medium leading-[1.4] text-[#2a2a2a] md:text-[34px]">
        From Local <br /> Projects <br /> to Global Partnerships
      </h4>

      <p className="mt-8 text-[16px] leading-9 text-[#4a4a4a] md:text-[18px]">
        What started with regional infrastructure deployments quickly expanded
        to nationwide collaborations and exports to 50+ countries, powering
        smart cities, commercial spaces, and industrial hubs worldwide.
      </p>
    </div>
  </div>

</div>

    {/* Milestone 03 */}
    <div className="grid grid-cols-1 lg:grid-cols-[38%_62%]">
      <div className="flex items-center bg-[#e9e9e9] px-8 py-12 md:px-12 lg:px-16">
        <div className="max-w-[420px]">
          <p className="text-[14px] tracking-[2px] text-gray-500">Milestone</p>
          <h3 className="mt-4 text-[56px] font-light leading-none text-[#222]">
            03
          </h3>
          <div className="mt-3 h-[2px] w-[70px] bg-gray-500"></div>

          <h4 className="mt-10 text-[28px] font-medium leading-[1.4] text-[#2a2a2a] md:text-[34px]">
            Investing
            <br />
            in Innovation,
            <br />
            Leading the Change
          </h4>

          <p className="mt-8 text-[16px] leading-9 text-[#4a4a4a] md:text-[18px]">
            With dedicated R&amp;D facilities and in-house design teams, Arcot
            continues to push boundaries in IoT, automation, and sustainable
            energy. Our commitment to innovation drives our product excellence
            and market leadership.
          </p>
        </div>
      </div>

      <div className="h-[420px] overflow-hidden md:h-[520px] lg:h-[620px]">
        <img
          src="https://arcotindia.com/img/abouimg/feature-1%20(3).png"
          alt="Investing in innovation"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  </div>
</section>
    </div>
  );
}