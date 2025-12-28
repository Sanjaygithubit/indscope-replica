const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[radial-gradient(circle_at_bottom,_#0b1220,_#050914)] text-gray-300 px-6 pt-20 pb-10">

      {/* 🔥 WATERMARK TEXT */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 select-none">
        <h1 className="text-[18vw] md:text-[14vw] font-extrabold text-white/[0.03] whitespace-nowrap leading-none">
          Digital Agency
        </h1>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14">

          {/* MENU */}
          <div>
            <h4 className="text-sm tracking-widest text-gray-400 mb-6">
              MENU
            </h4>
            <ul className="space-y-3 text-[15px] text-gray-200">
              <li>Portfolio</li>
              <li>Expertise</li>
              <li>Insight</li>
              <li>About us</li>
            </ul>
          </div>

          {/* OFFICE */}
          <div>
            <h4 className="text-sm tracking-widest text-gray-400 mb-6">
              OFFICE
            </h4>
            <p className="text-[15px] leading-relaxed text-gray-200">
              3C 802, Provident Park Square,<br />
              Judicial Layout, Bangalore 560062, India
            </p>

            <p className="mt-6 text-[15px] text-gray-200 flex items-center gap-2">
              📞 <span>+91 9741756319</span>
            </p>
          </div>

          {/* FOLLOW US */}
          <div className="md:text-right">
            <h4 className="text-sm tracking-widest text-gray-400 mb-6">
              FOLLOW US
            </h4>

            <div className="text-[15px] text-gray-200 flex md:justify-end flex-wrap gap-x-2">
              <span>Linkedin</span>
              <span>|</span>
              <span>Instagram</span>
              <span>|</span>
              <span>Facebook</span>
              <span>|</span>
              <span>Youtube</span>
            </div>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="my-14 h-px bg-white/10" />

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-400">
          <span>Powered by Indscope Technologies</span>
          <span>Terms & Condition</span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
