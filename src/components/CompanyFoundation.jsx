// import React from "react";

// export default function CompanyFoundation() {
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
//     <section className="w-full bg-white px-6 py-16 md:px-12 lg:px-20">
//       <div className="mx-auto max-w-5xl">
//         <h2 className="mb-14 text-sm font-bold uppercase tracking-[0.25em] text-black-600">
//           Our Company Foundation
//         </h2>

//         <div className="relative">
//           <div className="absolute left-0 right-0 top-2 hidden border-t border-gray-300 md:block"></div>

//           <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
//             {items.map((item, index) => (
//               <div key={index}>
//                 <div className="mb-6 hidden h-3 w-3 rounded-full bg-black md:block"></div>

//                 <h3 className="text-[15px] font-bold text-black">
//                   {item.title}
//                 </h3>

//                 <p className="mt-1 text-[13px] font-semibold text-gray-800">
//                   {item.subtitle}
//                 </p>

//                 <p className="mt-3 text-[13px] leading-6 text-gray-500">
//                   {item.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }