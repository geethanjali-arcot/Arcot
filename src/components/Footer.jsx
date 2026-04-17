import {
  MapPin,
  Mail,
  MessageCircle,
} from "lucide-react";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaTelegramPlane,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1c222b] text-white">

      {/* TOP */}
      <div className="py-4"> {/* reduced */}
        <div className="mx-auto max-w-[1150px] px-6">
          <div className="grid grid-cols-1 gap-y-6 gap-x-8 md:grid-cols-2 lg:grid-cols-4">

            {/* Column 1 */}
            <div>
              <h5 className="mb-2 text-[15px] font-medium">Navigation</h5>
              <ul className="space-y-1 text-[12.5px] text-white/80">
                <li className="leading-5"><a href="/">Home</a></li>
                <li className="leading-5"><a href="/about">About Us</a></li>
                <li className="leading-5"><a href="/solution">Solutions</a></li>
                <li className="leading-5"><a href="/applications">Applications</a></li>
                <li className="leading-5"><a href="/gallery">Gallery</a></li>
                <li className="leading-5"><a href="/contact">Contact</a></li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h5 className="mb-2 text-[15px] font-medium">Services</h5>
              <ul className="space-y-1 text-[12.5px] text-white/80">
                <li className="leading-5"><a href="#">Energy</a></li>
                <li className="leading-5"><a href="#">Power</a></li>
                <li className="leading-5"><a href="#">Lighting</a></li>
                <li className="leading-5"><a href="#">Automation</a></li>
                <li className="leading-5"><a href="#">Smart City</a></li>
                <li className="leading-5"><a href="#">R & D</a></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h5 className="mb-2 text-[15px] font-medium">Products</h5>
              <ul className="space-y-1 text-[12.5px] text-white/80">
                <li className="leading-5"><a href="#">Energy Generation</a></li>
                <li className="leading-5"><a href="#">Power</a></li>
                <li className="leading-5"><a href="#">Lighting</a></li>
                <li className="leading-5"><a href="#">Automation</a></li>
              </ul>

              <h5 className="mb-2 mt-3 text-[15px] font-medium">Applications</h5>
              <ul className="space-y-1 text-[12.5px] text-white/80">
                <li className="leading-5"><a href="#">Solar</a></li>
                <li className="leading-5"><a href="#">Wind</a></li>
                <li className="leading-5"><a href="#">Biomass</a></li>
                <li className="leading-5"><a href="#">Hydel</a></li>
                <li className="leading-5"><a href="#">HT & LT Panels</a></li>
                <li className="leading-5"><a href="#">Control Panels</a></li>
              </ul>
            </div>

            {/* Column 4 */}
            <div>
              <h5 className="mb-2 text-[15px] font-medium">Lighting</h5>
              <ul className="space-y-1 text-[12.5px] text-white/80">
                <li className="leading-5"><a href="#">Residential - Kitchen</a></li>
                <li className="leading-5"><a href="#">Residential - Living Room</a></li>
                <li className="leading-5"><a href="#">Commercial - Office</a></li>
                <li className="leading-5"><a href="#">Commercial - Retail</a></li>
                <li className="leading-5"><a href="#">Industrial - Factory</a></li>
                <li className="leading-5"><a href="#">Outdoor - Garden & Landscape</a></li>
              </ul>

              <h5 className="mb-2 mt-3 text-[15px] font-medium">R & D</h5>
              <ul className="space-y-1 text-[12.5px] text-white/80">
                <li className="leading-5"><a href="#">Smart Pole</a></li>
                <li className="leading-5"><a href="#">Smart Bollard</a></li>
                <li className="leading-5"><a href="#">Smart Conference Table</a></li>
                <li className="leading-5"><a href="#">Smart Window Leaf AC</a></li>
                <li className="leading-5"><a href="#">Smart Bar Counter</a></li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* MIDDLE */}
      <div className="border-t border-white/20 py-3">
        <div className="mx-auto flex max-w-[1100px] flex-col gap-4 px-6 md:flex-row md:items-center md:justify-between">

          <div className="space-y-1 text-[12.5px] text-white/80">
            <p className="flex items-start gap-2">
              <MapPin size={13} className="mt-1" />
              Plot No 44, Kavuri Hills, Madhapur, Hyderabad
            </p>

            <p className="flex items-center gap-2">
              <Mail size={13} />
              info@arcotindia.com
            </p>

            <p className="flex items-center gap-2">
              <MessageCircle size={13} />
              +91 98481 89899
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[13px] text-white/80">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaLinkedinIn />
            <FaYoutube />
            <FaWhatsapp />
            <FaTelegramPlane />
          </div>

        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-white/20 py-2 text-center text-[12.5px] text-white/80">
        © 2025 Arcot India. All Rights Reserved.
      </div>

    </footer>
  );
}