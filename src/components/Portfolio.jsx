import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import portfolio1 from "../assets/images/portfolio1.png";
import portfolio2 from "../assets/images/portfolio2.png";
import portfolio3 from "../assets/images/portfolio3.png";

const images = [portfolio1, portfolio2, portfolio3];

export default function Portfolio() {
  const [preview, setPreview] = useState(null);

  return (
    <>
      {/* ===== PORTFOLIO SECTION ===== */}
      <section className="reveal w-full bg-[#070b16] text-white py-[140px] overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-[24px] sm:px-[40px] lg:px-[60px]">

          {/* ===== HEADING BLOCK (INDSCOPE STYLE) ===== */}
          <div className="mb-[70px] max-w-[760px]">

            {/* TAG */}
            <div className="reveal delay-1 mb-[18px]">
              <span className="inline-flex items-center gap-[10px] border border-white/25 rounded-full px-[18px] py-[6px] text-[13px] tracking-[0.14em] text-[#cfd3dc]">
                <span className="w-[8px] h-[8px] bg-[#f59e0b] rounded-full"></span>
                PORTFOLIO
              </span>
            </div>

            {/* TITLE */}
            <h2 className="reveal delay-2 text-[40px] sm:text-[46px] md:text-[52px] font-extrabold leading-tight">
              Every Project, A Story of Measurable Success.
            </h2>
          </div>

          {/* ===== SWIPER ===== */}
          <div className="reveal delay-3 relative">

            <Swiper
              modules={[Pagination, Navigation]}
              navigation={{
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }}
              loop={true}
              centeredSlides={true}
              spaceBetween={30}
              speed={600}
              pagination={{ clickable: true }}
              grabCursor={true}
              breakpoints={{
                0: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="portfolio-swiper"
            >
              {images.map((img, i) => (
                <SwiperSlide key={i}>
                  <div
                    className="reveal-zoom rounded-[24px] overflow-hidden hover-lift"
                    onDoubleClick={() => setPreview(img)}
                  >
                    <img
                      src={img}
                      alt="Portfolio"
                      className="w-full h-[420px] object-cover pointer-events-none"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* NAV BUTTONS */}
            <div className="swiper-button-next"></div>
            <div className="swiper-button-prev"></div>
          </div>
        </div>
      </section>

      {/* ===== IMAGE PREVIEW ===== */}
      {preview && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-[999]"
          onClick={() => setPreview(null)}
        >
          <img
            src={preview}
            alt="Preview"
            className="max-w-[90%] max-h-[90%] rounded-[16px]"
          />
        </div>
      )}
    </>
  );
}
