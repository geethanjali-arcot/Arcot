import { useState } from "react";

export default function PowerPremium() {
  const items = [
    {
      key: "transmission",
      title: "Transmission",
      image: "/img/transmission-lines/transmission-lines-2.jpeg",
    },
    {
      key: "distribution",
      title: "Distribution",
      image: "/img/transmission-lines/distribution-lines.png",
    },
    {
      key: "htlt",
      title: "HT & LT Panels",
      image: "/img/transmission-lines/ltandht panels.png",
    },
    {
      key: "control",
      title: "Control Panels",
      image: "/img/powerimg/controlpanels.png",
    },
  ];

  const [activeKey, setActiveKey] = useState("control");

  const activeItem =
    items.find((item) => item.key === activeKey) || items[0];

  return (
    <section className="w-full bg-[#efefef]">
      <div className="mt-6 mb-5 px-2 md:px-4 lg:px-6 text-left">
        <h2 className="text-[20px] font-semibold tracking-tight text-[#111] md:text-[30px] lg:text-[36px]">
          Power
        </h2>

        <p className="mt-[3px] text-[12px] text-[#666] md:text-[14px] lg:text-[15px]">
          Reliable transmission & distribution with advanced LT and HT
          solutions
        </p>
      </div>

      <div className="relative h-[320px] w-full overflow-hidden md:h-[520px] lg:h-[740px]">
        <img
          src={activeItem.image}
          alt={activeItem.title}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute inset-y-0 left-0 w-[38%] bg-gradient-to-r from-black/75 via-black/45 to-transparent md:w-[34%] lg:w-[30%]" />

        <div className="absolute left-4 top-1/2 z-10 -translate-y-1/2 md:left-8 lg:left-14">
          <ul className="space-y-4 md:space-y-6 lg:space-y-8">
            {items.map((item) => {
              const isActive = activeKey === item.key;

              return (
                <li
                  key={item.key}
                  onMouseEnter={() => setActiveKey(item.key)}
                  onClick={() => setActiveKey(item.key)}
                  className={`cursor-pointer leading-none transition-all duration-300 ${
                    isActive
                      ? "translate-x-2 text-white"
                      : "text-white/70 hover:translate-x-2 hover:text-white"
                  }`}
                >
                  <span className="text-[24px] font-light md:text-[42px] lg:text-[56px]">
                    {item.title}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}