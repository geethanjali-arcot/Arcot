// import Navbar from "../components/Navbar";

// export default function About() {
//   const items = [
//     {
//       title: "Our Vision",
//       subtitle: "Future Focused",
//       description:
//         "To become a globally trusted industrial solutions company by setting benchmarks in quality, innovation, and sustainable manufacturing.",
//     },
//     {
//       title: "Our Mission",
//       subtitle: "Driven by Excellence",
//       description:
//         "To design and deliver reliable industrial products through advanced engineering, skilled expertise, and a strong commitment to customer satisfaction.",
//     },
//     {
//       title: "Core Values",
//       subtitle: "What We Stand For",
//       description:
//         "Quality-first approach, continuous innovation, ethical practices, and long-term partnerships form the backbone of Arot India.",
//     },
//     {
//       title: "Our Commitment",
//       subtitle: "Industry Ready",
//       description:
//         "We are committed to delivering solutions that are efficient, scalable, and customer-focused to support growth and operational excellence.",
//     },
//   ];

//   return (
//     <div className="w-full">
//       {/* Hero Section */}
//       <section
//         className="relative h-[400px] w-full bg-cover bg-center"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&q=80')",
//         }}
//       >
//         {/* Overlay */}
//         <div className="absolute inset-0 bg-black/50"></div>

//         {/* Navbar */}
//         <div className="absolute left-0 top-0 z-20 w-full">
//           <Navbar />
//         </div>

//         {/* Center Text */}
//         <div className="relative z-10 flex h-full items-center justify-center">
//           <h1 className="text-xl font-light tracking-[3px] text-white sm:text-2xl md:text-3xl lg:text-4xl">
//             WHO WE ARE ?
//           </h1>
//         </div>
//       </section>

//       {/* Company Foundation Section */}
//       <section className="w-full bg-white px-6 py-16 md:px-12 lg:px-20">
//         <div className="mx-auto max-w-5xl">
//           <h2 className="mb-14 text-sm font-bold uppercase tracking-[0.25em] text-black-600">
//             Our Company Foundation
//           </h2>

//           <div className="relative">
//             {/* top line */}
//             <div className="absolute left-0 right-0 top-2 hidden border-t border-gray-300 md:block"></div>

//             <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
//               {items.map((item, index) => (
//                 <div key={index} className="relative">
//                   {/* dot */}
//                   <div className="mb-6 hidden h-3 w-3 rounded-full bg-black md:block"></div>

//                   <h3 className="text-[15px] font-bold text-black">
//                     {item.title}
//                   </h3>

//                   <p className="mt-1 text-[13px] font-semibold text-gray-800">
//                     {item.subtitle}
//                   </p>

//                   <p className="mt-3 max-w-[260px] text-[13px] leading-6 text-gray-500">
//                     {item.description}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//         {/* CONCEPT SECTION */}
// <section className="w-full bg-[#e9e9e9] px-4 py-20 md:px-10 lg:px-16">
//   <div className="mx-auto max-w-[1400px] text-center">
//     <h2 className="text-[28px] font-medium uppercase tracking-[6px] text-black md:text-[34px]">
//       CONCEPT
//     </h2>

//     <div className="mx-auto mt-5 h-[55px] w-[1px] bg-gray-500"></div>

//     <div className="relative mt-10 overflow-hidden">
//       <img
//         src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80"
//         alt="Concept"
//         className="h-[420px] w-full object-cover md:h-[500px] lg:h-[560px]"
//       />

//       <div className="absolute inset-0 bg-black/30"></div>

//       <div className="absolute inset-0 flex items-center justify-center px-6">
//         <div className="max-w-4xl text-center text-white">
//           <h3 className="text-[28px] font-semibold leading-tight md:text-[40px] lg:text-[52px]">
//             Innovation-Driven Engineering Excellence
//           </h3>

//           <p className="mx-auto mt-6 max-w-3xl text-[16px] leading-8 md:text-[20px]">
//             At Arcot India, we believe innovation is the foundation of sustainable progress.
//           </p>

//           <p className="mx-auto mt-6 max-w-4xl text-[16px] leading-8 md:text-[20px]">
//             With a focus on smart lighting, intelligent infrastructure, and automation,
//             we deliver cutting-edge engineering solutions that redefine the future of
//             energy, power, and smart cities.
//           </p>
//         </div>
//       </div>
//     </div>
//   </div>
// </section>

// {/* WHY CHOOSE ARCOT */}
// <section className="w-full bg-[#e9e9e9] px-4 pb-20 pt-16 md:px-10 lg:px-16">
//   <div className="mx-auto max-w-6xl text-center">
//     <h2 className="text-[24px] font-medium uppercase tracking-[4px] text-black md:text-[32px]">
//       WHY CHOOSE ARCOT
//     </h2>

//     <div className="mx-auto mt-4 h-[45px] w-[1px] bg-gray-500"></div>

//     <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
//       <div>
//         <h3 className="text-[34px] font-semibold text-black">20+</h3>
//         <p className="mt-2 text-sm leading-6 text-gray-700">Founded Years</p>
//       </div>

