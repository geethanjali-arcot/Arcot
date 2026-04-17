const socials = [
  { icon: "fab fa-facebook-f", link: "https://www.facebook.com/profile.php?id=61575125369342" },
  { icon: "fab fa-x-twitter", link: "https://x.com/Arcotluminaries" }, // FIXED
  { icon: "fab fa-instagram", link: "https://www.instagram.com/arcotindia/" },
  { icon: "fab fa-linkedin-in", link: "https://www.linkedin.com/in/arcot-luminaries-b4245935b/" },
  { icon: "fab fa-youtube", link: "https://www.youtube.com/@Arcotluminaries" },
  { icon: "fab fa-pinterest-p", link: "https://in.pinterest.com/arcotsocialmedia/" },
  { icon: "fab fa-whatsapp", link: "https://wa.me/919848189899" },
  { icon: "fab fa-tiktok", link: "https://www.tiktok.com" }, // still works in latest FA
  { icon: "fab fa-telegram", link: "#" }, // FIXED
  { icon: "fab fa-reddit-alien", link: "https://www.reddit.com/user/Arcotluminaries/" },
];

export default function ContactInfoForm() {
  return (
    <div className="bg-[#0b0b0b] py-16 text-white">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 px-6">

        {/* ================= LEFT SIDE ================= */}
        <div>

          <h4 className="text-gray-300 text-lg">Contact Us</h4>

          <h1 className="text-4xl font-bold leading-snug mt-3">
            Illuminate Your Message <br />
            Get in Contact
          </h1>

          <p className="text-gray-300 mt-4 leading-relaxed">
            We are here to assist you. Let's build the future together with smart
            technology and reliable service.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex flex-wrap gap-2 mt-5 mb-8">
            {socials.map((item, index) => (
              <a
                key={index}
                href={item.link}
                target="_blank"
                className="w-11 h-11 flex items-center justify-center rounded-full border border-gray-600 text-white hover:bg-white hover:text-black transition duration-300"
              >
                <i className={item.icon}></i>
              </a>
            ))}
          </div>

          {/* CONTACT INFO BOXES */}
          <div className="space-y-4">

            {/* Address */}
            <div className="bg-[#1a1a1a] p-5 rounded flex gap-4 items-start">
              <span className="text-xl">📍</span>
              <div>
                <h4 className="font-semibold">Address</h4>
                <p className="text-gray-300">
                  Jubilee Hills, Hyderabad, Telangana 500033
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="bg-[#1a1a1a] p-5 rounded flex gap-4 items-start">
              <span className="text-xl">📧</span>
              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-gray-300">info@arcotindia.com</p>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-[#1a1a1a] p-5 rounded flex gap-4 items-start">
              <span className="text-xl">📞</span>
              <div>
                <h4 className="font-semibold">Phone</h4>
                <p className="text-gray-300">+91 9848189899</p>
              </div>
            </div>

          </div>
        </div>

        {/* ================= RIGHT SIDE FORM ================= */}
        <div className=" text-black p-8 rounded-lg shadow-lg">

          <div className="grid grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Your Name"
              className="border p-3 rounded outline-none focus:border-black"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border p-3 rounded outline-none focus:border-black"
            />

            <input
              type="text"
              placeholder="Phone"
              className="border p-3 rounded outline-none focus:border-black"
            />

            <input
              type="text"
              placeholder="Project"
              className="border p-3 rounded outline-none focus:border-black"
            />

          </div>

          <textarea
            rows="5"
            placeholder="Message"
            className="w-full border p-3 rounded mt-4 outline-none focus:border-black"
          />

          <button className="w-full bg-white text-black py-3 mt-5 rounded hover:bg-green-800 text-white transition">
            Send Message
          </button>

        </div>

      </div>
    </div>
  );
}