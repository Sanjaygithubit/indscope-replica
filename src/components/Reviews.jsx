export default function Services() {
  return (
    <section className="reveal w-full bg-[#070b16] text-white py-[140px]">
      <div className="max-w-[1440px] mx-auto px-[24px] sm:px-[40px] lg:px-[60px]">

        {/* ===== HEADER ===== */}
        <div className="flex items-start justify-between mb-[80px] gap-6">

          <div>
            {/* TAG */}
            <div className="reveal delay-1 mb-[18px]">
              <span className="inline-flex items-center gap-[10px] border border-white/25 rounded-full px-[18px] py-[6px] text-[13px] tracking-[0.14em] text-[#cfd3dc]">
                <span className="w-[8px] h-[8px] bg-[#f59e0b] rounded-full"></span>
                SERVICES
              </span>
            </div>

            {/* TITLE */}
            <h2 className="reveal delay-2 text-[40px] sm:text-[46px] md:text-[52px] font-extrabold leading-tight max-w-[640px]">
              We handle clicks, you handle customers.
            </h2>
          </div>

          {/* VIEW ALL */}
          <a
            href="#"
            className="reveal delay-2 hidden md:flex items-center gap-2 text-white/70 hover:text-white transition mt-[16px]"
          >
            View All →
          </a>
        </div>

        {/* ===== SERVICES GRID ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[28px]">

          {/* CARD 1 */}
          <div className="reveal delay-1 bg-[#0b1022] rounded-[24px] p-[32px] hover:bg-[#0e1530] transition hover-lift">
            <div className="reveal-zoom">
              <img
                src="/images/service-website.webp"
                alt="Website"
                className="w-[120px] mb-[28px]"
              />
            </div>
            <h3 className="text-[22px] font-semibold mb-[12px]">Website</h3>
            <p className="text-white/70 leading-[1.7] mb-[28px]">
              Empowering brands with innovative designs and tailored strategies
            </p>
            <a href="#" className="font-semibold hover:underline">
              Learn More
            </a>
          </div>

          {/* CARD 2 */}
          <div className="reveal delay-2 bg-[#0b1022] rounded-[24px] p-[32px] hover:bg-[#0e1530] transition hover-lift">
            <div className="reveal-zoom">
              <img
                src="/images/service-ecommerce.webp"
                alt="E-Commerce"
                className="w-[120px] mb-[28px]"
              />
            </div>
            <h3 className="text-[22px] font-semibold mb-[12px]">E-Commerce</h3>
            <p className="text-white/70 leading-[1.7] mb-[28px]">
              Empowering brands with innovative designs and tailored strategies
            </p>
            <a href="#" className="font-semibold hover:underline">
              Learn More
            </a>
          </div>

          {/* CARD 3 */}
          <div className="reveal delay-3 bg-[#0b1022] rounded-[24px] p-[32px] hover:bg-[#0e1530] transition hover-lift">
            <div className="reveal-zoom">
              <img
                src="/images/service-seo.webp"
                alt="SEO"
                className="w-[120px] mb-[28px]"
              />
            </div>
            <h3 className="text-[22px] font-semibold mb-[12px]">SEO</h3>
            <p className="text-white/70 leading-[1.7] mb-[28px]">
              Empowering brands with innovative designs and tailored strategies
            </p>
            <a href="#" className="font-semibold hover:underline">
              Learn More
            </a>
          </div>

          {/* CARD 4 */}
          <div className="reveal delay-4 bg-[#0b1022] rounded-[24px] p-[32px] hover:bg-[#0e1530] transition hover-lift">
            <div className="reveal-zoom">
              <img
                src="/images/service-ppc.webp"
                alt="PPC"
                className="w-[120px] mb-[28px]"
              />
            </div>
            <h3 className="text-[22px] font-semibold mb-[12px]">PPC</h3>
            <p className="text-white/70 leading-[1.7] mb-[28px]">
              Empowering brands with innovative designs and tailored strategies
            </p>
            <a href="#" className="font-semibold hover:underline">
              Learn More
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
