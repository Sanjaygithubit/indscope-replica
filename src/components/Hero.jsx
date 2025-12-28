import heroImg from "../assets/images/hero.png";
import LogoCarousel from "./LogoCarousel";

const logos = [
  "MEGA STANDARD",
  "QC POWER",
  "HYPER BEST",
  "ULTRA CLEAR",
  "ULTRA PRESTIGIOUS",
  "MEGA STANDARD",
];

const Hero = () => {
  return (
    <section
      id="home"
      className="reveal w-full bg-gradient-to-br from-[#070b16] via-[#0b1022] to-[#070b16] text-white pt-32"
    >
      {/* ================= TOP HERO ================= */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="reveal delay-1">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            We Design. <br />
            Google Finds. <br />
            Clients Click.
          </h1>

          <p className="mt-6 text-gray-300 max-w-xl">
            We get your business on{" "}
            <span className="text-orange-400 font-semibold">
              Google’s first page—guaranteed
            </span>
            . If not, we{" "}
            <span className="text-blue-400 font-semibold">
              Refund your money
            </span>
            . Zero risk. All results. That’s the INDSCOPE promise.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-orange-500 px-7 py-3 rounded-full font-semibold hover:opacity-90 transition">
              View Portfolio
            </button>

            <button className="border border-white/40 px-7 py-3 rounded-full flex items-center gap-2 hover:bg-white hover:text-black transition">
              ▶ Watch Reels
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE (SOFT ZOOM – INDSCOPE STYLE) */}
        <div className="reveal-zoom flex justify-center md:justify-end">
          <img
            src={heroImg}
            alt="Hero Illustration"
            className="w-full max-w-md"
          />
        </div>
      </div>

      {/* ================= SLIDING LOGOS ================= */}
      <div className="reveal delay-2">
        <LogoCarousel />
      </div>

    </section>
  );
};

export default Hero;
