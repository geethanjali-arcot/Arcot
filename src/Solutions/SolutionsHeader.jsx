import React from "react";

export default function SolutionsHeader() {
  return (
    <div
      className="w-full bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://arcotindia.com/img/solutionbanners.webp')",
      }}
    >
      {/* dark overlay (optional but matches professional look) */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative max-w-[900px] mx-auto text-center py-20">
        <h4 className="text-white text-4xl md:text-5xl font-semibold mb-4 animate-fadeInDown">
          Solutions
        </h4>

        <ol className="flex justify-center items-center space-x-2 text-white/80 text-sm">
          <li>
            <a href="/" className="hover:text-white transition">
              Home
            </a>
          </li>

          {/* optional separator */}
          <li>/</li>

          <li className="text-white font-medium">Solutions</li>
        </ol>
      </div>
    </div>
  );
}