const About = () => {
  return (
    <section
      id="about"
      className="reveal w-full bg-[#070b16] text-white"
    >
      <div className="max-w-[1440px] mx-auto px-[24px] sm:px-[40px] lg:px-[60px] pt-[120px] pb-[160px]">

        {/* ABOUT BADGE */}
        <div className="reveal delay-1 mb-[48px]">
          <span className="inline-flex items-center gap-[10px] border border-white/25 rounded-full px-[18px] py-[6px] text-[13px] tracking-[0.14em] text-[#cfd3dc]">
            <span className="w-[8px] h-[8px] bg-[#f59e0b] rounded-full"></span>
            ABOUT US
          </span>
        </div>

        {/* BIG HEADING */}
        <h2
          className="
            reveal delay-2
            font-extrabold tracking-[-0.02em] leading-[1.16]
            text-[38px] sm:text-[44px] md:text-[50px] lg:text-[58px] xl:text-[62px]
            max-w-[1180px]
          "
        >
          We design, develop, and drive results — turning websites into lead
          machines and campaigns into ROI you can measure and trust.
        </h2>

        {/* ===== DESKTOP GRID / MOBILE STACK ===== */}
        <div
          className="
            mt-[90px]
            grid
            grid-cols-1
            lg:grid-cols-[420px_1fr]
            gap-[60px]
            items-start
          "
        >
          {/* VIDEO */}
          <div
            className="
              reveal-zoom
              order-1
              lg:order-none
              w-full
            "
          >
            <div className="w-full aspect-video rounded-[14px] overflow-hidden border border-white/15">
              {/* Replace with iframe if needed */}
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                alt="Video preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* TEXT BLOCK */}
          <div className="order-2 lg:order-none max-w-[520px] ml-0 lg:ml-auto">

            {/* DIVIDER */}
            <div className="reveal delay-3 w-full h-[1px] bg-white/20 mb-[28px]"></div>

            {/* PARAGRAPH */}
            <p className="reveal delay-4 text-[#9aa0b2] text-[16px] leading-[1.9]">
              With 18 years of experience, INDSCOPE blends design, development,
              and strategy to create impactful digital solutions that empower
              businesses to grow, innovate, and stand out in today’s competitive
              landscape.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
