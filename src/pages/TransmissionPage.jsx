



// import { useEffect, useMemo, useState } from "react";
// import { ChevronDown } from "lucide-react";

// export default function TransmissionPage() {
//   const hero = {
//     title: "Power That Moves You Forward",
//     subtitle:
//       "High-performance transmissions engineered for strength, speed, and reliability.",
//     image: "/img/powerimg/transmission/transmisstionbanner.png",
//   };

//   const services = [
//     {
//       title: "HIGH VOLTAGE TRANSMISSION LINE INSTALLATION",
//       label: "Service",
//       desc: "Installation and servicing of high voltage transmission lines to ensure safe, efficient, and reliable power transfer over long distances.",
//       image: "/img/powerimg/transmission/Highvoltagetransmisstion lines.png",
//     },
//     {
//       title: "OVERHEAD & UNDERGROUND TRANSMISSION LINES",
//       label: "Service",
//       desc: "Design, installation, and maintenance of overhead and underground transmission lines to ensure safe and reliable power delivery.",
//       image: "/img/powerimg/transmission/undergroundtmlines.png",
//     },
//     {
//       title: "SUBSTATION CONNECTION WORKS",
//       label: "Service",
//       desc: "Execution of substation installation, testing, commissioning, and maintenance to ensure reliable and efficient power distribution.",
//       image: "/img/powerimg/transmission/substationconnectionwork.png",
//     },
//     {
//       title: "CABLE LAYING & TERMINATION",
//       label: "Service",
//       desc: "Professional laying and termination of power cables to ensure safe, efficient, and long-lasting electrical connectivity.",
//       image: "/img/powerimg/transmission/cablelayingtermination.png",
//     },
//     {
//       title: "TESTING & COMMISSIONING",
//       label: "Service",
//       desc: "Comprehensive testing and commissioning of electrical systems to ensure safety, reliability, and compliance with standards.",
//       image: "/img/powerimg/transmission/testingandcommisstioning.png",
//     },
//     {
//       title: "MAINTENANCE & FAULT RECTIFICATION",
//       label: "Service",
//       desc: "Preventive maintenance and quick fault rectification services to ensure uninterrupted and reliable electrical system operation.",
//       image: "/img/powerimg/transmission/maintenanaceandfaultrectification.png",
//     },
//   ];



//   const data = [
//     {
//       title: "IS / IEC Standards",
//       desc: "Operations strictly adhere to IS and IEC standards, ensuring globally recognized safety, quality, and performance.",
//       icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
//     },
//     {
//       title: "EHV Safety Standards",
//       desc: "High-voltage operations follow stringent EHV safety protocols to prevent electrical hazards and ensure maximum protection.",
//       icon: "https://cdn-icons-png.flaticon.com/512/3596/3596099.png",
//     },
//     {
//       title: "Proper Earthing System",
//       desc: "Robust earthing systems are implemented to safely discharge fault currents and protect both personnel and equipment.",
//       icon: "https://cdn-icons-png.flaticon.com/512/942/942748.png",
//     },
//     {
//       title: "Safety Equipment Usage",
//       desc: "Mandatory use of certified safety gear ensures a safe working environment at every stage of operation.",
//       icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
//     },
//     {
//       title: "Skilled & Certified Workforce",
//       desc: "All tasks are handled by trained, certified professionals with proven technical expertise and safety awareness.",
//       icon: "https://cdn-icons-png.flaticon.com/512/3596/3596099.png",
//     },
//     {
//       title: "Regular Inspections",
//       desc: "Routine inspections and audits are conducted to identify risks early and maintain consistent safety compliance.",
//       icon: "https://cdn-icons-png.flaticon.com/512/942/942748.png",
//     },
//   ];

