
import react, { forwardRef } from "react";

export const Navbar =   forwardRef((props, ref) => {
  return (
    <div>
      <div ref={ref} className="w-full h-24 md:w-full md:h-30 lg:w-full lg:h-20 font-[NeueMontreal-Regular]">
        <div className="w-full h-full flex justify-between items-center p-4  ">
          <div className="w-full h-full items-center flex gap-4">
            <img
              src="/svg/symbol.svg"
              alt="Logo"
              className="w-6 h-6 md:w-10 md:h-10 lg:w-8 lg:h-8"
            />

            <h4 className="text-[2.8vw] md:text-[2.2vw] lg:text-[1vw]">
              DARK AMBIENT / EXPERIMENTAL
            </h4>
          </div>
          <div className="lg:hidden">
            <img
              src="/svg/menu.svg"
              alt=""
              className="w-10 h-10 md:w-14 md:h-14 lg:w-18 lg:h-18"
            />
          </div>

          <div className="hidden lg:flex gap-8 text-[1vw]">
          <h1>HOME</h1>
          <h1>MUSIC</h1>
          <h1>VIDEOS</h1>
          <h1>ABOUT</h1>
        </div>
        </div>
      </div>
    </div>
  );
});
