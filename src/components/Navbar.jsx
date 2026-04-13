


// import { useState } from "react";
// import { Menu, X, ChevronDown } from "lucide-react";

// export default function Navbar() {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [productsOpen, setProductsOpen] = useState(false);
//   const [rdOpen, setRdOpen] = useState(false);
//   const [applicationsOpen, setApplicationsOpen] = useState(false);

//   return (
//     <header className="w-full bg-gray-600 text-gray-700 shadow-sm font-arcot sticky top-0 z-50">

//       {/* TOP BAR */}
//       <div className="w-full flex justify-between items-center px-6 lg:px-10 py-4">

//         {/* LOGO */}
//         <img
//           src="https://arcotindia.com/img/logos.webp"
//           alt="logo"
//           className="h-12"
//         />

//         {/* MOBILE BUTTON */}
//         <button
//           className="lg:hidden text-gray-800"
//           onClick={() => setMobileOpen(!mobileOpen)}
//         >
//           {mobileOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>

//         {/* DESKTOP MENU */}
//         <nav className="hidden lg:block">
//           <ul className="flex gap-8 uppercase tracking-wide text-[14px] font-medium">

//             <li className="text-white hover:text-blue-600 cursor-pointer">Home</li>
//             <li className="text-white hover:text-blue-600 cursor-pointer">About</li>
//             <li className="text-white hover:text-blue-600 cursor-pointer">Services</li>

//             {/* PRODUCTS */}
//             <li className="relative group">
//               <button className="flex items-center gap-1 text-white hover:text-blue-600">
//                 PRODUCTS <ChevronDown size={16} />
//               </button>

//               <ul className="absolute hidden group-hover:block bg-white text-gray-800 mt-4 p-3 w-52 text-sm rounded-md shadow-lg border">
//                 <li className="py-2 px-2 hover:bg-gray-100 rounded">Energy Generation</li>
//                 <li className="py-2 px-2 hover:bg-gray-100 rounded">Power</li>
//                 <li className="py-2 px-2 hover:bg-gray-100 rounded">Lighting</li>
//                 <li className="py-2 px-2 hover:bg-gray-100 rounded">Automation</li>
//               </ul>
//             </li>

//             {/* R&D */}
//             <li className="relative group">
//               <button className="flex items-center gap-1 text-white hover:text-blue-600">
//                 R&D <ChevronDown size={16} />
//               </button>

//               <ul className="absolute hidden group-hover:block bg-white text-gray-800 mt-4 p-3 w-56 text-sm rounded-md shadow-lg border">
//                 <li className="py-2 px-2 hover:bg-gray-100 rounded">Smart Pole</li>
//                 <li className="py-2 px-2 hover:bg-gray-100 rounded">Smart Bollard</li>
//                 <li className="py-2 px-2 hover:bg-gray-100 rounded">Smart Conference Table</li>
//               </ul>
//             </li>

//             <li className="hover:text-blue-600 cursor-pointer text-white">Solutions</li>

//             {/* APPLICATIONS */}
//             <li className="relative group">
//               <button className="flex items-center gap-1 text-white hover:text-blue-600">
//                 APPLICATIONS <ChevronDown size={16} />
//               </button>

//               <div className="absolute left-0 hidden group-hover:block bg-white text-gray-800 mt-4 w-[1000px] p-6 shadow-xl rounded-md border">
//                 <div className="grid grid-cols-4 gap-6">
//                   <div>
//                     <h6 className="font-semibold mb-2">Energy</h6>
//                     <ul className="space-y-2 text-sm">
//                       <li>Solar</li>
//                       <li>Wind</li>
//                       <li>Biomass</li>
//                       <li>Hydel</li>
//                     </ul>
//                   </div>

//                   <div>
//                     <h6 className="font-semibold mb-2">Power</h6>
//                     <ul className="space-y-2 text-sm">
//                       <li>Transmission</li>
//                       <li>Distribution</li>
//                       <li>Control Panels</li>
//                       <li>Panel Boards</li>
//                     </ul>
//                   </div>

//                   <div>
//                     <h6 className="font-semibold mb-2">Lighting</h6>
//                     <ul className="space-y-1 text-sm">
//                       <li>Residential</li>
//                       <li>Commercial</li>
//                       <li>Industrial</li>
//                       <li>Outdoor</li>
//                     </ul>
//                   </div>

//                   <div>
//                     <h6 className="font-semibold mb-2">Automation</h6>
//                     <ul className="space-y-2 text-sm">
//                       <li>Residential</li>
//                       <li>Commercial</li>
//                       <li>Industrial</li>
//                     </ul>
//                   </div>
//                 </div>
//               </div>
//             </li>

//             <li className="hover:text-blue-600 cursor-pointer text-white">Contact</li>

//           </ul>
//         </nav>
//       </div>