//   const capabilitySections = [
//     {
//       id: "tls0",
//       nav: "765KV",
//       title: "765KV TRANSMISSION LINES",
//       desc: "Executing Ultra High Voltage (UHV) transmission projects with precision, safety, and advanced engineering standards.",
//       points: [
//         "765KV EHV Line Construction",
//         "Multi-Circuit Tower Erection",
//         "High Capacity Conductor Stringing",
//         "Testing, Energization & Commissioning",
//       ],
//       image: "/img/powerimg/transmission/765kvtrline.png",
//     },
//     {
//       id: "tls1",
//       nav: "400KV",
//       title: "400KV TRANSMISSION LINES",
//       desc: "Building India’s power ecosystem through reliable infrastructure and inclusive growth.",
//       points: [
//         "Extra High Voltage [EHV] Line Works",
//         "Tower Erection",
//         "Stringing & Sagging",
//         "Testing & Commissioning",
//       ],
//       image: "/img/powerimg/transmission/400kvtrline.png",
//     },
//     {
//       id: "tls2",
//       nav: "220KV",
//       title: "220KV TRANSMISSION LINES",
//       desc: "High voltage corridor execution with dependable construction quality and system safety.",
//       points: [
//         "High Voltage Line Installation",
//         "Overhead Line Construction",
//         "Substation Connectivity",
//         "Maintenance Services",
//       ],
//       image: "/img/powerimg/transmission/200kvtrline.png",
//     },
//     {
//       id: "tls3",
//       nav: "110KV",
//       title: "110KV TRANSMISSION LINES",
//       desc: "Reliable medium-scale transmission infrastructure with strong field execution standards.",
//       points: [
//         "Transmission Line Erection",
//         "Conductor Stringing",
//         "Hardware Installation",
//       ],
//       image: "/img/powerimg/transmission/110kvtrline.png",
//     },
//     {
//       id: "tls4",
//       nav: "66KV",
//       title: "66KV TRANSMISSION LINES",
//       desc: "Fast and efficient project delivery for utility and industrial power networks.",
//       points: [
//         "Medium Voltage Line Works",
//         "Pole / Tower Erection",
//         "Power Line Testing",
//       ],
//       image: "/img/powerimg/transmission/66kvtrline.png",
//     },
//     {
//       id: "tls5",
//       nav: "33KV",
//       title: "33KV TRANSMISSION LINES",
//       desc: "HT line execution for industrial zones, utilities, and supporting infrastructure.",
//       points: [
//         "HT Line Installation",
//         "Industrial & Utility Projects",
//         "Fault Rectification",
//       ],
//       image: "/img/powerimg/transmission/33kvtrline.png",
//     },
//     {
//       id: "tls6",
//       nav: "11KV",
//       title: "11KV TRANSMISSION LINES",
//       desc: "Dependable distribution and sub-transmission works for urban and rural electrification.",
//       points: [
//         "Distribution & Sub-Transmission Lines",
//         "Urban & Rural Projects",
//         "Maintenance & Upgradation",
//       ],
//       image: "/img/powerimg/transmission/11kvtrline.png",
//     },
//   ];

//   const erectionItems = [
//     {
//       title: "Tower/Pole Erection",
//       image: "/img/powerimg/transmission/Tower_Pole Erection.png",
//     },
//     {
//       title: "Conductor Stringing",
//       image: "/img/powerimg/transmission/Conductor Stringing.png",
//     },
//     {
//       title: "Insulator & Hardware Fixing",
//       image: "/img/powerimg/transmission/Insulator & Hardware Fixing.png",
//     },
//     {
//       title: "Sag Tensioning",
//       image: "/img/powerimg/transmission/Sag Tensioning.png",
//     },
//     {
//       title: "Line Alignment",
//       image: "/img/powerimg/transmission/Line Alignment.png",
//     },
//     {
//       title: "Safety Compliance",
//       image: "/img/powerimg/transmission/Safety Compliance.png",
//     },
//   ];

//   const standards = [
//     {
//       title: "IS / IEC Standards",
//       desc: "Operations strictly adhere to IS and IEC standards, ensuring globally recognized safety, quality, and performance.",
//       icon: "🛡️",
//     },
//     {
//       title: "EHV Safety Standards",
//       desc: "High-voltage operations follow stringent EHV safety protocols to prevent electrical hazards and ensure maximum protection.",
//       icon: "⚡",
//     },
//     {
//       title: "Proper Earthing System",
//       desc: "Robust earthing systems are implemented to safely discharge fault currents and protect both personnel and equipment.",
//       icon: "🔌",
//     },
//     {
//       title: "Safety Equipment Usage",
//       desc: "Mandatory use of certified safety gear ensures a safe working environment at every stage of operation.",
//       icon: "⛑️",
//     },
//     {
//       title: "Skilled & Certified Workforce",
//       desc: "All tasks are handled by trained, certified professionals with proven technical expertise and safety awareness.",
//       icon: "👷",
//     },
//     {
//       title: "Regular Inspections",
//       desc: "Routine inspections and audits are conducted to identify risks early and maintain consistent safety compliance.",
//       icon: "📋",
//     },
//   ];
// const faqs = [
//     {
//       q: "What types of transmissions do you offer?",
//       a: "We offer a range of transmission solutions including manual, automatic, CVT, and semi-automatic systems, designed to meet diverse vehicle and operational requirements.",
//     },
//     {
//       q: "How do I know if my transmission needs repair or replacement?",
//       a: "Common signs include delayed shifting, unusual noises, slipping gears, fluid leaks, warning lights, or a burning smell. If you notice any of these, it’s best to have your transmission inspected promptly.",
//     },
//     {
//       q: "Are your transmissions tested for quality and durability?",
//       a: "Yes. All our transmission systems undergo rigorous quality checks and performance testing to ensure durability, reliability, and compliance with industry standards.",
//     },
//     {
//       q: "How long does transmission installation or replacement take?",
//       a: "Installation time varies by transmission type and application but typically ranges from a few hours to one full working day.",
//     },
//   ];
//   const [activeService, setActiveService] = useState(null);
//   const [activeErection, setActiveErection] = useState(5);
//   const [openFaq, setOpenFaq] = useState(null);
//   const [activeCapability, setActiveCapability] = useState("tls0");

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveErection((prev) => (prev + 1) % erectionItems.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, [erectionItems.length]);

