// import { useEffect, useMemo, useState } from "react";
// import { useParams } from "react-router-dom";
// import powerData from "../data/powerData";

// export default function PowerDetail() {
//   const { type } = useParams();
//   const page = powerData[type];

//   const [activeService, setActiveService] = useState(null);
//   const [activeCapability, setActiveCapability] = useState(
//     page?.capabilitySections?.[0]?.id || ""
//   );
//   const [activeErection, setActiveErection] = useState(0);
//   const [openFaq, setOpenFaq] = useState(null);

//   useEffect(() => {
//     setActiveService(null);
//     setActiveCapability(page?.capabilitySections?.[0]?.id || "");
//     setActiveErection(0);
//     setOpenFaq(null);
//   }, [type, page]);

//   useEffect(() => {
//     if (!page?.erectionItems?.length) return;

//     const interval = setInterval(() => {
//       setActiveErection((prev) => (prev + 1) % page.erectionItems.length);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, [page]);

//   useEffect(() => {
//     if (!page?.capabilitySections?.length) return;

//     const handler = () => {
//       let current = page.capabilitySections[0].id;

//       page.capabilitySections.forEach((section) => {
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
//   }, [page]);

//   const particleDots = useMemo(
//     () =>
//       Array.from({ length: 24 }, (_, i) => ({
//         id: i,
//         left: `${Math.random() * 100}%`,
//         top: `${Math.random() * 100}%`,
//         size: `${Math.random() * 6 + 2}px`,
//         delay: `${Math.random() * 5}s`,
//         duration: `${Math.random() * 4 + 5}s`,
//       })),
//     []
//   );

//   if (!page) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center text-[20px]">
//         Page Not Found
//       </div>
//     );
//   }

//   return (
//     <>
//       {/* HERO */}
//       <section className="relative h-screen overflow-hidden bg-black">
//         <img
//           src={page.hero.image}
//           alt={page.hero.title}
//           className="absolute inset-0 h-full w-full scale-[1.03] object-cover brightness-[0.45] contrast-125"
//         />

//         <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/20" />

//         {particleDots.map((dot) => (
//           <span
//             key={dot.id}
//             className="absolute animate-pulse rounded-full bg-sky-200/50"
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
//           <div className="max-w-[700px]">
//             <h1 className="text-[22px] font-semibold leading-tight text-white md:text-[38px] lg:text-[52px]">
//               {page.hero.title}
//             </h1>
//             <p className="mt-4 max-w-[480px] text-[12px] leading-7 text-white/85 md:text-[16px]">
//               {page.hero.subtitle}
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* SERVICES */}
//       {!!page.services?.length && (
//         <section className="bg-black px-4 py-14 md:px-8 lg:px-12">
//           <div className="mx-auto max-w-[1150px]">
//             <div className="mb-10 text-center">
//               <h2 className="text-[24px] font-semibold uppercase tracking-[1px] text-white md:text-[42px]">
//                 {page.servicesHeading}
//               </h2>
//               {!!page.servicesSubheading && (
//                 <p className="mt-2 text-[10px] uppercase tracking-[4px] text-[#8a8a8a] md:text-[11px]">
//                   {page.servicesSubheading}
//                 </p>
//               )}
//             </div>

//             <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
//               {page.services.map((item, index) => {
//                 const isActive = activeService === index;

//                 return (
//                   <div
//                     key={item.title}
//                     className="group relative h-[260px] cursor-pointer overflow-hidden bg-black md:h-[430px]"
//                     onMouseEnter={() => setActiveService(index)}
//                     onMouseLeave={() => setActiveService(null)}
//                     onClick={() => setActiveService(isActive ? null : index)}
//                   >
//                     <img
//                       src={item.image}
//                       alt={item.title}
//                       className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
//                     />

//                     <div className="absolute inset-0 bg-black/20" />

