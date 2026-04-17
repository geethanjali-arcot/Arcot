import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { serviceData } from "../data/serviceData";
import {
  MapPin,
  PencilRuler,
  FileCheck,
  Package,
  Wrench,
  LineChart,
  Settings,
} from "lucide-react";

function StepIcon({ title }) {
  const map = {
    "Site Survey": MapPin,
    "System Design": PencilRuler,
    Approvals: FileCheck,
    Procurement: Package,
    Installation: Wrench,
    Testing: LineChart,

    "Wind Assessment": MapPin,
    "Site Evaluation": Settings,
    "Feasibility Study": FileCheck,
    "Turbine Selection": Package,
    "Approvals & Grid Tie-up": Wrench,
    "Civil Construction": PencilRuler,
    "Turbine Installation": LineChart,
    Commissioning: LineChart,

    "Fuel Assessment": MapPin,
    "Plant Planning": PencilRuler,
    "Technology Selection": Package,
    "Boiler & Turbine Setup": Wrench,
    "Performance Check": LineChart,

    "Hydrology Study": MapPin,
    "Dam / Canal Assessment": Settings,
    "Electro-Mechanical Design": PencilRuler,
    "Equipment Procurement": Package,
    "Hydro Installation": Wrench,
    "Grid Synchronization": LineChart,
  };

  const Icon = map[title] || Settings;
  return <Icon className="mx-auto mb-1.5 h-4 w-4 md:h-5 md:w-5" />;
}