//   useEffect(() => {
//     const handler = () => {
//       let current = "tls0";
//       capabilitySections.forEach((section) => {
//         const el = document.getElementById(section.id);
//         if (!el) return;
//         const top = el.offsetTop - 180;
//         if (window.scrollY >= top) current = section.id;
//       });
//       setActiveCapability(current);
//     };

//     window.addEventListener("scroll", handler);
//     handler();
//     return () => window.removeEventListener("scroll", handler);
//   }, [capabilitySections]);

//   const particleDots = useMemo(
//     () =>
//       Array.from({ length: 26 }, (_, i) => ({
//         id: i,
//         left: `${Math.random() * 100}%`,
//         top: `${Math.random() * 100}%`,
//         size: `${Math.random() * 6 + 2}px`,
//         delay: `${Math.random() * 5}s`,
//         duration: `${Math.random() * 4 + 5}s`,
//       })),
//     []
//   );

//   return (
//     <>
//       {/* HERO */}
//       <section className="relative h-screen overflow-hidden bg-black">
//         <img
//           src={hero.image}
//           alt={hero.title}
//           className="absolute inset-0 h-full w-full scale-[1.03] object-cover brightness-[0.45] contrast-125"
//         />

//         <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/20" />

//         {particleDots.map((dot) => (
//           <span
//             key={dot.id}
//             className="absolute rounded-full bg-sky-200/70 animate-pulse"
//             style={{
//               left: dot.left,
//               top: dot.top,
//               width: dot.size,
//               height: dot.size,
//               animationDelay: dot.delay,
//               animationDuration: dot.duration,
//             }}
//           />
//         ))}

//         <div className="relative z-10 flex h-full items-end px-6 pb-[16%] md:px-12 lg:px-24">
//           <div className="max-w-[640px]">
//             <h1 className="text-[14px] font-semibold leading-[1.08] text-white md:text-[36px] lg:text-[44px]">
//               {hero.title}
//             </h1>
//             <p className="mt-5 max-w-[400px] text-[10px] leading-8 text-white/85 md:text-[14px]">
//               {hero.subtitle}
//             </p>
//           </div>
//         </div>
//       </section>

//      {/* SERVICES GRID */}
// <section className="bg-[#cfcdcd] px-4 py-12 md:px-8 lg:px-12">
//   <div className="mx-auto max-w-[900px]">
//     {/* Heading */}
//     <div className="mb-8 text-center">
//       <h2 className="text-[24px] font-semibold uppercase tracking-[1px] text-white md:text-[32px]">
//         OUR SERVICES
//       </h2>
//       <p className="mt-2 text-[10px] uppercase tracking-[4px] text-[#4a4a4a] md:text-[11px]">
//         Power Transmission Expertise
//       </p>
//     </div>

//     {/* Cards */}
//     <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
//       {services.map((item, index) => {
//         const isActive = activeService === index;

//         return (
//           <div
//             key={item.title}
//             className="group relative h-[180px] w cursor-pointer overflow-hidden bg-black md:h-[320px]"
//             onMouseEnter={() => setActiveService(index)}
//             onMouseLeave={() => setActiveService(null)}
//             onClick={() => setActiveService(isActive ? null : index)}
//           >
//             {/* Image */}
//             <img
//               src={item.image}
//               alt={item.title}
//               className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
//             />

//             {/* Dark overlay */}
//             <div className="absolute inset-0 bg-black/25" />

