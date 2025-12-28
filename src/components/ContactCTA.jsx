export default function ContactCTA() {
  return (
    <section className="reveal relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">

      {/* Background Image */}
      <img
        src="/images/contact-bg.webp"
        alt="Contact Background"
        className="reveal-zoom absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#070b16]/80 backdrop-blur-[2px]" />

      {/* Content */}
      <div className="relative z-10 max-w-[1100px] px-6 text-center text-white">

        {/* Tag */}
        <div className="reveal delay-1 mb-6 flex justify-center">
          <span className="inline-flex items-center gap-2 border border-white/30 rounded-full px-5 py-1 text-xs tracking-[0.2em] uppercase text-white/90">
            <span className="w-2 h-2 bg-[#f59e0b] rounded-full"></span>
            Contact
          </span>
        </div>

        {/* Heading */}
        <h2 className="reveal delay-2 text-[36px] sm:text-[44px] md:text-[56px] font-extrabold leading-tight mb-6">
          Start your digital journey <br className="hidden sm:block" />
          with confidence
        </h2>

        {/* Sub text */}
        <p className="reveal delay-3 max-w-[760px] mx-auto text-white/70 text-[15px] sm:text-[16px] leading-relaxed mb-10">
          Empowering brands with innovative designs and tailored strategies
          to thrive and grow in the ever-evolving digital landscape.
        </p>

        {/* Button */}
        <button className="reveal delay-4 px-10 py-4 rounded-full bg-[#1f6fff] hover:bg-[#1a5be0] transition-all text-white font-semibold text-[15px] shadow-lg">
          Get Started
        </button>

      </div>
    </section>
  );
}