//                     <div className="absolute left-0 top-0 z-10 w-full p-5 md:p-7">
//                       <h3 className="max-w-[90%] text-[16px] font-semibold leading-[1.35] text-white md:text-[22px]">
//                         {item.title}
//                       </h3>
//                     </div>

//                     <div
//                       className={`absolute top-0 right-0 z-20 flex h-full w-[40%] flex-col justify-center bg-black/75 px-5 text-white transition duration-500 ${
//                         isActive ? "translate-x-0" : "translate-x-full"
//                       } md:group-hover:translate-x-0`}
//                     >
//                       <span className="mb-4 text-[11px] uppercase tracking-[3px] text-white/80">
//                         {item.label}
//                       </span>
//                       <p className="text-[13px] leading-7 text-white">
//                         {item.desc}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* CAPABILITIES */}
//       {!!page.capabilitySections?.length && (
//         <section className="bg-[#f1f1f1] px-4 py-14 md:px-8 lg:px-10">
//           <div className="mx-auto max-w-[1200px]">
//             <h2 className="mb-10 text-center text-[24px] font-normal uppercase text-[#222] md:text-[40px]">
//               SERVICES BREAKDOWN
//             </h2>

//             <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">
//               <aside className="lg:sticky lg:top-[110px] lg:self-start">
//                 <h3 className="mb-7 text-[16px] font-normal text-[#111]">
//                   {page.capabilityLabel}
//                 </h3>

//                 <div className="relative ml-2 border-l border-[#d6d6d6] pl-7 max-lg:hidden">
//                   {page.capabilitySections.map((item) => (
//                     <a
//                       key={item.id}
//                       href={`#${item.id}`}
//                       className={`relative mb-6 block text-[14px] transition ${
//                         activeCapability === item.id
//                           ? "font-normal text-[#222]"
//                           : "text-[#666]"
//                       }`}
//                     >
//                       <span
//                         className={`absolute -left-[38px] top-[6px] h-[10px] w-[10px] rounded-full border ${
//                           activeCapability === item.id
//                             ? "border-[#404040] bg-[#404040]"
//                             : "border-[#666] bg-white"
//                         }`}
//                       />
//                       {item.nav}
//                     </a>
//                   ))}
//                 </div>
//               </aside>

//               <div>
//                 {page.capabilitySections.map((item) => (
//                   <section
//                     id={item.id}
//                     key={item.id}
//                     className="pb-20 scroll-mt-28"
//                   >
//                     <h2 className="text-[22px] font-light text-[#222] md:text-[30px]">
//                       {item.title}
//                     </h2>

//                     {!!item.desc && (
//                       <p className="mt-4 text-[14px] leading-8 text-[#444]">
//                         {item.desc}
//                       </p>
//                     )}

//                     <h4 className="mt-6 text-[18px] font-normal text-[#222]">
//                       Key Focus Areas
//                     </h4>

//                     <ul className="mt-4 list-disc space-y-3 pl-6 text-[14px] text-[#222]">
//                       {item.points.map((point) => (
//                         <li key={point}>{point}</li>
//                       ))}
//                     </ul>

//                     <img
//                       src={item.image}
//                       alt={item.title}
//                       className="mt-8 h-[260px] w-full object-cover shadow-[0_12px_28px_rgba(0,0,0,0.08)] md:h-[420px] lg:h-[520px]"
//                     />
//                   </section>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* ERECTION */}
//       {!!page.erectionItems?.length && page.erectionStyle === "split" && (
//         <section className="relative min-h-screen overflow-hidden text-white">
//           <div
//             className="absolute inset-0 bg-cover bg-center"
//             style={{
//               backgroundImage: `url('${page.erectionItems[activeErection].image}')`,
//             }}
//           />
//           <div className="absolute inset-0 bg-black/45" />

