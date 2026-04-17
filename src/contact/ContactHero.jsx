export default function ContactHero() {
  return (
    <div
      className="relative w-full h-[320px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('https://arcotindia.com/img/contactimg.webp')", // 👈 put your first image here
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* CONTENT */}
      <div className="relative text-center text-white">
        <h1 className="text-5xl font-bold mb-4">Contact Us</h1>

        {/* Breadcrumb */}
        <div className="flex items-center justify-center gap-2 text-sm text-gray-300">
          <span className="hover:text-white cursor-pointer">Home</span>
          <span>/</span>
          <span className="text-white">Contact</span>
        </div>
      </div>
    </div>
  );
}