import React from "react";

const steps = [
  {
    id: 1,
    title: "Design",
    desc: "At Arcot India, our design process is driven by innovation, precision, and client-specific requirements. We create smart, scalable, and customized solutions tailored to each project—across power, lighting, automation, and smart infrastructure. Every design is engineered for performance, safety, and seamless execution from concept to commissioning.",
    image: "https://arcotindia.com/img/solu/solu%20(6).webp",
  },
  {
    id: 2,
    title: "Development",
    desc: "Our development process transforms innovative designs into high-performance, functional solutions with a focus on quality and efficiency. Leveraging advanced engineering tools and cross-domain expertise, we build systems that are reliable, scalable, and tailored to client needs. Every product is developed with precision, adhering to the highest industry standards and future-ready practices.",
    image: "https://arcotindia.com/img/solu/solu%20(5).webp",
  },
  {
    id: 3,
    title: "Manufacturing",
    desc: "At Arcot India, we combine cutting-edge technology with robust engineering to manufacture products that meet global quality standards. Our state-of-the-art facilities enable precise fabrication, rigorous quality control, and seamless integration of custom specifications. We ensure durability, consistency, and performance in every component we produce.",
    image: "https://arcotindia.com/img/solu/solu%20(4).webp",
  },
  {
    id: 4,
    title: "Installation",
    desc: "Our expert installation teams ensure seamless on-site execution with precision, safety, and adherence to project timelines. From complex power systems to smart lighting and automation setups, we handle every installation with technical accuracy and minimal disruption. We ensure full system integration and operational readiness from day one.",
    image: "https://arcotindia.com/img/solu/solu%20(3).webp",
  },
  {
    id: 5,
    title: "Testing",
    desc: "We conduct rigorous testing at every stage to ensure system reliability, safety, and peak performance. Each component and integrated system undergoes functional, environmental, and quality checks to meet both industry standards and client expectations. Our testing process guarantees flawless operation before final deployment.",
    image: "https://arcotindia.com/img/solu/solu%20(2).webp",
  },
  {
    id: 6,
    title: "Commissioning",
    desc: "Our commissioning process ensures that every system is fully functional, optimized, and ready for long-term performance. We conduct final validations, safety checks, and client walkthroughs to ensure seamless handover. With a focus on reliability and efficiency, we deliver solutions that are deployment-ready from day one.",
    image: "https://arcotindia.com/img/solu/solu%20(1).webp",
  },
];

export default function StepSolution() {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-center text-3xl md:text-4xl font-bold mb-16">
          6 Stages of Turnkey Delivery
        </h2>

        {/* TIMELINE WRAPPER */}
        <div className="relative">

          {steps.map((step, index) => {
            const isLeft = index % 2 === 0;
            const isLast = index === steps.length - 1;

            return (
              <div key={step.id} className="relative">

                {/* STEP ROW */}
                <div
                  className={`flex flex-col md:flex-row items-center gap-10 py-10 ${
                    isLeft ? "" : "md:flex-row-reverse"
                  }`}
                >

                  {/* TEXT */}
                  <div className="flex-1 group relative">
                    <div className="absolute inset-0 bg-gray-800 opacity-0 group-hover:opacity-40 transition rounded-xl"></div>

                    <div className="relative p-6">
                      <small className="text-gray-400">Step</small>

                      <div
                        className="text-6xl font-bold text-transparent mt-2"
                        style={{ WebkitTextStroke: "1px white" }}
                      >
                        {String(step.id).padStart(2, "0")}
                      </div>

                      <h3 className="text-2xl font-semibold mt-3">
                        {step.title}
                      </h3>

                      <p className="text-gray-300 mt-3">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* IMAGE */}
                  <div className="flex-1">
                    <img
                      src={step.image}
                      className="rounded-lg shadow-lg w-full"
                      alt={step.title}
                    />
                  </div>
                </div>

                {/* ARROW (ABSOLUTE - NO GAP) */}
                {!isLast && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-[90%] z-10">
                    <svg
                      width="140"
                      height="120"
                      viewBox="0 0 140 120"
                    >
                      <defs>
                        <marker
                          id={`arrow-${step.id}`}
                          markerWidth="8"
                          markerHeight="8"
                          refX="4"
                          refY="4"
                          orient="auto"
                        >
                          <path d="M0,0 L0,8 L8,4 Z" fill="white" />
                        </marker>
                      </defs>

                      {/* CURVE DOWNWARD FLOW */}
                      {isLeft ? (
                        <path
                          d="M20 10 C 80 20, 80 80, 70 110"
                          stroke="white"
                          strokeWidth="2"
                          strokeDasharray="6,6"
                          fill="none"
                          markerEnd={`url(#arrow-${step.id})`}
                        />
                      ) : (
                        <path
                          d="M120 10 C 60 20, 60 80, 70 110"
                          stroke="white"
                          strokeWidth="2"
                          strokeDasharray="6,6"
                          fill="none"
                          markerEnd={`url(#arrow-${step.id})`}
                        />
                      )}
                    </svg>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}