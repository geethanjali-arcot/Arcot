import Navbar from "../components/Navbar";

import { Link } from "react-router-dom";

export default function ServicesEnergy() {
  return (
    <>
      <Navbar />

      <section
        className="flex min-h-[350px] items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="w-full bg-black/50 py-16 text-center text-white">
          <h1 className="text-[40px] font-light tracking-wide md:text-[56px]">
            Coming Soon....
          </h1>

          <Link
            to="/"
            className="mt-4 inline-block text-[14px] text-sky-400 underline"
          >
            Return to Home
          </Link>
        </div>
      </section>
    </>
  );
}