//       {/* MOBILE MENU */}
//       {mobileOpen && (
//         <div className="lg:hidden px-6 pb-6 bg-white border-t">

//           <ul className="flex flex-col gap-4 uppercase text-gray-800">

//             <li>Home</li>
//             <li>About</li>
//             <li>Services</li>

//             <li>
//               <button onClick={() => setProductsOpen(!productsOpen)} className="flex justify-between w-full">
//                 Products <ChevronDown size={16} />
//               </button>

//               {productsOpen && (
//                 <ul className="pl-4 mt-2 space-y-2 text-gray-500 normal-case">
//                   <li>Energy Generation</li>
//                   <li>Power</li>
//                   <li>Lighting</li>
//                 </ul>
//               )}
//             </li>

//             <li>Solutions</li>
//             <li>Applications</li>
//             <li>Contact</li>

//           </ul>
//         </div>
//       )}
//     </header>
//   );
// }





import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [rdOpen, setRdOpen] = useState(false);
  const [applicationsOpen, setApplicationsOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full bg-gray-600 text-gray-700 shadow-sm font-arcot">
      {/* TOP BAR */}
      <div className="flex w-full items-center justify-between px-6 py-4 lg:px-10">
        {/* LOGO */}
        <Link to="/" className="shrink-0">
          <img
            src="https://arcotindia.com/img/logos.webp"
            alt="logo"
            className="h-12"
          />
        </Link>

        {/* MOBILE BUTTON */}
        <button
          className="text-white lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* DESKTOP MENU */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8 uppercase tracking-wide text-[14px] font-medium">
            <li>
              <Link to="/" className="cursor-pointer text-white no-underline hover:text-blue-300">
                Home
              </Link>
            </li>

            <li>
              <Link to="/about" className="cursor-pointer text-white no-underline hover:text-blue-300">
                About
              </Link>
            </li>

            <li>
              <Link to="/services" className="cursor-pointer text-white no-underline hover:text-blue-300">
                Services
              </Link>
            </li>

            {/* PRODUCTS */}
            <li className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 text-white hover:text-blue-300"
              >
                Products <ChevronDown size={16} />
              </button>

              <ul className="absolute mt-4 hidden w-52 rounded-md border bg-white p-3 text-sm text-gray-800 shadow-lg group-hover:block">
                <li className="rounded px-2 py-2 hover:bg-gray-100">
                  <Link to="/products/energy-generation" className="block text-gray-800 no-underline">
                    Energy Generation
                  </Link>
                </li>
                <li className="rounded px-2 py-2 hover:bg-gray-100">
                  <Link to="/products/power" className="block text-gray-800 no-underline">
                    Power
                  </Link>
                </li>
                <li className="rounded px-2 py-2 hover:bg-gray-100">
                  <Link to="/products/lighting" className="block text-gray-800 no-underline">
                    Lighting
                  </Link>
                </li>
                <li className="rounded px-2 py-2 hover:bg-gray-100">
                  <Link to="/products/automation" className="block text-gray-800 no-underline">
                    Automation
                  </Link>
                </li>
              </ul>
            </li>

            {/* R&D */}
            <li className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 text-white hover:text-blue-300"
              >
                R&amp;D <ChevronDown size={16} />
              </button>

              <ul className="absolute mt-4 hidden w-56 rounded-md border bg-white p-3 text-sm text-gray-800 shadow-lg group-hover:block">
                <li className="rounded px-2 py-2 hover:bg-gray-100">
                  <Link to="/rd/smart-pole" className="block text-gray-800 no-underline">
                    Smart Pole
                  </Link>
                </li>
                <li className="rounded px-2 py-2 hover:bg-gray-100">
                  <Link to="/rd/smart-bollard" className="block text-gray-800 no-underline">
                    Smart Bollard
                  </Link>
                </li>
                <li className="rounded px-2 py-2 hover:bg-gray-100">
                  <Link to="/rd/smart-conference-table" className="block text-gray-800 no-underline">
                    Smart Conference Table
                  </Link>
                </li>
              </ul>
            </li>

            <li>
              <Link to="/solutions" className="cursor-pointer text-white no-underline hover:text-blue-300">
                Solutions
              </Link>
            </li>

            {/* APPLICATIONS */}
            <li className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 text-white hover:text-blue-300"
              >
                Applications <ChevronDown size={16} />
              </button>

              <div className="absolute left-0 mt-4 hidden w-[1000px] rounded-md border bg-white p-6 text-gray-800 shadow-xl group-hover:block">
                <div className="grid grid-cols-4 gap-6">
                  <div>
                    <h6 className="mb-2 font-semibold">Energy</h6>
                    <ul className="space-y-2 text-sm">
                      <li><Link to="/applications/solar" className="no-underline text-gray-800 hover:text-blue-600">Solar</Link></li>
                      <li><Link to="/applications/wind" className="no-underline text-gray-800 hover:text-blue-600">Wind</Link></li>
                      <li><Link to="/applications/biomass" className="no-underline text-gray-800 hover:text-blue-600">Biomass</Link></li>
                      <li><Link to="/applications/hydel" className="no-underline text-gray-800 hover:text-blue-600">Hydel</Link></li>
                    </ul>
                  </div>

                  <div>
                    <h6 className="mb-2 font-semibold">Power</h6>
                    <ul className="space-y-2 text-sm">
                      <li><Link to="/applications/transmission" className="no-underline text-gray-800 hover:text-blue-600">Transmission</Link></li>
                      <li><Link to="/applications/distribution" className="no-underline text-gray-800 hover:text-blue-600">Distribution</Link></li>
                      <li><Link to="/applications/control-panels" className="no-underline text-gray-800 hover:text-blue-600">Control Panels</Link></li>
                      <li><Link to="/applications/panel-boards" className="no-underline text-gray-800 hover:text-blue-600">Panel Boards</Link></li>
                    </ul>
                  </div>

                  <div>
                    <h6 className="mb-2 font-semibold">Lighting</h6>
                    <ul className="space-y-1 text-sm">
                      <li><Link to="/applications/residential-lighting" className="no-underline text-gray-800 hover:text-blue-600">Residential</Link></li>
                      <li><Link to="/applications/commercial-lighting" className="no-underline text-gray-800 hover:text-blue-600">Commercial</Link></li>
                      <li><Link to="/applications/industrial-lighting" className="no-underline text-gray-800 hover:text-blue-600">Industrial</Link></li>
                      <li><Link to="/applications/outdoor-lighting" className="no-underline text-gray-800 hover:text-blue-600">Outdoor</Link></li>
                    </ul>
                  </div>

                  <div>
                    <h6 className="mb-2 font-semibold">Automation</h6>
                    <ul className="space-y-2 text-sm">
                      <li><Link to="/applications/residential-automation" className="no-underline text-gray-800 hover:text-blue-600">Residential</Link></li>
                      <li><Link to="/applications/commercial-automation" className="no-underline text-gray-800 hover:text-blue-600">Commercial</Link></li>
                      <li><Link to="/applications/industrial-automation" className="no-underline text-gray-800 hover:text-blue-600">Industrial</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>

            <li>
              <Link to="/contact" className="cursor-pointer text-white no-underline hover:text-blue-300">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="border-t bg-white px-6 pb-6 lg:hidden">
          <ul className="flex flex-col gap-4 uppercase text-gray-800">
            <li>
              <Link
                to="/"
                className="block no-underline"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="block no-underline"
                onClick={() => setMobileOpen(false)}
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/services"
                className="block no-underline"
                onClick={() => setMobileOpen(false)}
              >
                Services
              </Link>
            </li>

            <li>
              <button
                onClick={() => setProductsOpen(!productsOpen)}
                className="flex w-full justify-between"
              >
                Products <ChevronDown size={16} />
              </button>

              {productsOpen && (
                <ul className="mt-2 space-y-2 pl-4 normal-case text-gray-500">
                  <li>
                    <Link to="/products/energy-generation" onClick={() => setMobileOpen(false)}>
                      Energy Generation
                    </Link>
                  </li>
                  <li>
                    <Link to="/products/power" onClick={() => setMobileOpen(false)}>
                      Power
                    </Link>
                  </li>
                  <li>
                    <Link to="/products/lighting" onClick={() => setMobileOpen(false)}>
                      Lighting
                    </Link>
                  </li>
                  <li>
                    <Link to="/products/automation" onClick={() => setMobileOpen(false)}>
                      Automation
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <Link
                to="/solutions"
                className="block no-underline"
                onClick={() => setMobileOpen(false)}
              >
                Solutions
              </Link>
            </li>

            <li>
              <button
                onClick={() => setApplicationsOpen(!applicationsOpen)}
                className="flex w-full justify-between"
              >
                Applications <ChevronDown size={16} />
              </button>

              {applicationsOpen && (
                <ul className="mt-2 space-y-2 pl-4 normal-case text-gray-500">
                  <li><Link to="/applications/solar" onClick={() => setMobileOpen(false)}>Solar</Link></li>
                  <li><Link to="/applications/wind" onClick={() => setMobileOpen(false)}>Wind</Link></li>
                  <li><Link to="/applications/biomass" onClick={() => setMobileOpen(false)}>Biomass</Link></li>
                  <li><Link to="/applications/hydel" onClick={() => setMobileOpen(false)}>Hydel</Link></li>
                </ul>
              )}
            </li>

            <li>
              <Link
                to="/contact"
                className="block no-underline"
                onClick={() => setMobileOpen(false)}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}