//           <div className="relative z-10 flex min-h-screen items-center justify-center p-5 md:p-10">
//             <div className="flex h-[92vh] w-full max-w-[1400px] overflow-hidden bg-black/55 max-md:flex-col">
//               <div className="flex w-[30%] flex-col justify-center border-r border-white/15 p-8 md:p-10 max-md:w-full max-md:border-r-0">
//                 <h3 className="mb-7 text-[15px] font-light md:text-[20px]">
//                   {page.erectionTitle}
//                 </h3>

//                 <div className="space-y-4">
//                   {page.erectionItems.map((item, index) => (
//                     <button
//                       key={item.title}
//                       onClick={() => setActiveErection(index)}
//                       className={`block text-left text-[15px] transition ${
//                         activeErection === index
//                           ? "scale-[1.04] font-semibold text-white opacity-100"
//                           : "font-light text-white/70"
//                       }`}
//                     >
//                       {item.title}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div className="relative w-[70%] overflow-hidden max-md:h-[55vh] max-md:w-full">
//                 {page.erectionItems.map((item, index) => (
//                   <img
//                     key={item.title}
//                     src={item.image}
//                     alt={item.title}
//                     className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
//                       activeErection === index
//                         ? "translate-y-0 opacity-100"
//                         : index < activeErection
//                         ? "-translate-y-full opacity-0"
//                         : "translate-y-full opacity-0"
//                     }`}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>
//       )}

//       {!!page.erectionItems?.length && page.erectionStyle === "tabs" && (
//         <section className="bg-[#b7b4b4] px-4 py-16 md:px-8 lg:px-10">
//           <div className="mx-auto max-w-[1100px]">
//             <h2 className="mb-10 text-center text-[26px] font-light text-white md:text-[44px]">
//               {page.erectionTitle}
//             </h2>

//             <div className="mx-auto flex max-w-[800px] overflow-hidden bg-white shadow-[0_8px_30px_rgba(0,0,0,0.2)] max-lg:flex-col">
//               <div className="flex-1 bg-white p-8 md:p-10">
//                 <h3 className="text-[20px] font-semibold text-black md:text-[26px]">
//                   {page.erectionItems[activeErection].title}
//                 </h3>

//                 <p className="mt-3 max-w-[420px] text-[14px] leading-7 text-[#444]">
//                   {page.erectionItems[activeErection].desc}
//                 </p>

//                 <img
//                   src={page.erectionItems[activeErection].image}
//                   alt={page.erectionItems[activeErection].title}
//                   className="mt-8 h-[220px] w-full object-cover md:h-[360px]"
//                 />
//               </div>

//               <div className="flex w-[220px] bg-[#f8f8f8] max-lg:w-full max-lg:flex-wrap">
//                 {page.erectionItems.map((item, index) => (
//                   <button
//                     key={item.title}
//                     onMouseEnter={() => setActiveErection(index)}
//                     onClick={() => setActiveErection(index)}
//                     className={`flex flex-1 items-center justify-center border-l border-[#d2d2d2] px-3 py-5 text-center text-[14px] font-medium transition max-lg:min-w-[50%] max-lg:border-l-0 max-lg:border-t ${
//                       activeErection === index
//                         ? "bg-[#6c6c6c] text-white"
//                         : "bg-white text-[#333]"
//                     }`}
//                   >
//                     <span className="hidden lg:block [writing-mode:vertical-rl] rotate-180">
//                       {item.title}
//                     </span>
//                     <span className="lg:hidden">{item.title}</span>
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* SAFETY */}
//       {!!page.safetyItems?.length && (
//         <section className="bg-[#f8f9fa] px-4 py-12">
//           <div className="mx-auto max-w-[1100px]">
//             <h2 className="mb-10 text-center text-[18px] font-semibold text-[#1a1a1a] md:text-[24px]">
//               {page.safetyTitle}
//             </h2>

