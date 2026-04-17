import { useMemo, useState } from "react";

export default function ProductLightingPage() {
  const products = [
    { id: 1, name: "Cobs", category: "Cobs", type: "COB", mount: "Recessed", ip: "IP20", watt: "12W", cct: "3000K", control: "On/Off", color: "Black", image: "/img/lighting/cobs.png" },
    { id: 2, name: "Track", category: "Track", type: "Track", mount: "Surface", ip: "IP20", watt: "20W", cct: "4000K", control: "On/Off", color: "Black", image: "/img/lighting/track.png" },
    { id: 3, name: "Magnetic Track", category: "Magnetic Track", type: "Track", mount: "Surface", ip: "IP20", watt: "18W", cct: "3000K", control: "Dimmable", color: "Black", image: "/img/lighting/magnetic-track.png" },
    { id: 4, name: "Slim Track", category: "Slim Track", type: "Track", mount: "Surface", ip: "IP20", watt: "10W", cct: "4000K", control: "On/Off", color: "Black", image: "/img/lighting/slim-track.png" },
    { id: 5, name: "Laser Blades", category: "Laser Blades", type: "Architectural", mount: "Recessed", ip: "IP20", watt: "15W", cct: "3000K", control: "Dimmable", color: "White", image: "/img/lighting/laser-blades.png" },
    { id: 6, name: "Linear Profiles", category: "Linear Profiles", type: "Linear", mount: "Surface", ip: "IP20", watt: "24W", cct: "4000K", control: "On/Off", color: "Silver", image: "/img/lighting/linear-profiles.png" },
    { id: 7, name: "Panel Lights", category: "Panel Lights", type: "Panel", mount: "Recessed", ip: "IP20", watt: "36W", cct: "6500K", control: "On/Off", color: "White", image: "/img/lighting/panel-lights.png" },
    { id: 8, name: "LED Strip Lights", category: "LED Strip Lights", type: "Strip", mount: "Flexible", ip: "IP65", watt: "10W", cct: "3000K", control: "Dimmable", color: "Warm White", image: "/img/lighting/led-strip.png" },
    { id: 9, name: "Neon Flex", category: "Neon Flex", type: "Strip", mount: "Flexible", ip: "IP65", watt: "12W", cct: "4000K", control: "On/Off", color: "White", image: "/img/lighting/neon-flex.png" },
    { id: 10, name: "Hi Bay", category: "Hi Bay", type: "Industrial", mount: "Pendant", ip: "IP65", watt: "100W", cct: "6500K", control: "On/Off", color: "Black", image: "/img/lighting/hi-bay.png" },
    { id: 11, name: "Flood Lights", category: "Flood Lights", type: "Outdoor", mount: "Bracket", ip: "IP66", watt: "50W", cct: "6500K", control: "On/Off", color: "Grey", image: "/img/lighting/flood-lights.png" },
    { id: 12, name: "Street Lights", category: "Street Lights", type: "Outdoor", mount: "Pole", ip: "IP66", watt: "90W", cct: "6500K", control: "On/Off", color: "Grey", image: "/img/lighting/street-lights.png" },
    { id: 13, name: "Wallwashers", category: "Wallwashers", type: "Architectural", mount: "Surface", ip: "IP65", watt: "24W", cct: "3000K", control: "Dimmable", color: "Silver", image: "/img/lighting/wallwashers.png" },
    { id: 14, name: "Spikes", category: "Spikes", type: "Outdoor", mount: "Ground", ip: "IP65", watt: "9W", cct: "3000K", control: "On/Off", color: "Black", image: "/img/lighting/spikes.png" },
    { id: 15, name: "Bollards", category: "Bollards", type: "Outdoor", mount: "Floor", ip: "IP65", watt: "12W", cct: "3000K", control: "On/Off", color: "Black", image: "/img/lighting/bollards.png" },
    { id: 16, name: "InGround Lights", category: "InGround Lights", type: "Outdoor", mount: "Ground", ip: "IP67", watt: "9W", cct: "3000K", control: "On/Off", color: "Steel", image: "/img/lighting/inground.png" },
    { id: 17, name: "Two Way Lights", category: "Two Way Lights", type: "Decorative", mount: "Wall", ip: "IP65", watt: "8W", cct: "3000K", control: "On/Off", color: "Black", image: "/img/lighting/two-way.png" },
    { id: 18, name: "Chandelier Lights", category: "Chandelier Lights", type: "Decorative", mount: "Pendant", ip: "IP20", watt: "40W", cct: "3000K", control: "On/Off", color: "Gold", image: "/img/lighting/chandelier.png" },
    { id: 19, name: "Wall Lights", category: "Wall Lights", type: "Decorative", mount: "Wall", ip: "IP20", watt: "10W", cct: "3000K", control: "On/Off", color: "Black", image: "/img/lighting/wall-lights.png" },
    { id: 20, name: "Projector Lights", category: "Projector Lights", type: "Outdoor", mount: "Bracket", ip: "IP65", watt: "24W", cct: "4000K", control: "On/Off", color: "Black", image: "/img/lighting/projector.png" },
    { id: 21, name: "Pendant Lights", category: "Pendant Lights", type: "Decorative", mount: "Pendant", ip: "IP20", watt: "18W", cct: "3000K", control: "On/Off", color: "Black", image: "/img/lighting/pendant.png" },
    { id: 22, name: "Designer Lights", category: "Designer Lights", type: "Decorative", mount: "Pendant", ip: "IP20", watt: "20W", cct: "3000K", control: "On/Off", color: "Grey", image: "/img/lighting/designer.png" },
    { id: 23, name: "Gate Lights", category: "Gate Lights", type: "Outdoor", mount: "Wall", ip: "IP65", watt: "10W", cct: "3000K", control: "On/Off", color: "Black", image: "/img/lighting/gate.png" },
  ];

  const categories = [
    "Cobs",
    "Track",
    "Magnetic Track",
    "Slim Track",
    "Laser Blades",
    "Linear Profiles",
    "Panel Lights",
    "LED Strip Lights",
    "Neon Flex",
    "Hi Bay",
    "Flood Lights",
    "Street Lights",
    "Wallwashers",
    "Spikes",
    "Bollards",
    "InGround Lights",
    "Two Way Lights",
    "Chandelier Lights",
    "Wall Lights",
    "Projector Lights",
    "Pendant Lights",
    "Designer Lights",
    "Gate Lights",
  ];

  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [mount, setMount] = useState("All");
  const [ip, setIp] = useState("All");
  const [watt, setWatt] = useState("All");
  const [cct, setCct] = useState("All");
  const [control, setControl] = useState("All");
  const [color, setColor] = useState("All");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchType = type === "All" || item.type === type;
      const matchMount = mount === "All" || item.mount === mount;
      const matchIp = ip === "All" || item.ip === ip;
      const matchWatt = watt === "All" || item.watt === watt;
      const matchCct = cct === "All" || item.cct === cct;
      const matchControl = control === "All" || item.control === control;
      const matchColor = color === "All" || item.color === color;
      const matchCategory = activeCategory === "All" || item.category === activeCategory;

      return (
        matchSearch &&
        matchType &&
        matchMount &&
        matchIp &&
        matchWatt &&
        matchCct &&
        matchControl &&
        matchColor &&
        matchCategory
      );
    });
  }, [products, search, type, mount, ip, watt, cct, control, color, activeCategory]);

  const resetFilters = () => {
    setSearch("");
    setType("All");
    setMount("All");
    setIp("All");
    setWatt("All");
    setCct("All");
    setControl("All");
    setColor("All");
    setActiveCategory("All");
  };

  return (
    <main className="bg-[#f3f3f3] pt-[58px]">
      <section className="border-b border-gray-300 bg-[#efefef]">
        <div className="mx-auto max-w-[1900px] px-5 py-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_0.26fr_0.26fr_0.26fr_0.26fr_0.26fr_0.26fr_0.26fr_0.24fr]">
            <div>
              <label className="mb-1 block text-[13px] font-medium text-black">Search</label>
              <input
                type="text"
                placeholder="Search lighting products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-[42px] w-full border border-gray-400 bg-white px-4 text-[14px] outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-medium text-black">Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)} className="h-[42px] w-full border border-gray-400 bg-white px-3 text-[14px]">
                <option>All</option>
                <option>COB</option>
                <option>Track</option>
                <option>Architectural</option>
                <option>Linear</option>
                <option>Panel</option>
                <option>Strip</option>
                <option>Industrial</option>
                <option>Outdoor</option>
                <option>Decorative</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-medium text-black">Mount</label>
              <select value={mount} onChange={(e) => setMount(e.target.value)} className="h-[42px] w-full border border-gray-400 bg-white px-3 text-[14px]">
                <option>All</option>
                <option>Recessed</option>
                <option>Surface</option>
                <option>Pendant</option>
                <option>Wall</option>
                <option>Ground</option>
                <option>Pole</option>
                <option>Bracket</option>
                <option>Flexible</option>
                <option>Floor</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-medium text-black">IP Rating</label>
              <select value={ip} onChange={(e) => setIp(e.target.value)} className="h-[42px] w-full border border-gray-400 bg-white px-3 text-[14px]">
                <option>All</option>
                <option>IP20</option>
                <option>IP65</option>
                <option>IP66</option>
                <option>IP67</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-medium text-black">Watt</label>
              <select value={watt} onChange={(e) => setWatt(e.target.value)} className="h-[42px] w-full border border-gray-400 bg-white px-3 text-[14px]">
                <option>All</option>
                <option>8W</option>
                <option>9W</option>
                <option>10W</option>
                <option>12W</option>
                <option>15W</option>
                <option>18W</option>
                <option>20W</option>
                <option>24W</option>
                <option>36W</option>
                <option>40W</option>
                <option>50W</option>
                <option>90W</option>
                <option>100W</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-medium text-black">CCT</label>
              <select value={cct} onChange={(e) => setCct(e.target.value)} className="h-[42px] w-full border border-gray-400 bg-white px-3 text-[14px]">
                <option>All</option>
                <option>3000K</option>
                <option>4000K</option>
                <option>6500K</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-medium text-black">Control</label>
              <select value={control} onChange={(e) => setControl(e.target.value)} className="h-[42px] w-full border border-gray-400 bg-white px-3 text-[14px]">
                <option>All</option>
                <option>On/Off</option>
                <option>Dimmable</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-medium text-black">Color</label>
              <select value={color} onChange={(e) => setColor(e.target.value)} className="h-[42px] w-full border border-gray-400 bg-white px-3 text-[14px]">
                <option>All</option>
                <option>Black</option>
                <option>White</option>
                <option>Grey</option>
                <option>Silver</option>
                <option>Gold</option>
                <option>Warm White</option>
                <option>Steel</option>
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
          <aside className="border-r border-gray-300 bg-[#f5f5f5] p-4">
            <div className="space-y-1">
              <button
                onClick={() => setActiveCategory("All")}
                className="flex w-full items-center justify-between rounded px-2 py-3 text-left text-[15px] hover:bg-gray-100"
              >
                All <span>↓</span>
              </button>

              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveCategory(item)}
                  className={`flex w-full items-center justify-between rounded px-2 py-3 text-left text-[15px] hover:bg-gray-100 ${
                    activeCategory === item ? "bg-gray-200 font-semibold" : ""
                  }`}
                >
                  {item} <span>→</span>
                </button>
              ))}
            </div>
          </aside>

          <div className="p-4">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {filteredProducts.map((item) => (
                <div key={item.id} className="rounded-[6px] bg-[#dedede] p-6 shadow-sm">
                  <div className="flex h-[260px] items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="pt-5 text-center">
                    <h3 className="text-[15px] font-semibold text-black">{item.name}</h3>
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