export default function ServiceDetail() {
  const { type } = useParams();
  const data = serviceData[type] || serviceData.solar;

  const [activeService, setActiveService] = useState(0);
  const [activeApplicationPage, setActiveApplicationPage] = useState(0);
  const [activeStep, setActiveStep] = useState(
    data.processSteps?.[0] || ""
  );

  useEffect(() => {
    setActiveService(0);
    setActiveApplicationPage(0);
    setActiveStep(data.processSteps?.[0] || "");
  }, [type, data]);

  useEffect(() => {
    if (!data.servicesList?.length) return;

    const timer = setInterval(() => {
      setActiveService((prev) => (prev + 1) % data.servicesList.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [data.servicesList]);

  const applicationGroups = useMemo(() => {
    const result = [];
    const applications = data.applications || [];

    for (let i = 0; i < applications.length; i += 3) {
      result.push(applications.slice(i, i + 3));
    }

    return result.length ? result : [[]];
  }, [data.applications]);

  return (
    <>
    <section
  className="relative flex h-[220px] items-center justify-center overflow-hidden md:h-[280px] lg:h-[320px]"
  style={{
    backgroundImage: `url(${data.heroImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/40" />

  {/* Title */}
  <h1 className="relative z-10 text-[20px] font-light tracking-[3px] text-white md:text-[26px] lg:text-[30px]">
    {data.heroTitle}
  </h1>
</section>

      <section className="bg-[#f3f3f3] px-3 py-6 md:px-6 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <h2 className="mb-4 text-[16px] font-light text-[#0a9b67] md:text-[24px]">
            {data.servicesHeading}
          </h2>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[280px_1fr]">
            <div className="bg-gradient-to-b from-[#56ca7e] to-[#4aa98c] px-3 py-4">
              <div className="space-y-2.5">
                {data.servicesList?.map((item, index) => (
                  <button
                    key={item.title}
                    onMouseEnter={() => setActiveService(index)}
                    onClick={() => setActiveService(index)}
                    className={`w-full rounded-full px-3 py-2 text-left text-[11px] font-light text-white transition-all md:text-[13px] ${
                      activeService === index
                        ? "bg-[#005937] shadow-sm"
                        : "bg-transparent hover:bg-[#005937]"
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative min-h-[220px] overflow-hidden bg-white shadow-[0_12px_28px_rgba(0,0,0,0.10)] md:min-h-[360px]">
              {data.servicesList?.map((item, index) => (
                <img
                  key={item.title}
                  src={item.image}
                  alt={item.title}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
                    activeService === index
                      ? "visible opacity-100"
                      : "invisible opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f3f3f3] pt-4">
        <div className="bg-[#198f2f] py-6 text-center">
          <h2 className="text-[15px] font-light tracking-[0.8px] text-white md:text-[22px]">
            {data.solutionTitle}
          </h2>
        </div>

        <div className="mx-auto -mt-4 grid max-w-[1180px] grid-cols-1 gap-4 px-3 pb-8 md:grid-cols-2 lg:grid-cols-3">
          {data.solutionCards?.map((item) => (
            <div
              key={item.title}
              className="bg-white p-3.5 shadow-[0_12px_24px_rgba(0,0,0,0.10)]"
            >
              <h3 className="mb-2 text-[14px] font-light text-[#222] md:text-[16px]">
                {item.title}
              </h3>

              <ul className="mb-3 list-disc space-y-1 pl-4 text-[10px] text-gray-500 md:text-[11px]">
                {item.points?.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <img
                src={item.image}
                alt={item.title}
                className="h-[180px] w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f3f3f3] px-3 py-8 md:px-6">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-6 text-center">
            <p className="mb-1.5 text-[8px] font-medium tracking-[2px] text-[#0b684e]">
              {data.applicationsLabel}
            </p>
            <h2 className="text-[16px] font-light text-[#0b684e] md:text-[26px]">
              {data.applicationsTitle}
            </h2>
            <div className="mx-auto mt-2 h-[2px] w-[42px] rounded-full bg-[#096235]" />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {applicationGroups[activeApplicationPage]?.map((item) => (
              <div key={item.title} className="overflow-hidden bg-white">
                <div className="relative h-[210px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-black/10 p-3">
                    <h5 className="text-[13px] font-light text-white md:text-[15px]">
                      {item.title}
                    </h5>
                  </div>
                </div>

                <div className="p-3">
                  <h4 className="text-[13px] font-light text-[#222] md:text-[14px]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[10px] leading-5 text-gray-500 md:text-[11px] md:leading-5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {applicationGroups.length > 1 && (
            <div className="mt-4 flex justify-center gap-2.5">
              {applicationGroups.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveApplicationPage(index)}
                  className={`h-2 w-2 rounded-full ${
                    activeApplicationPage === index
                      ? "bg-[#0b684e]"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#f3f3f3] px-3 py-8 md:px-6">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-6 text-center">
            <h2 className="text-[16px] font-light text-[#222] md:text-[26px]">
              {data.processTitle?.split("–")[0]}
              <span className="text-[#159038]">
                {" "}
                – {data.processTitle?.split("–")[1]}
              </span>
            </h2>
            <p className="mt-1.5 text-[10px] text-gray-600 md:text-[11px]">
              {data.processSubtitle}
            </p>
          </div>

          <div
            className={`grid grid-cols-2 gap-2 ${
              data.processSteps?.length > 6
                ? "lg:grid-cols-4 xl:grid-cols-8"
                : "lg:grid-cols-3 xl:grid-cols-6"
            }`}
          >
            {data.processSteps?.map((step) => {
              const active = activeStep === step;

              return (
                <button
                  key={step}
                  onClick={() => setActiveStep(step)}
                  className={`border px-2 py-2.5 text-center transition ${
                    active
                      ? "border-[#0e8c33] bg-[#0f6b28] text-white"
                      : "border-[#15a142] bg-white text-[#0e8c33]"
                  }`}
                >
                  <StepIcon title={step} />
                  <span className="text-[9px] font-light md:text-[10px]">
                    {step}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 border border-[#15a142] bg-white p-3.5 md:p-4">
            <h3 className="mb-2 text-[14px] font-light text-[#222] md:text-[16px]">
              {activeStep}
            </h3>
            <p className="text-[10px] leading-5 text-gray-600 md:text-[11px] md:leading-6">
              {data.processContent?.[activeStep]}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#666] px-3 py-8 text-white md:px-6 md:py-12">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-6 text-center">
            <h2 className="text-[16px] font-light tracking-[0.8px] md:text-[26px]">
              {data.whyTitle}
            </h2>
            <p className="mt-1.5 text-[10px] text-white/80 md:text-[11px]">
              {data.whySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.whyItems?.map((item) => (
              <div key={item} className="text-center">
                <div className="mb-1.5 text-[20px]">✦</div>
                <p className="text-[12px] font-light md:text-[13px]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}