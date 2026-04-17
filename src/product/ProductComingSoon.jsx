import { Link } from "react-router-dom";

export default function ProductComingSoon({ title }) {
  return (
    <main className="pt-[58px]">
      <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1600&q=80"
          alt="Coming Soon"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 px-4 text-center text-white">
          <h1 className="mb-4 text-[42px] font-light md:text-[72px]">
            Coming Soon....
          </h1>

          <p className="mb-6 text-[16px] tracking-[2px] text-white/85">
            {title}
          </p>

          <Link
            to="/"
            className="inline-block border border-white px-6 py-3 text-[13px] uppercase tracking-[3px] text-white transition hover:bg-white hover:text-black"
          >
            Return to Home
          </Link>
        </div>
      </section>
    </main>
  );
}