//             {/* Title */}
//             <div className="absolute left-0 top-0 z-10 w-full p-5">
//               <h3 className="max-w-[90%] text-[13px] font-semibold uppercase leading-[1.45] text-white md:text-[14px]">
//                 {item.title}
//               </h3>
//             </div>

//             {/* Hover content */}
//             <div
//               className={`absolute bottom-0 left-0 z-20 flex h-full w-full translate-x-full flex-col justify-end bg-gradient-to-r from-white/75 to-black/75 p-5 text-white transition duration-500 ${
//                 isActive ? "translate-x-0" : ""
//               } md:group-hover:translate-x-0`}
//             >
//               <span className="mb-2 text-[10px] uppercase tracking-[2px] text-white/80">
//                 {item.label}
//               </span>
//               <p className="max-w-[85%] text-[12px] leading-6 text-white">
//                 {item.desc}
//               </p>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   </div>
// </section>

//       {/* CAPABILITIES */}
//       <section className="bg-white px-4 py-12 md:px-8 lg:px-10">
//         <div className="mx-auto grid max-w-[900px] grid-cols-1 gap-10 lg:grid-cols-[260px_1fr]">
//           <aside className="lg:sticky lg:top-[110px] lg:self-start">
//             <h3 className="mb-7 text-[14px] font-normal text-[#111]">
//               TRANSMISSION LINE CAPABILITIES
//             </h3>

//             <div className="relative ml-2 border-l border-[#d6e2de] pl-7 max-lg:hidden">
//               {capabilitySections.map((item) => (
//                 <a
//                   key={item.id}
//                   href={`#${item.id}`}
//                   className={`relative mb-2 block text-[10px] transition ${
//                     activeCapability === item.id
//                       ? "font-normal text-[#222]"
//                       : "text-[#666]"
//                   }`}
//                 >
//                   <span
//                     className={`absolute -left-[38px] top-[6px] h-[10px] w-[10px] rounded-full border-2 ${
//                       activeCapability === item.id
//                         ? "border-[#404040] bg-[#404040]"
//                         : "border-[#5a5a5a] bg-white"
//                     }`}
//                   />
//                   {item.nav}
//                 </a>
//               ))}
//             </div>
//           </aside>

//           <div>
//             {capabilitySections.map((item) => (
//               <section
//                 id={item.id}
//                 key={item.id}
//                 className="pb-20 scroll-mt-28"
//               >
//                 <h2 className="text-[15px] font-light text-[#222] md:text-[20px]">
//                   {item.title}
//                 </h2>
//                 <p className="mt-4 text-[11px] leading-8 text-[#444]">
//                   {item.desc}
//                 </p>

//                 <h4 className="mt-8 text-[12px] font-normal text-[#222]">
//                   Key Focus Areas
//                 </h4>
//                 <ul className="mt-4 list-disc space-y-3 pl-6 text-[12px] text-[#222]">
//                   {item.points.map((point) => (
//                     <li key={point}>{point}</li>
//                   ))}
//                 </ul>

//                 <img
//                   src={item.image}
//                   alt={item.title}
//                   className="mt-7 h-[320px] w-full object-cover shadow-[0_12px_28px_rgba(0,0,0,0.08)] md:h-[460px] lg:h-[530px]"
//                 />
//               </section>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ERECTION WORKS */}
//       <section className="relative min-h-screen overflow-hidden text-white">
//         <div className="absolute inset-0 bg-[url('/img/powerimg/transmission/Safety Compliance.png')] bg-cover bg-center" />
//         <div className="absolute inset-0 bg-black/35" />

//         <div className="relative z-10 flex min-h-screen items-center justify-center p-5 md:p-10">
//           <div className="flex h-[92vh] w-full max-w-[1400px] overflow-hidden bg-black/55 max-md:flex-col">
//             <div className="flex w-[30%] flex-col justify-center border-r border-white/15 p-8 md:p-10 max-md:w-full max-md:border-r-0">
//               <h3 className="mb-7 text-[15px] font-light md:text-[20px]">
//                 TRANSMISSION LINE ERECTION WORKS
//               </h3>

//               <div className="space-y-4">
//                 {erectionItems.map((item, index) => (
//                   <button
//                     key={item.title}
//                     onClick={() => setActiveErection(index)}
//                     className={`block text-left text-[15px] transition ${
//                       activeErection === index
//                         ? "scale-[1.04] font-semibold text-white opacity-100"
//                         : "font-light text-white/70"
//                     }`}
//                   >
//                     {item.title}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div className="relative w-[70%] overflow-hidden max-md:h-[55vh] max-md:w-full">
//               {erectionItems.map((item, index) => (
//                 <img
//                   key={item.title}
//                   src={item.image}
//                   alt={item.title}
//                   className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
//                     activeErection === index
//                       ? "translate-y-0 opacity-100"
//                       : index < activeErection
//                       ? "-translate-y-full opacity-0"
//                       : "translate-y-full opacity-0"
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

