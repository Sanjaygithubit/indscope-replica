import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const logos = [
  "https://indscope.in/wp-content/uploads/2025/06/27.png",
  "https://indscope.in/wp-content/uploads/2025/06/28.png",
  "https://indscope.in/wp-content/uploads/2025/06/30.png",
  "https://indscope.in/wp-content/uploads/2025/06/29.png",
  "https://indscope.in/wp-content/uploads/2025/06/31.png",
  "https://indscope.in/wp-content/uploads/2025/06/27.png",
];

const LogoCarousel = () => {
  return (
    <div className="w-full py-8 overflow-hidden">
      <Swiper
        modules={[Autoplay]}
        loop={true}
        slidesPerGroup={1}
        speed={500}                     // Elementor speed
        autoplay={{
          delay: 5000,                  // Elementor delay
          pauseOnMouseEnter: true,
          disableOnInteraction: true,
        }}

        /* ⭐ DRAG SUPPORT (DESKTOP + MOBILE) */
        allowTouchMove={true}
        simulateTouch={true}
        grabCursor={true}
        touchStartPreventDefault={false}

        /* ⭐ RESPONSIVE (MATCH ELEMENTOR SETTINGS) */
        breakpoints={{
          0: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          768: {
            slidesPerView: 5,
            spaceBetween: 60,
          },
          1024: {
            slidesPerView: 6,
            spaceBetween: 90,
          },
        }}

        /* ⭐ PERFORMANCE */
        watchSlidesProgress={true}
        observer={true}
        observeParents={true}
      >
        {logos.map((src, index) => (
          <SwiperSlide
            key={index}
            className="flex items-center justify-center"
          >
            <img
              src={src}
              alt={`logo-${index}`}
              className="h-12 w-auto select-none"
              draggable={false}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default LogoCarousel;
