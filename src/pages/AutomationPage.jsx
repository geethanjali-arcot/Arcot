import { Link, useParams } from "react-router-dom";

export default function AutomationPage() {
  const { type } = useParams();

  const automationTitles = {
    home: "Home Automation",
    commercial: "Commercial Automation",
    industrial: "Industrial Automation",
    hospital: "Hospital Automation",
    hotel: "Hotel Automation",
  };

  const title = automationTitles[type] || "Automation";

  return (
    <div className="min-h-screen bg-[#1b1f26] text-white">
      {/* HERO */}
      <section
        className="relative flex h-[340px] items-center justify-center overflow-hidden border-b border-white/20"
        style={{
          backgroundImage: "url('/img/automation/automation-banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-light tracking-[2px] md:text-6xl">
            Coming Soon....
          </h1>

          <p className="mt-6 text-sm tracking-[2px] text-white/90 md:text-base">
            {title}
          </p>

          <Link
            to="/"
            className="mt-6 inline-block text-sm text-blue-300 underline underline-offset-4"
          >
            Return to Home
          </Link>
        </div>
      </section>

    </div>
  );
}

     