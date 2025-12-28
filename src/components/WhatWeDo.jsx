import { useState } from "react";

const services = [
  {
    title: "Web Development",
    content:
      "We craft custom websites using WordPress, HTML, and PHP — built for speed, security, and scalability. Whether it’s a sleek corporate site or a dynamic platform, we deliver clean code, responsive design, and seamless performance across all devices.",
  },
  {
    title: "Ecommerce Development",
    content:
      "We build powerful ecommerce solutions focused on conversions, performance, and scalability, ensuring seamless shopping experiences across devices.",
  },
  {
    title: "SEO (Search Engine Optimization)",
    content:
      "Our SEO strategies improve search visibility, drive organic traffic, and deliver measurable growth through data-driven optimization.",
  },
  {
    title: "Mobile App Development",
    content:
      "We design and develop high-performance mobile applications that deliver intuitive user experiences on both iOS and Android platforms.",
  },
  {
    title: "PPC (Pay-Per-Click Advertising)",
    content:
      "Our PPC campaigns maximize ROI with targeted ads, smart bidding strategies, and continuous performance optimization.",
  },
];

const WhatWeDo = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="reveal w-full bg-[#070b16] text-white py-[140px]">
      <div className="max-w-[1440px] mx-auto px-[24px] sm:px-[40px] lg:px-[60px]">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">

          {/* LEFT – ILLUSTRATION */}
          <div className="reveal-zoom flex justify-center lg:justify-start">
            <img
              src="/images/what-we-do.png"
              alt="What we do illustration"
              className="w-full max-w-[420px]"
            />
          </div>

          {/* RIGHT – CONTENT */}
          <div>

            {/* BADGE */}
            <div className="reveal delay-1 mb-[24px]">
              <span className="inline-flex items-center gap-[10px] border border-white/25 rounded-full px-[18px] py-[6px] text-[13px] tracking-[0.14em] text-[#cfd3dc]">
                <span className="w-[8px] h-[8px] bg-[#f59e0b] rounded-full"></span>
                WHAT WE DO
              </span>
            </div>

            {/* ACCORDION */}
            <div className="space-y-[28px]">
              {services.map((item, index) => (
                <div key={index} className="reveal delay-2">

                  <button
                    onClick={() =>
                      setActive(active === index ? null : index)
                    }
                    className="w-full flex justify-between items-center text-left"
                  >
                    <h3
                      className={`text-[26px] sm:text-[28px] font-bold ${
                        active === index ? "text-white" : "text-white/90"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <span className="text-[28px] font-light">
                      {active === index ? "−" : "+"}
                    </span>
                  </button>

                  {active === index && (
                    <p className="reveal delay-3 mt-[18px] text-[#9aa0b2] text-[16px] leading-[1.9] max-w-[520px]">
                      {item.content}
                    </p>
                  )}

                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
