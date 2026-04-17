import { useState } from "react";

export default function EnergyGeneration() {
  const items = [
    { id: 1, name: "Wind", type: "video", src: "/media/wind.mp4" },
    { id: 2, name: "Wind", type: "image", src: "/img/energy/wind2.webp" },
    { id: 3, name: "Solar", type: "video", src: "/media/solar.mp4" },
    { id: 4, name: "Solar", type: "image", src: "/img/energy/solar2.png" },
    { id: 5, name: "Biomass", type: "video", src: "/media/biomass.mp4" },
    { id: 6, name: "Biomass", type: "image", src: "/img/energy/biomass2.png" },
    { id: 7, name: "Hydel", type: "video", src: "/media/hydelplant.mp4" },
    { id: 8, name: "Hydel", type: "image", src: "/img/energy/hydel2.png" },
  ];

  const [activeIndex, setActiveIndex] = useState(6);

  return (
    <section className="w-full bg-[#efefef]">
      <div className="mt-6 mb-5 px-2 md:px-4 lg:px-6 text-left">
        <h2 className="text-[20px] font-semibold tracking-tight text-[#111] md:text-[30px] lg:text-[36px]">
          Energy Generation
        </h2>

        <p className="mt-[3px] text-[12px] text-[#666] md:text-[14px] lg:text-[15px]">
          Harnessing clean and timeless power for a sustainable future
        </p>
      </div>

      <div className="flex h-[320px] w-full overflow-hidden md:h-[500px] lg:h-[730px]">
        {items.map((item, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={item.id}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              className={`group relative cursor-pointer overflow-hidden transition-all duration-700 ease-in-out ${
                isActive
                  ? "w-[68%] md:w-[72%] lg:w-[78%]"
                  : "w-[4.57%] md:w-[4%] lg:w-[3.14%]"
              }`}
            >
              {item.type === "video" ? (
                <video
                  src={item.src}
                  muted
                  autoPlay
                  loop
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div
                  className="absolute inset-0 h-full w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.src})` }}
                />
              )}

              <div
                className={`absolute inset-0 transition-all duration-700 ${
                  isActive ? "bg-black/10" : "bg-black/55"
                }`}
              />

              <div className="absolute inset-0 z-10 flex items-center justify-center">
                <span
                  className={`whitespace-nowrap font-semibold text-white transition-all duration-500 ${
                    isActive
                      ? "opacity-0"
                      : "-rotate-90 text-[18px] md:text-[22px] lg:text-[24px]"
                  }`}
                >
                  {item.name}
                </span>
              </div>

              <div className="absolute right-0 top-0 z-20 h-full w-[1px] bg-white/10" />

              {isActive && (
                <div className="absolute inset-0 z-10 ring-0">
                  <div className="absolute left-0 top-0 h-full w-full border-l border-black/20" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}