//             <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//               {page.safetyItems.map((item, index) => (
//                 <div
//                   key={index}
//                   className="border border-[#eee] bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg"
//                 >
//                   <img src={item.icon} alt="" className="mx-auto mb-3 w-[50px]" />
//                   <h3 className="mb-2 text-[16px] font-semibold text-[#222]">
//                     {item.title}
//                   </h3>
//                   <p className="text-[13px] leading-6 text-[#555]">
//                     {item.desc}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* FAQ */}
//       {!!page.faqs?.length && (
//         <section className="w-full bg-black px-4 py-16 md:px-6 lg:px-8 lg:py-20">
//           <div className="mx-auto max-w-[820px] text-center text-white">
//             <p className="mb-4 text-[11px] font-medium tracking-[3px] text-[#b0b0b0]">
//               TRUSTED BY
//             </p>

//             <h2 className="mb-10 text-[22px] font-semibold leading-[1.25] md:text-[36px]">
//               Frequently
//               <br />
//               Asked Questions
//             </h2>

//             <div className="space-y-3">
//               {page.faqs.map((item, index) => {
//                 const isOpen = openFaq === index;

//                 return (
//                   <div
//                     key={index}
//                     className="bg-white text-black transition-all duration-300"
//                   >
//                     <button
//                       type="button"
//                       onClick={() => setOpenFaq(isOpen ? null : index)}
//                       className="flex w-full items-center justify-between px-5 py-4 text-left md:px-6"
//                     >
//                       <span className="pr-4 text-[13px] font-light leading-5 text-[#111] md:text-[14px]">
//                         {item.q}
//                       </span>

//                       <span
//                         className={`inline-block text-[16px] leading-none transition-transform duration-300 ${
//                           isOpen ? "rotate-180" : ""
//                         }`}
//                       >
//                         ▼
//                       </span>
//                     </button>

//                     <div
//                       className={`overflow-hidden transition-all duration-300 ${
//                         isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
//                       }`}
//                     >
//                       <p className="px-5 pb-4 text-left text-[12px] font-light leading-6 text-[#191a1a] md:px-6 md:text-[13px]">
//                         {item.a}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* CTA */}
//       <section className="relative flex min-h-[420px] items-center overflow-hidden">
//         <div
//           className="absolute inset-0 scale-[1.05] bg-cover bg-center blur-[1px]"
//           style={{ backgroundImage: `url('${page.cta.image}')` }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-[#2b2d36]/95 via-[#636365]/88 to-[#f0eef6]/75" />

//         <div className="relative z-10 mx-auto w-full max-w-[1280px] px-8 md:px-12 lg:px-16">
//           <div className="max-w-[600px] text-white">
//             <h2 className="text-[24px] font-normal md:text-[32px]">
//               {page.cta.title}
//             </h2>

//             <p className="mt-4 max-w-[430px] text-[13px] leading-7 text-white/90 md:text-[16px]">
//               {page.cta.desc}
//             </p>

//             <a
//               href={page.cta.link}
//               className="mt-8 inline-flex items-center gap-3 bg-white px-5 py-3 text-[13px] font-light text-black shadow-[0_10px_30px_rgba(0,0,0,0.15)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(0,0,0,0.25)]"
//             >
//               <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#252527] text-[10px] text-white">
//                 ▶
//               </span>
//               {page.cta.buttonText}
//             </a>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }




import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import powerData from "../data/powerData";

