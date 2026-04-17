export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-[#efefef]">
      <div className="h-[6px] w-full bg-black" />

      <div className="absolute left-0 top-0 h-full w-[42%] bg-gradient-to-r from-[#d9d9d9] via-[#e5e5e5] to-transparent" />

      <div className="relative mx-auto max-w-[1500px] px-7 py-16 md:px-12 lg:px-20 lg:py-20">
        <div className="grid min-h-[430px] grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="z-10 flex flex-col justify-center lg:pl-6">
            <h2 className="text-[48px] font-medium tracking-[6px] text-[#3d3d3d] md:text-[64px]">
              ABOUT
            </h2>

            <div className="mt-12">
              <button className="border border-[#aaaaaa] px-10 py-4 text-[14px] font-normal uppercase tracking-[4px] text-[#3d3d3d] transition duration-300 hover:bg-black hover:text-white">
                DISCOVER MORE
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-center">
            <img
              src="https://arcotindia.com/img/lighting/lightingsectwo/arco.png"
              alt="Arcot Logo"
              className="w-[200px] drop-shadow-[0_10px_18px_rgba(0,0,0,0.18)] sm:w-[180px] md:w-[220px] lg:w-[260px]"
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-16 lg:mt-6">
          <div>
            <h3 className="mb-4 text-[24px] font-semibold text-[#222]">
              Who We Are
            </h3>
            <p className="max-w-[700px] text-[17px] leading-[1.8] text-[#2f2f2f] md:text-[18px]">
              Arcot India pioneers architectural and façade lighting, merging
              design and technology to shape luminous experiences across
              India’s most inspiring spaces.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-[24px] font-semibold text-[#222]">
              Our Vision
            </h3>
            <p className="max-w-[700px] text-[17px] leading-[1.8] text-[#2f2f2f] md:text-[18px]">
              To create lighting solutions that define the future of
              architecture — sustainable, intelligent, and beautifully
              engineered for design professionals and modern living.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}