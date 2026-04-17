// // import { Routes, Route } from "react-router-dom";
// // import Navbar from "./components/Navbar";
// // import Footer from "./components/Footer";

// // import Home from "./Home/Home";
// // import About from "./pages/About";
// // import Contact from "./contact/Contact";
// // import Solutions from "./Solutions/Solutions";
// // import ServicesEnergy from "./pages/ServicesEnergy";
// // import ServiceDetail from "./pages/ServiceDetail";
// // import PowerDetail from "./pages/PowerDetail";
// // import LightingPage from "./pages/LightingPage";


// // export default function App() {
// //   return (
// //     <div className="min-h-screen bg-gray-100">
// //       <Navbar />

// //       <Routes>
// //         <Route path="/" element={<Home />} />
// //         <Route path="/about" element={<About />} />
// //         <Route path="/contact" element={<Contact />} />
// //         <Route path="/solutions" element={<Solutions />} />
// //         <Route path="/services/energy" element={<ServicesEnergy />} />
// //         <Route path="/services/:type" element={<ServiceDetail />} />
// //         <Route path="/power/:type" element={<PowerDetail />} />
// //          <Route path="/lighting" element={<LightingPage />} />
// //       </Routes>

// //       <Footer />
// //     </div>
// //   );
// // }




// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// import Home from "./Home/Home";
// import About from "./pages/About";
// import Contact from "./contact/Contact";
// import Solutions from "./Solutions/Solutions";
// import ServicesEnergy from "./pages/ServicesEnergy";
// import ServiceDetail from "./pages/ServiceDetail";
// import PowerDetail from "./pages/PowerDetail";
// import LightingPage from "./pages/LightingPage";
// import AutomationPage from "./pages/AutomationPage";

// export default function App() {
//   return (
//     <div className="min-h-screen bg-gray-100">
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/solutions" element={<Solutions />} />
//         <Route path="/services/energy" element={<ServicesEnergy />} />
//         <Route path="/services/:type" element={<ServiceDetail />} />
//         <Route path="/power/:type" element={<PowerDetail />} />
//         <Route path="/lighting" element={<LightingPage />} />

//         {/* AUTOMATION */}
//         <Route path="/automation" element={<AutomationPage />} />
//         <Route path="/automation/:type" element={<AutomationPage />} />
//       </Routes>

//       <Footer />
//     </div>
//   );
// }




import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Home/Home";
import About from "./pages/About";
import Contact from "./contact/Contact";
import Solutions from "./Solutions/Solutions";
import ServicesEnergy from "./pages/ServicesEnergy";
import ServiceDetail from "./pages/ServiceDetail";
import PowerDetail from "./pages/PowerDetail";
import LightingPage from "./pages/LightingPage";
import AutomationPage from "./pages/AutomationPage";
import Product from "./product/Product";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/services/energy" element={<ServicesEnergy />} />
        <Route path="/services/:type" element={<ServiceDetail />} />
        <Route path="/power/:type" element={<PowerDetail />} />
        <Route path="/lighting" element={<LightingPage />} />
        <Route path="/automation" element={<AutomationPage />} />
        <Route path="/automation/:type" element={<AutomationPage />} />

        {Product}
      </Routes>

      <Footer />
    </div>
  );
}