export default function PowerDetail() {
  const { type } = useParams();
  const page = powerData[type];

  const [activeService, setActiveService] = useState(null);
  const [activeCapability, setActiveCapability] = useState(
    page?.capabilitySections?.[0]?.id || ""
  );
  const [activeErection, setActiveErection] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    setActiveService(null);
    setActiveCapability(page?.capabilitySections?.[0]?.id || "");
    setActiveErection(0);
    setOpenFaq(null);
  }, [type, page]);

  useEffect(() => {
    if (!page?.erectionItems?.length) return;

    const interval = setInterval(() => {
      setActiveErection((prev) => (prev + 1) % page.erectionItems.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [page]);

  useEffect(() => {
    if (!page?.capabilitySections?.length) return;

    const handler = () => {
      let current = page.capabilitySections[0].id;

      page.capabilitySections.forEach((section) => {
        const el = document.getElementById(section.id);
        if (!el) return;
        const top = el.offsetTop - 180;
        if (window.scrollY >= top) current = section.id;
      });

      setActiveCapability(current);
    };

    window.addEventListener("scroll", handler);
    handler();

    return () => window.removeEventListener("scroll", handler);
  }, [page]);

  const particleDots = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: `${Math.random() * 6 + 2}px`,
        delay: `${Math.random() * 5}s`,
        duration: `${Math.random() * 4 + 5}s`,
      })),
    []
  );

  if (!page) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-[20px]">
        Page Not Found
      </div>
    );
  }

  return (
    <>
      {/* HERO */}
      <section className="relative h-screen overflow-hidden bg-black">
        <img
          src={page.hero.image}
          alt={page.hero.title}
          className="absolute inset-0 h-full w-full scale-[1.03] object-cover brightness-[0.45] contrast-125"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/20" />

        {particleDots.map((dot) => (
          <span
            key={dot.id}
            className="absolute animate-pulse rounded-full bg-sky-200/50"
            style={{
              left: dot.left,
              top: dot.top,
              width: dot.size,
              height: dot.size,
              animationDelay: dot.delay,
              animationDuration: dot.duration,
            }}
          />
        ))}

        <div className="relative z-10 flex h-full items-end px-6 pb-[16%] md:px-12 lg:px-24">
          <div className="max-w-[700px]">
            <h1 className="text-[22px] font-semibold leading-tight text-white md:text-[38px] lg:text-[52px]">
              {page.hero.title}
            </h1>
            <p className="mt-4 max-w-[480px] text-[12px] leading-7 text-white/85 md:text-[16px]">
              {page.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      {!!page.services?.length && (
        <section className="bg-black px-4 py-14 md:px-8 lg:px-12">
          <div className="mx-auto max-w-[1150px]">
            <div className="mb-10 text-center">
              <h2 className="text-[24px] font-semibold uppercase tracking-[1px] text-white md:text-[42px]">
                {page.servicesHeading}
              </h2>
              {!!page.servicesSubheading && (
                <p className="mt-2 text-[10px] uppercase tracking-[4px] text-[#8a8a8a] md:text-[11px]">
                  {page.servicesSubheading}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {page.services.map((item, index) => {
                const isActive = activeService === index;

                return (
                  <div
                    key={item.title}
                    className="group relative h-[260px] cursor-pointer overflow-hidden bg-black md:h-[430px]"
                    onMouseEnter={() => setActiveService(index)}
                    onMouseLeave={() => setActiveService(null)}
                    onClick={() => setActiveService(isActive ? null : index)}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/20" />

                    <div className="absolute left-0 top-0 z-10 w-full p-5 md:p-7">
                      <h3 className="max-w-[90%] text-[16px] font-semibold leading-[1.35] text-white md:text-[22px]">
                        {item.title}
                      </h3>
                    </div>

                    <div
                      className={`absolute top-0 right-0 z-20 flex h-full w-[40%] flex-col justify-center bg-black/75 px-5 text-white transition duration-500 ${
                        isActive ? "translate-x-0" : "translate-x-full"
                      } md:group-hover:translate-x-0`}
                    >
                      <span className="mb-4 text-[11px] uppercase tracking-[3px] text-white/80">
                        {item.label}
                      </span>
                      <p className="text-[13px] leading-7 text-white">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CAPABILITIES */}
      {!!page.capabilitySections?.length && (
        <section className="bg-[#f1f1f1] px-4 py-14 md:px-8 lg:px-10">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-10 text-center text-[24px] font-normal uppercase text-[#222] md:text-[40px]">
              SERVICES BREAKDOWN
            </h2>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">
              <aside className="lg:sticky lg:top-[110px] lg:self-start">
                <h3 className="mb-7 text-[16px] font-normal text-[#111]">
                  {page.capabilityLabel}
                </h3>

                <div className="relative ml-2 border-l border-[#d6d6d6] pl-7 max-lg:hidden">
                  {page.capabilitySections.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`relative mb-6 block text-[14px] transition ${
                        activeCapability === item.id
                          ? "font-normal text-[#222]"
                          : "text-[#666]"
                      }`}
                    >
                      <span
                        className={`absolute -left-[38px] top-[6px] h-[10px] w-[10px] rounded-full border ${
                          activeCapability === item.id
                            ? "border-[#404040] bg-[#404040]"
                            : "border-[#666] bg-white"
                        }`}
                      />
                      {item.nav}
                    </a>
                  ))}
                </div>
              </aside>

              <div>
                {page.capabilitySections.map((item) => (
                  <section
                    id={item.id}
                    key={item.id}
                    className="pb-20 scroll-mt-28"
                  >
                    <h2 className="text-[22px] font-light text-[#222] md:text-[30px]">
                      {item.title}
                    </h2>

                    {!!item.desc && (
                      <p className="mt-4 text-[14px] leading-8 text-[#444]">
                        {item.desc}
                      </p>
                    )}

                    <h4 className="mt-6 text-[18px] font-normal text-[#222]">
                      Key Focus Areas
                    </h4>

                    <ul className="mt-4 list-disc space-y-3 pl-6 text-[14px] text-[#222]">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    <img
                      src={item.image}
                      alt={item.title}
                      className="mt-8 h-[260px] w-full object-cover shadow-[0_12px_28px_rgba(0,0,0,0.08)] md:h-[420px] lg:h-[520px]"
                    />
                  </section>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ERECTION SPLIT */}
      {!!page.erectionItems?.length && page.erectionStyle === "split" && (
        <section className="relative min-h-screen overflow-hidden text-white">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${page.erectionItems[activeErection].image}')`,
            }}
          />
          <div className="absolute inset-0 bg-black/45" />

          <div className="relative z-10 flex min-h-screen items-center justify-center p-5 md:p-10">
            <div className="flex h-[92vh] w-full max-w-[1400px] overflow-hidden bg-black/55 max-md:flex-col">
              <div className="flex w-[30%] flex-col justify-center border-r border-white/15 p-8 md:p-10 max-md:w-full max-md:border-r-0">
                <h3 className="mb-7 text-[15px] font-light md:text-[20px]">
                  {page.erectionTitle}
                </h3>

                <div className="space-y-4">
                  {page.erectionItems.map((item, index) => (
                    <button
                      key={item.title}
                      onClick={() => setActiveErection(index)}
                      className={`block text-left text-[15px] transition ${
                        activeErection === index
                          ? "scale-[1.04] font-semibold text-white opacity-100"
                          : "font-light text-white/70"
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative w-[70%] overflow-hidden max-md:h-[55vh] max-md:w-full">
                {page.erectionItems.map((item, index) => (
                  <img
                    key={item.title}
                    src={item.image}
                    alt={item.title}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                      activeErection === index
                        ? "translate-y-0 opacity-100"
                        : index < activeErection
                        ? "-translate-y-full opacity-0"
                        : "translate-y-full opacity-0"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ERECTION TABS */}
      {!!page.erectionItems?.length && page.erectionStyle === "tabs" && (
        <section className="bg-[#b7b4b4] px-4 py-16 md:px-8 lg:px-10">
          <div className="mx-auto max-w-[1100px]">
            <h2 className="mb-10 text-center text-[26px] font-light text-white md:text-[44px]">
              {page.erectionTitle}
            </h2>

            <div className="mx-auto flex max-w-[800px] overflow-hidden bg-white shadow-[0_8px_30px_rgba(0,0,0,0.2)] max-lg:flex-col">
              <div className="flex-1 bg-white p-8 md:p-10">
                <h3 className="text-[20px] font-semibold text-black md:text-[26px]">
                  {page.erectionItems[activeErection].title}
                </h3>

                <p className="mt-3 max-w-[420px] text-[14px] leading-7 text-[#444]">
                  {page.erectionItems[activeErection].desc}
                </p>

                <img
                  src={page.erectionItems[activeErection].image}
                  alt={page.erectionItems[activeErection].title}
                  className="mt-8 h-[220px] w-full object-cover md:h-[360px]"
                />
              </div>

              <div className="flex w-[220px] bg-[#f8f8f8] max-lg:w-full max-lg:flex-wrap">
                {page.erectionItems.map((item, index) => (
                  <button
                    key={item.title}
                    onMouseEnter={() => setActiveErection(index)}
                    onClick={() => setActiveErection(index)}
                    className={`flex flex-1 items-center justify-center border-l border-[#d2d2d2] px-3 py-5 text-center text-[14px] font-medium transition max-lg:min-w-[50%] max-lg:border-l-0 max-lg:border-t ${
                      activeErection === index
                        ? "bg-[#6c6c6c] text-white"
                        : "bg-white text-[#333]"
                    }`}
                  >
                    <span className="hidden lg:block [writing-mode:vertical-rl] rotate-180">
                      {item.title}
                    </span>
                    <span className="lg:hidden">{item.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SAFETY */}
      {!!page.safetyItems?.length && (
        <section className="bg-[#f8f9fa] px-4 py-12">
          <div className="mx-auto max-w-[1100px]">
            <h2 className="mb-10 text-center text-[18px] font-semibold text-[#1a1a1a] md:text-[24px]">
              {page.safetyTitle}
            </h2>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {page.safetyItems.map((item, index) => (
                <div
                  key={index}
                  className="border border-[#eee] bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <img src={item.icon} alt="" className="mx-auto mb-3 w-[50px]" />
                  <h3 className="mb-2 text-[16px] font-semibold text-[#222]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-6 text-[#555]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {!!page.faqs?.length && (
        <section className="w-full bg-black px-4 py-16 md:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-[820px] text-center text-white">
            <p className="mb-4 text-[11px] font-medium tracking-[3px] text-[#b0b0b0]">
              TRUSTED BY
            </p>

            <h2 className="mb-10 text-[22px] font-semibold leading-[1.25] md:text-[36px]">
              Frequently
              <br />
              Asked Questions
            </h2>

            <div className="space-y-3">
              {page.faqs.map((item, index) => {
                const isOpen = openFaq === index;

                return (
                  <div
                    key={index}
                    className="bg-white text-black transition-all duration-300"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left md:px-6"
                    >
                      <span className="pr-4 text-[13px] font-light leading-5 text-[#111] md:text-[14px]">
                        {item.q}
                      </span>

                      <span
                        className={`inline-block text-[16px] leading-none transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      >
                        ▼
                      </span>
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="px-5 pb-4 text-left text-[12px] font-light leading-6 text-[#191a1a] md:px-6 md:text-[13px]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden">
        <div
          className="absolute inset-0 scale-[1.05] bg-cover bg-center blur-[1px]"
          style={{ backgroundImage: `url('${page.cta.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2b2d36]/95 via-[#636365]/88 to-[#f0eef6]/75" />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-8 md:px-12 lg:px-16">
          <div className="max-w-[600px] text-white">
            <h2 className="text-[24px] font-normal md:text-[32px]">
              {page.cta.title}
            </h2>

            <p className="mt-4 max-w-[430px] text-[13px] leading-7 text-white/90 md:text-[16px]">
              {page.cta.desc}
            </p>

            <a
              href={page.cta.link}
              className="mt-8 inline-flex items-center gap-3 bg-white px-5 py-3 text-[13px] font-light text-black shadow-[0_10px_30px_rgba(0,0,0,0.15)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(0,0,0,0.25)]"
            >
              <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#252527] text-[10px] text-white">
                ▶
              </span>
              {page.cta.buttonText}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}