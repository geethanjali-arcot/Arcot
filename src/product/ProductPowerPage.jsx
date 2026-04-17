import { useMemo, useState } from "react";

export default function ProductPowerPage() {
  const products = [
    { id: 1, name: "VCB Panel", category: "VCB Panels", voltage: "11KV", phase: "Three Phase", application: "Industrial", image: "/img/power/vcb-panel.png" },
    { id: 2, name: "APFC Panel", category: "APFC Panels", voltage: "415V", phase: "Three Phase", application: "Commercial", image: "/img/power/apfc-panel.png" },
    { id: 3, name: "Control Panel", category: "Control Panels", voltage: "415V", phase: "Three Phase", application: "Industrial", image: "/img/power/control-panel.png" },
    { id: 4, name: "RTCC Panel", category: "RTCC Panels", voltage: "11KV", phase: "Three Phase", application: "Utility", image: "/img/power/rtcc-panel.png" },
    { id: 5, name: "Annunciation Panel", category: "Annunciation Panels", voltage: "415V", phase: "Single Phase", application: "Industrial", image: "/img/power/annunciation-panel.png" },
    { id: 6, name: "11KV Soft Starter", category: "11KV Soft Starter", voltage: "11KV", phase: "Three Phase", application: "Industrial", image: "/img/power/soft-starter.png" },
    { id: 7, name: "Bus Ducts", category: "Bus Ducts", voltage: "415V", phase: "Three Phase", application: "Commercial", image: "/img/power/bus-ducts.png" },
    { id: 8, name: "PCC Panel", category: "PCC Panels", voltage: "415V", phase: "Three Phase", application: "Industrial", image: "/img/power/pcc-panel.png" },
    { id: 9, name: "MCC Panel", category: "MCC Panels", voltage: "415V", phase: "Three Phase", application: "Industrial", image: "/img/power/mcc-panel.png" },
    { id: 10, name: "LDB", category: "LDB", voltage: "230V", phase: "Single Phase", application: "Commercial", image: "/img/power/ldb.png" },
    { id: 11, name: "110 Battery Panel", category: "110 Battery Panel", voltage: "110V", phase: "Single Phase", application: "Utility", image: "/img/power/battery-panel.png" },
    { id: 12, name: "PLC SCADA BMS", category: "PLC SCADA BMS", voltage: "415V", phase: "Three Phase", application: "Automation", image: "/img/power/plc-scada-bms.png" },
  ];

  const categories = [
    "VCB Panels",
    "APFC Panels",
    "Control Panels",
    "RTCC Panels",
    "Annunciation Panels",
    "11KV Soft Starter",
    "Bus Ducts",
    "PCC Panels",
    "MCC Panels",
    "LDB",
    "110 Battery Panel",
    "PLC SCADA BMS",
  ];

  const [search, setSearch] = useState("");
  const [voltage, setVoltage] = useState("All");
  const [phase, setPhase] = useState("All");
  const [application, setApplication] = useState("All");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchVoltage = voltage === "All" || item.voltage === voltage;
      const matchPhase = phase === "All" || item.phase === phase;
      const matchApplication = application === "All" || item.application === application;
      const matchCategory = activeCategory === "All" || item.category === activeCategory;

      return matchSearch && matchVoltage && matchPhase && matchApplication && matchCategory;
    });
  }, [products, search, voltage, phase, application, activeCategory]);

  const resetFilters = () => {
    setSearch("");
    setVoltage("All");
    setPhase("All");
    setApplication("All");
    setActiveCategory("All");
  };

  return (
    <main className="bg-[#f3f3f3] pt-[58px]">
      <section className="border-b border-gray-300 bg-[#efefef]">
        <div className="mx-auto max-w-[1900px] px-5 py-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_0.4fr_0.4fr_0.4fr_0.25fr]">
            <div>
              <label className="mb-1 block text-[13px] font-medium text-black">Search</label>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-[42px] w-full border border-gray-400 bg-white px-4 text-[14px] outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-medium text-black">Voltage</label>
              <select
                value={voltage}
                onChange={(e) => setVoltage(e.target.value)}
                className="h-[42px] w-full border border-gray-400 bg-white px-3 text-[14px]"
              >
                <option>All</option>
                <option>230V</option>
                <option>110V</option>
                <option>415V</option>
                <option>11KV</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-medium text-black">Phase</label>
              <select
                value={phase}
                onChange={(e) => setPhase(e.target.value)}
                className="h-[42px] w-full border border-gray-400 bg-white px-3 text-[14px]"
              >
                <option>All</option>
                <option>Single Phase</option>
                <option>Three Phase</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-medium text-black">Application</label>
              <select
                value={application}
                onChange={(e) => setApplication(e.target.value)}
                className="h-[42px] w-full border border-gray-400 bg-white px-3 text-[14px]"
              >
                <option>All</option>
                <option>Industrial</option>
                <option>Commercial</option>
                <option>Utility</option>
                <option>Automation</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={resetFilters}
                className="h-[42px] w-full border border-gray-500 bg-white text-[14px] text-black hover:bg-black hover:text-white"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1900px]">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr]">
          <aside className="border-r border-gray-300 bg-[#f5f5f5] p-5">
            <div className="space-y-2">
              <button
                onClick={() => setActiveCategory("All")}
                className="flex w-full items-center justify-between py-3 text-left text-[15px]"
              >
                All <span>→</span>
              </button>

              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveCategory(item)}
                  className={`flex w-full items-center justify-between py-3 text-left text-[15px] ${
                    activeCategory === item ? "font-semibold" : ""
                  }`}
                >
                  {item} <span>→</span>
                </button>
              ))}
            </div>
          </aside>

          <div className="p-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((item) => (
                <div key={item.id} className="rounded-[10px] bg-[#d9d4d4] p-6 shadow-sm">
                  <div className="flex h-[290px] items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="pt-4 text-center">
                    <h3 className="text-[16px] font-semibold text-black">{item.name}</h3>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="flex min-h-[300px] items-center justify-center">
                <p className="text-[16px] text-black/70">No products found.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}