//       <div>
//         <h3 className="text-[34px] font-semibold text-black">50+</h3>
//         <p className="mt-2 text-sm leading-6 text-gray-700">Project Sites Countries</p>
//       </div>

//       <div>
//         <h3 className="text-[34px] font-semibold text-black">100+</h3>
//         <p className="mt-2 text-sm leading-6 text-gray-700">Service Outdoor Projects</p>
//       </div>

//       <div>
//         <h3 className="text-[34px] font-semibold text-black">50+</h3>
//         <p className="mt-2 text-sm leading-6 text-gray-700">Production Base</p>
//       </div>

//       <div>
//         <h3 className="text-[34px] font-semibold text-black">100+</h3>
//         <p className="mt-2 text-sm leading-6 text-gray-700">R&amp;D Products</p>
//       </div>
//     </div>
//   </div>
// </section>
//       </section>
//     </div>
//   );
// }


import Navbar from "../components/Navbar";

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
        "Quality-first approach, continuous innovation, ethical practices, and long-term partnerships form the backbone of Arot India.",
    },
    {
      title: "Our Commitment",
      subtitle: "Industry Ready",
      description:
        "We are committed to delivering solutions that are efficient, scalable, and customer-focused to support growth and operational excellence.",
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

        <div className="absolute left-0 top-0 z-20 w-full">
          <Navbar />
        </div>

        <div className="relative z-10 flex h-full items-center justify-center">
          <h1 className="text-xl font-light tracking-[3px] text-white sm:text-2xl md:text-3xl lg:text-4xl">
            WHO WE ARE ?
          </h1>
        </div>
      </section>

      {/* ================= OUR COMPANY ================= */}

        <section className="w-full bg-white px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-14 text-sm font-bold uppercase tracking-[0.25em] text-black-600">
            Our Company Foundation
          </h2>

          <div className="relative">
            {/* top line */}
            <div className="absolute left-0 right-0 top-2 hidden border-t border-gray-300 md:block"></div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
              {items.map((item, index) => (
                <div key={index} className="relative">
                  {/* dot */}
                  <div className="mb-6 hidden h-3 w-3 rounded-full bg-black md:block"></div>

                  <h3 className="text-[15px] font-bold text-black">
                    {item.title}
                  </h3>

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
      
      {/* ================= SPACE BETWEEN ================= */}
      <div className="h-[40px] bg-[#e9e9e9]"></div>

      {/* ================= CONCEPT ================= */}
      <section className="w-full bg-[#e9e9e9] py-20">
        <div className="text-center">
          <h2 className="text-[30px] tracking-[6px] font-medium">CONCEPT</h2>
          <div className="mx-auto mt-5 h-[50px] w-[1px] bg-gray-500"></div>
        </div>

        {/* Wider Image */}
        <div className="mt-12 px-2 md:px-6 lg:px-8">
          <div className="relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80"
              alt="concept"
              className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover"
            />

            <div className="absolute inset-0 bg-black/30"></div>

            <div className="absolute inset-0 flex items-center justify-center px-6">
              <div className="max-w-4xl text-center text-white">
                <h3 className="text-[28px] md:text-[40px] lg:text-[48px] font-semibold">
                  Innovation-Driven Engineering Excellence
                </h3>

                <p className="mt-6 text-[16px] md:text-[18px] leading-7">
                  At Arcot India, we believe innovation is the foundation of sustainable progress.
                </p>

                <p className="mt-4 text-[16px] md:text-[18px] leading-7">
                  With a focus on smart lighting, intelligent infrastructure, and automation,
                  we deliver cutting-edge engineering solutions that redefine the future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE ARCOT ================= */}
      <section className="w-full bg-[#e9e9e9] py-20">
        <div className="text-center">
          <h2 className="text-[26px] tracking-[5px] font-medium">
            WHY CHOOSE ARCOT
          </h2>
          <div className="mx-auto mt-4 h-[45px] w-[1px] bg-gray-500"></div>
        </div>

        <div className="mt-14 mx-auto max-w-6xl px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 text-center">
          <div>
            <h3 className="text-[34px] font-semibold">20+</h3>
            <p className="text-sm text-gray-600 mt-2">Founded Years</p>
          </div>

          <div>
            <h3 className="text-[34px] font-semibold">50+</h3>
            <p className="text-sm text-gray-600 mt-2">Project Sites Countries</p>
          </div>

          <div>
            <h3 className="text-[34px] font-semibold">100+</h3>
            <p className="text-sm text-gray-600 mt-2">Service Outdoor Projects</p>
          </div>

          <div>
            <h3 className="text-[34px] font-semibold">50+</h3>
            <p className="text-sm text-gray-600 mt-2">Production Base</p>
          </div>

          <div>
            <h3 className="text-[34px] font-semibold">100+</h3>
            <p className="text-sm text-gray-600 mt-2">R&amp;D Products</p>
          </div>
        </div>
      </section>

    </div>
  );
}




