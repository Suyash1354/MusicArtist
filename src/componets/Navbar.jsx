import gsap from "gsap";
import React from "react";

export const Navbar = ({ refs }) => {
  const runAnimation = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1.1,
      color:"#ED0C32",
      duration: 0.3,
      ease: "back.out(1.7)",
    });
  };

  const stopAnimation = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      color:"#FFFFFF",
      duration: 0.3,
      ease: "back.out(1.7)",
    });
  };

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const navItems = [
    { name: "Home", ref: refs.homeRef },
    { name: "Music", ref: refs.albumsRef },
    { name: "Trailer", ref: refs.latestRef },
    { name: "Special", ref: refs.popularRef },
  ];

  return (
    <div>
      <div className="w-full h-24 md:h-30 lg:h-20 font-[NeueMontreal-Regular]">
        <div className="w-full h-full flex justify-between items-center p-4">
          <div className="w-full h-full items-center flex gap-4">
            <img
              src="/svg/symbol.svg"
              alt="Logo"
              className="w-6 h-6 md:w-10 md:h-10 lg:w-8 lg:h-8"
            />

            <h4 className="text-[2.8vw] md:text-[2.2vw] lg:text-[1vw]">
              DARKWAVE / POST-PUNK
            </h4>
          </div>

          <div className="hidden uppercase cursor-pointer lg:flex gap-8 text-[1vw] ">
            {navItems.map((item, index) => (
              <h1
                key={index}
                onClick={() => scrollToSection(item.ref)}
                onMouseEnter={runAnimation}
                onMouseLeave={stopAnimation}
              >
                {item.name}
              </h1>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};