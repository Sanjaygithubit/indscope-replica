export default function OurValues() {
  return (
    <section className="reveal w-full bg-[#070b16] text-white py-[140px] overflow-hidden">
      <div className="relative max-w-[1440px] mx-auto px-[24px] sm:px-[40px] lg:px-[60px]">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-start">

          {/* ================= LEFT CONTENT ================= */}
          <div className="relative order-2 lg:order-1">

            {/* TAG */}
            <div className="reveal delay-1 mb-[18px]">
              <span className="inline-flex items-center gap-[10px] border border-white/25 rounded-full px-[18px] py-[6px] text-[13px] tracking-[0.14em] text-[#cfd3dc]">
                <span className="w-[8px] h-[8px] bg-[#f59e0b] rounded-full"></span>
                OUR VALUES
              </span>
            </div>

            {/* HEADING */}
            <h2 className="reveal delay-2 text-[40px] sm:text-[46px] md:text-[52px] font-extrabold leading-tight mb-[24px] max-w-[640px]">
              Driven by Purpose. Powered by Real Results.
            </h2>

            {/* DESCRIPTION */}
            <p className="reveal delay-3 text-white/70 leading-[1.8] max-w-[620px] mb-[36px]">
              We take your business to Google’s top spot using battle-tested SEO
              techniques that generate visibility, authority, leads, and lasting
              results.
            </p>

            {/* VALUES LIST */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[40px] gap-y-[16px] mb-[120px]">
              {[
                "Transparency",
                "Innovation",
                "Results-Driven",
                "Client-Centric",
                "Integrity",
                "Accountability",
                "Collaboration",
                "Excellence",
              ].map((item, index) => (
                <div
                  key={index}
                  className="reveal delay-4 flex items-center gap-[12px]"
                >
                  <span className="flex items-center justify-center w-[20px] h-[20px] rounded-full border border-[#f59e0b] text-[#f59e0b] text-[12px]">
                    ✓
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* ILLUSTRATION – DESKTOP POSITION */}
            <img
              src="/images/values-illustration.webp"
              alt="Values Illustration"
              className="
                reveal-zoom
                hidden lg:block
                absolute
                right-[-120px]
                bottom-[0]
                w-[220px]
                pointer-events-none
              "
            />
          </div>

          {/* ================= RIGHT IMAGE ================= */}
          {/* FIRST ON MOBILE */}
          <div className="reveal-zoom flex justify-center lg:justify-end order-1 lg:order-2">
            <img
              src="/images/values-person.webp"
              alt="Team Member"
              className="rounded-[28px] w-full max-w-[460px] object-cover"
            />
          </div>

        </div>

        {/* ================= ILLUSTRATION – MOBILE ================= */}
        <div className="reveal-zoom flex justify-center mt-[40px] lg:hidden">
          <img
            src="/images/values-illustration.webp"
            alt="Values Illustration"
            className="w-[180px]"
          />
        </div>

      </div>
    </section>
  );
}
