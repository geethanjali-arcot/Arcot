



import { useState } from "react";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lightingMenu, setLightingMenu] = useState(null);
  const [rdOpen, setRdOpen] = useState(false);

  const lightingSubmenus = {
    residential: [
      { name: "Kitchen", path: "/lighting/residential/kitchen" },
      { name: "Living Room", path: "/lighting/residential/living-room" },
      { name: "Bedroom", path: "/lighting/residential/bedroom" },
      { name: "Bathroom", path: "/lighting/residential/bathroom" },
      { name: "Entrance Lighting", path: "/lighting/residential/entrance-lighting" },
    ],
    commercial: [
      { name: "Office", path: "/lighting/commercial/office" },
      { name: "Retail & Showroom Lighting", path: "/lighting/commercial/retail-showroom" },
      { name: "Healthcare Lighting", path: "/lighting/commercial/healthcare" },
      { name: "Educational Lighting", path: "/lighting/commercial/education" },
      { name: "Entertainment & Theatres", path: "/lighting/commercial/entertainment" },
      { name: "Airport & Transport Hubs", path: "/lighting/commercial/airport-transport" },
      { name: "Hotel Lighting", path: "/lighting/commercial/hotel" },
    ],
    industrial: [
      { name: "Factory Lighting", path: "/lighting/industrial/factory" },
      { name: "Warehouse Lighting", path: "/lighting/industrial/warehouse" },
      { name: "Workshop Lighting", path: "/lighting/industrial/workshop" },
      { name: "Cold Storage Lighting", path: "/lighting/industrial/cold-storage" },
      { name: "Parking & Utility Lighting", path: "/lighting/industrial/parking-utility" },
    ],
    outdoor: [
      { name: "Garden & Landscape Lighting", path: "/lighting/outdoor/garden-landscape" },
      { name: "Facade & Architectural Lighting", path: "/lighting/outdoor/facade-architectural" },
      { name: "Outdoor Home Lighting", path: "/lighting/outdoor/home" },
      { name: "Parking Lot Lighting", path: "/lighting/outdoor/parking-lot" },
      { name: "Campus & Institutional Lighting", path: "/lighting/outdoor/campus-institutional" },
      { name: "Resort & Hospitality", path: "/lighting/outdoor/resort-hospitality" },
      { name: "Street and Security Lighting", path: "/lighting/outdoor/street-security" },
      { name: "Sports Ground Lighting", path: "/lighting/outdoor/sports-ground" },
    ],
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#5b6471]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[58px] max-w-[1700px] items-center justify-between px-4 lg:px-8">
        {/* LOGO */}
        <Link to="/">
          <img
            src="https://arcotindia.com/img/logos.webp"
            alt="logo"
            className="h-8 lg:h-9"
          />
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-5 text-[9.5px] uppercase tracking-[2px] text-white">
            <li>
              <Link to="/" className="hover:text-white/80">
                Home
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-white/80">
                About
              </Link>
            </li>

            {/* SERVICES */}
            <li className="group">
              <button className="flex items-center gap-1 hover:text-white/80">
                SERVICES <ChevronDown size={12} />
              </button>

              <div className="invisible absolute left-0 top-full w-full bg-black px-9 py-4 opacity-0 transition group-hover:visible group-hover:opacity-100">
                <div className="mx-auto max-w-[1350px]">
                  <div className="mb-3 h-[2px] w-10 bg-white/80" />

                  <div className="grid grid-cols-5 gap-10">
                    {/* ENERGY */}
                    <div>
                      <h6 className="mb-4 text-[10px] uppercase tracking-[3px]">
                        <Link
                          to="/services/solar"
                          className="text-white no-underline hover:text-white/80"
                        >
                          Energy
                        </Link>
                      </h6>

                      <ul className="space-y-3 text-[9px] tracking-[2px] text-white/90">
                        <li>
                          <Link to="/services/solar" className="hover:text-white">
                            Solar
                          </Link>
                        </li>
                        <li>
                          <Link to="/services/wind" className="hover:text-white">
                            Wind
                          </Link>
                        </li>
                        <li>
                          <Link to="/services/biomass" className="hover:text-white">
                            Biomass
                          </Link>
                        </li>
                        <li>
                          <Link to="/services/hydel" className="hover:text-white">
                            Hydel Power
                          </Link>
                        </li>
                      </ul>
                    </div>

                    {/* POWER */}
                    <div>
                      <h6 className="mb-4 text-[10px] uppercase tracking-[3px]">
                        <Link
                          to="/services/power"
                          className="text-white no-underline hover:text-white/80"
                        >
                          Power
                        </Link>
                      </h6>

                      <ul className="space-y-3 text-[9px] tracking-[2px] text-white/90">
                        <li>
                          <Link to="/power/transmission" className="hover:text-white">
                            Transmission
                          </Link>
                        </li>
                        <li>
                          <Link to="/power/distribution" className="hover:text-white">
                            Distribution
                          </Link>
                        </li>
                        <li>
                          <Link to="/power/control-panels" className="hover:text-white">
                            Control Panels
                          </Link>
                        </li>
                        <li>
                          <Link to="/power/panel-boards" className="hover:text-white">
                            Panel Boards
                          </Link>
                        </li>
                      </ul>
                    </div>

                    {/* LIGHTING */}
                    <div
                      className="relative"
                      onMouseLeave={() => setLightingMenu(null)}
                    >
                      <h6 className="mb-4 text-[10px] uppercase tracking-[3px]">
                        <Link
                          to="/lighting"
                          className="text-white no-underline hover:text-white/80"
                        >
                          Lighting
                        </Link>
                      </h6>

                      <ul className="space-y-3 text-[9px] tracking-[2px] text-white/90">
                        <li
                          onMouseEnter={() => setLightingMenu("residential")}
                          className="flex cursor-pointer items-center justify-between hover:text-white"
                        >
                          Residential <ChevronRight size={10} />
                        </li>

                        <li
                          onMouseEnter={() => setLightingMenu("commercial")}
                          className="flex cursor-pointer items-center justify-between hover:text-white"
                        >
                          Commercial <ChevronRight size={10} />
                        </li>

                        <li
                          onMouseEnter={() => setLightingMenu("industrial")}
                          className="flex cursor-pointer items-center justify-between hover:text-white"
                        >
                          Industrial <ChevronRight size={10} />
                        </li>

                        <li
                          onMouseEnter={() => setLightingMenu("outdoor")}
                          className="flex cursor-pointer items-center justify-between hover:text-white"
                        >
                          Outdoor Lighting <ChevronRight size={10} />
                        </li>
                      </ul>

                      {lightingMenu && (
                        <div className="absolute left-full top-0 ml-4 w-[240px] bg-[#0a0a0a] p-4">
                          <ul className="space-y-3 text-[9px] tracking-[2px] text-white/90">
                            {lightingSubmenus[lightingMenu].map((item) => (
                              <li key={item.path}>
                                <Link to={item.path} className="hover:text-white">
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* AUTOMATION */}
                    <div>
                      <h6 className="mb-4 text-[10px] uppercase tracking-[3px]">
                        <Link
                          to="/automation"
                          className="text-white no-underline hover:text-white/80"
                        >
                          Automation
                        </Link>
                      </h6>

                      <ul className="space-y-3 text-[9px] tracking-[2px] text-white/90">
                        <li>
                          <Link to="/automation/home" className="hover:text-white">
                            Home
                          </Link>
                        </li>
                        <li>
                          <Link to="/automation/commercial" className="hover:text-white">
                            Commercial
                          </Link>
                        </li>
                        <li>
                          <Link to="/automation/industrial" className="hover:text-white">
                            Industrial
                          </Link>
                        </li>
                        <li>
                          <Link to="/automation/hospital" className="hover:text-white">
                            Hospital
                          </Link>
                        </li>
                        <li>
                          <Link to="/automation/hotel" className="hover:text-white">
                            Hotel
                          </Link>
                        </li>
                      </ul>
                    </div>

                    {/* R&D */}
                    <div>
                      <h6 className="mb-4 text-[10px] uppercase tracking-[3px]">
                        <Link
                          to="/rd"
                          className="text-white no-underline hover:text-white/80"
                        >
                          R & D
                        </Link>
                      </h6>

                      <ul className="space-y-3 text-[9px] tracking-[2px] text-white/90">
                        <li>
                          <Link to="/rd/smart-pole" className="hover:text-white">
                            Smart Pole
                          </Link>
                        </li>
                        <li>
                          <Link to="/rd/smart-bollard" className="hover:text-white">
                            Smart Bollard
                          </Link>
                        </li>
                        <li>
                          <Link to="/rd/smart-conference" className="hover:text-white">
                            Smart Conference Table
                          </Link>
                        </li>
                        <li>
                          <Link to="/rd/smart-window" className="hover:text-white">
                            Smart Window Leaf AC
                          </Link>
                        </li>
                        <li>
                          <Link to="/rd/smart-bar" className="hover:text-white">
                            Smart Bar Counter
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </li>

           <li className="relative group">
  <button className="flex items-center gap-1 hover:text-white/80">
    PRODUCTS <ChevronDown size={12} />
  </button>

  <div className="invisible absolute left-0 top-full mt-2 w-[230px] bg-black py-4 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
    <ul className="space-y-4 px-6 text-[10px] uppercase tracking-[3px] text-white/90">
      <li>
        <Link to="/products/energy-generation" className="hover:text-white">
          Energy Generation
        </Link>
      </li>
      <li>
        <Link to="/products/power" className="hover:text-white">
          Power
        </Link>
      </li>
      <li>
        <Link to="/products/lighting" className="hover:text-white">
          Lighting
        </Link>
      </li>
      <li>
        <Link to="/products/automation" className="hover:text-white">
          Automation
        </Link>
      </li>
    </ul>
  </div>
</li>

<li className="relative group">
  <button className="flex items-center gap-1 hover:text-white/80">
    R & D <ChevronDown size={12} />
  </button>

  <div className="invisible absolute left-0 top-full mt-0 w-[240px] bg-black py-4 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
    <ul className="space-y-4 px-6 text-[10px] uppercase tracking-[3px] text-white/90">
      <li>
        <Link to="/rd/smart-pole" className="hover:text-white">
          Smart Pole
        </Link>
      </li>
      <li>
        <Link to="/rd/smart-bollard" className="hover:text-white">
          Smart Bollard
        </Link>
      </li>
      <li>
        <Link to="/rd/smart-conference" className="hover:text-white">
          Smart Conference Table
        </Link>
      </li>
      <li>
        <Link to="/rd/smart-window" className="hover:text-white">
          Smart Window Leaf AC
        </Link>
      </li>
      <li>
        <Link to="/rd/smart-bar" className="hover:text-white">
          Smart Bar Counter
        </Link>
      </li>
    </ul>
  </div>
</li>

            <li>
              <Link to="/solutions" className="hover:text-white/80">
                Solutions
              </Link>
            </li>

           {/* APPLICATIONS */}
<li className="group">
  <button className="flex items-center gap-1 hover:text-white/80">
    APPLICATIONS <ChevronDown size={12} />
  </button>

  <div className="invisible absolute left-0 top-full w-full bg-black px-9 py-4 opacity-0 transition group-hover:visible group-hover:opacity-100">
    <div className="mx-auto max-w-[1350px]">

      <div className="mb-3 h-[2px] w-10 bg-white/80" />

      <div className="grid grid-cols-5 gap-10">

        {/* ENERGY */}
        <div>
          <h6 className="mb-4 text-[10px] uppercase tracking-[3px] text-white">
            Energy
          </h6>
          <ul className="space-y-3 text-[9px] tracking-[2px] text-white/90">
            <li><Link to="/applications/solar">Solar</Link></li>
            <li><Link to="/applications/wind">Wind</Link></li>
            <li><Link to="/applications/biomass">Biomass</Link></li>
            <li><Link to="/applications/hydel">Hydel</Link></li>
          </ul>
        </div>

        {/* POWER */}
        <div>
          <h6 className="mb-4 text-[10px] uppercase tracking-[3px] text-white">
            Power
          </h6>
          <ul className="space-y-3 text-[9px] tracking-[2px] text-white/90">
            <li><Link to="/applications/transmission">Transmission</Link></li>
            <li><Link to="/applications/distribution">Distribution</Link></li>
            <li><Link to="/applications/control-panels">Control Panels</Link></li>
            <li><Link to="/applications/panel-boards">Panel Boards</Link></li>
          </ul>
        </div>

        {/* LIGHTING */}
        <div>
          <h6 className="mb-4 text-[10px] uppercase tracking-[3px] text-white">
            Lighting
          </h6>
          <ul className="space-y-3 text-[9px] tracking-[2px] text-white/90">
            <li><Link to="/applications/residential">Residential</Link></li>
            <li><Link to="/applications/commercial">Commercial</Link></li>
            <li><Link to="/applications/industrial">Industrial</Link></li>
            <li><Link to="/applications/outdoor">Outdoor Lighting</Link></li>
          </ul>
        </div>

        {/* AUTOMATION */}
        <div>
          <h6 className="mb-4 text-[10px] uppercase tracking-[3px] text-white">
            Automation
          </h6>
          <ul className="space-y-3 text-[9px] tracking-[2px] text-white/90">
            <li><Link to="/applications/home">Residential</Link></li>
            <li><Link to="/applications/commercial">Commercial</Link></li>
            <li><Link to="/applications/industrial">Industrial</Link></li>
            <li><Link to="/applications/hospital">Hospital</Link></li>
            <li><Link to="/applications/hotel">Hotel</Link></li>
          </ul>
        </div>

        {/* R&D */}
        <div>
          <h6 className="mb-4 text-[10px] uppercase tracking-[3px] text-white">
            R & D
          </h6>
          <ul className="space-y-3 text-[9px] tracking-[2px] text-white/90">
            <li><Link to="/applications/smart-pole">Smart Pole</Link></li>
            <li><Link to="/applications/smart-bollard">Smart Bollard</Link></li>
            <li><Link to="/applications/smart-conference">Smart Conference</Link></li>
            <li><Link to="/applications/smart-bar">Smart Bar Counter</Link></li>
            <li><Link to="/applications/smart-window">Smart Window AC</Link></li>
          </ul>
        </div>

      </div>
    </div>
  </div>
</li>
            <li>
              <Link to="/contact" className="hover:text-white/80">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        {/* MOBILE BUTTON */}
        <button
          className="text-white lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}