// {/* SAFETY */}
//     <section className="bg-[#f8f9fa] py-10 px-4">
//   <div className="max-w-[700px] mx-auto">
    
//     {/* TITLE */}
//     <h2 className="text-center text-[13px] md:text-[20px] font-semibold text-[#1a1a1a] mb-8">
//       SAFETY & STANDARDS / QUALITY ASSURANCE
//     </h2>

//     {/* GRID */}
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
//       {data.map((item, index) => (
//         <div
//           key={index}
//           className="bg-white border border-[#eee] 
//                      p-4 text-center 
//                      transition duration-300 
//                      hover:-translate-y-1 hover:shadow-lg"
//         >
//           {/* ICON */}
//           <img
//             src={item.icon}
//             alt=""
//             className="w-[40px] mx-auto mb-2"
//           />

//           {/* TITLE */}
//           <h3 className="text-[11px] font-semibold text-[#222] mb-1">
//             {item.title}
//           </h3>

//           {/* DESC */}
//           <p className="text-[10px] text-[#555] leading-5">
//             {item.desc}
//           </p>
//         </div>
//       ))}
//     </div>

//   </div>
// </section>
    
//       {/* FAQ */}
//      <section className="w-full bg-black px-4 py-20 md:px-6 lg:px-8 lg:py-24">
//       <div className="mx-auto max-w-[820px] text-center text-white">
//         <p className="mb-4 text-[11px] font-medium tracking-[3px] text-[#b0b0b0]">
//           TRUSTED BY
//         </p>

//         <h2 className="mb-12 text-[20px] font-semibold text-white leading-[1.25] md:text-[36px]">
//           Frequently
//           <br />
//           Asked Questions
//         </h2>

//         <div className="space-y-3">
//   {faqs.map((item, index) => {
//     const isOpen = openFaq === index;

//     return (
//       <div
//         key={index}
//         className="bg-white text-black transition-all duration-300"
//       >
//         <button
//           type="button"
//           onClick={() => setOpenFaq(isOpen ? null : index)}
//           className="flex w-full items-center justify-between px-5 py-4 text-left md:px-6 md:py-4"
//         >
//           <span className="pr-4 text-[13px] font-light leading-5 text-[#111] md:text-[14px]">
//             {item.q}
//           </span>

//           <span
//             className={`inline-block text-[16px] leading-none text-black transition-transform duration-300 ${
//               isOpen ? "rotate-180" : "rotate-0"
//             }`}
//           >
//             ▼
//           </span>
//         </button>

//         <div
//           className={`overflow-hidden transition-all duration-300 ${
//             isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
//           }`}
//         >
//           <p className="px-5 pb-4 text-left text-[12px] font-light leading-6 text-[#191a1a] md:px-6 md:text-[13px]">
//             {item.a}
//           </p>
//         </div>
//       </div>
//     );
//   })}
// </div>
//       </div>
//     </section>
//       {/* CTA */}
//       <section className="relative flex min-h-[420px] items-center overflow-hidden">
//         <div className="absolute inset-0 bg-[url('/img/powerimg/line3.jpg')] bg-cover bg-center blur-[1px] scale-[1.05]" />
//         <div className="absolute inset-0 bg-gradient-to-r from-[#2b2d36]/95 via-[#636365]/88 to-[#f0eef6]/75" />

//         <div className="relative z-10 mx-auto w-full max-w-[1280px] px-8 md:px-12 lg:px-16">
//           <div className="max-w-[600px] text-white">
//             <h2 className="text-[22px] font-normal md:text-[22px]">
//               CALL TO ACTION
//             </h2>
//             <p className="mt-4 max-w-[300px] text-[12px] leading-8 text-white/90">
//               Help us build the infrastructure behind some of the most successful ecommerce stores online.
//             </p>

//             <a
//               href="/contact"
//               className="mt-8 inline-flex items-center gap-3 bg-white px-2 py-1 text-[14px] font-light text-black shadow-[0_10px_30px_rgba(0,0,0,0.15)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(0,0,0,0.25)]"
//             >
//               <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#252527] text-[10px] text-white">
//                 ▶
//               </span>
//               KNOW MORE
//             </a>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }