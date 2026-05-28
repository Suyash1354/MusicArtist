import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const Latest = () => {
  const txtOne = useRef(null);
  const txtTwo = useRef(null);
  const Trailer = useRef(null);

  const RunAnimation = () => {
    const tl = gsap.timeline();

    tl.to(txtOne.current, {
      x: -50,
      duration: 1,
      ease: "elastic.out",
    });

    tl.to(
      txtTwo.current,
      {
        x: 50,
        duration: 1,
        ease: "elastic.out",
      },
      "<",
    );

    tl.to(
      Trailer.current,
      {
        scale: 1.1,
        duration: 1,
        ease: "elastic.out",
      },
      "<",
    );
  };

  const ResetAnimation = () => {
    const tl = gsap.timeline();

    tl.to(txtOne.current, {
      x: 0,
      duration: 1,
      ease: "elastic.out",
    });

    tl.to(
      txtTwo.current,
      {
        x: 0,
        duration: 1,
        ease: "elastic.out",
      },
      "<",
    );

    tl.to(
      Trailer.current,
      {
        scale: 1,
        duration: 1,
        ease: "elastic.out",
      },
      "<",
    );
  };

  return (
    <div className="relative w-full h-screen flex justify-center items-center ">
      {/* --- THE FADE OVERLAY --- */}
      <div className="absolute top-0 left-0 right-0 h-40 -mt-40 bg-gradient-to-b from-transparent to-[#080808]  z-10 pointer-events-none"></div>
      <div className="w-full h-full flex items-center justify-between flex-col  p-20">
        <h1 className="font-[Quatera-Italic] lg:text-[2vw] md:text-[2.5vw] w-full text-[3vw] md:w-[70%] lg:w-1/2 text-center">
          Some memories don't hurt anymore. They just play softly in the
          background.{" "}
        </h1>

        <h2 className=" relative font-[PumpkinCustard] text-[6vw] md:text-[vw] lg:text-[2vw] text-[#ED0C32] lg:pl-[40vw] lg:py-20 pb-10 md:pl-40 ">
          <span className="absolute rotate-90  lg:bottom-33 bottom-10 md:bottom-30 right-0  w-[90px] h-[70px] pointer-events-none">
            <svg
              viewBox="0 0 90 70"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width="90"
              className="w-[50px] md:w-[90px] lg:w-[90px] h-auto"
            >
              {/* Curved stroke: starts top-right, arcs down-left toward video */}
              <path
                d="M 72 8 C 60 8, 14 12, 10 55"
                stroke="#ED0C32 "
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Arrowhead */}
              <path
                d="M 10 55 L 4 44 M 10 55 L 20 48"
                stroke="#ED0C32 "
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </span>
          Click here to watch
        </h2>
      </div>

      <div
        onMouseEnter={RunAnimation}
        onMouseLeave={ResetAnimation}
        className="w-[60vw] h-[40vh] md:w-[66vw] lg:w-[50vw] flex justify-center items-center  absolute "
      >
        <div className="w-full text-[10vw] md:text-[8vw] lg:text-[6vw] lg:pl-25 h-full flex flex-col md:flex-row justify-between items-center font-[LeagueGothic-CondensedRegular] ">
          <h1 ref={txtOne} className=" opacity-10">
            PLAY
          </h1>
          <img
            ref={Trailer}
            className="w-[60vw] md:w-[30vw] lg:w-[20vw] object-cover rounded-full cursor-pointer"
            src="https://yt3.googleusercontent.com/Wy_rCWP44qELL_jidJ_R2fP__5bg_oxwKr1kEAGLs_NbZH9_78kFzedmP2LkrzhrZecKuRM2=s720-c-k-c0x00ffffff-no-rj"
            alt="Trailer"
            onClick={() =>
              window.open(
                "https://www.youtube.com/@Anne-bloom/featured",
                "_blank",
              )
            }
          />
          <h1 ref={txtTwo} className=" opacity-10">
            TRAILER
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Latest;
