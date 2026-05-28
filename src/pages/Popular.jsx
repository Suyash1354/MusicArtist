import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/all";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import React, { useRef } from "react";
import useWaterRipple from "../useWaterRipple";

gsap.registerPlugin(Draggable, InertiaPlugin);

const Popular = () => {
  // -----------------------------
  // CD Rotation
  // -----------------------------

  const cdRef = useRef(null);
  const motor = useRef(null);

  // -----------------------------
  // WebGL Ripple
  // -----------------------------

  const canvasRef = useRef(null);
  const imageRef = useRef(null);

  const {
    onMouseMove,
    onMouseLeave,
  } = useWaterRipple(canvasRef, imageRef);

  // -----------------------------
  // GSAP
  // -----------------------------

  useGSAP(() => {
    const startRotation = () => {
      motor.current = gsap.to(cdRef.current, {
        rotation: "+=360",
        duration: 10,
        ease: "none",
        repeat: -1,
      });
    };

    startRotation();

    Draggable.create(cdRef.current, {
      type: "rotation",
      inertia: true,
      

      onPress: () => {
        if (motor.current) {
          motor.current.kill();
        }
      },

      

      onThrowComplete: () => {
        startRotation();
      },
    });
  });

  return (
    <section>
      <div className="w-full h-screen">
        <div className="Container h-screen flex flex-col md:flex-col lg:flex-row">

          {/* ========================================= */}
          {/* LEFT */}
          {/* ========================================= */}

          <div className="LEFT w-full h-[60%] md:h-[60%] lg:w-[40%] lg:h-screen">
            <div className="w-full h-full flex justify-center items-center lg:p-8">

              <div className="TEXT-IMG-CONT uppercase w-full h-[80%] bg-[#201D1D] flex flex-col justify-between text-white rounded-[1vw]">

                {/* TEXT */}
                <div className="TEXT-CONTAINER pl-4 md:pl-6 lg:pl-12">
                  <h1 className="font-[LeagueGothic-CondensedRegular] text-[8vw] lg:text-[4vw]">
                    Fan favourite
                  </h1>

                  <h2 className="font-[Quatera-Italic] text-[2.5vw] md:text-[2vw] lg:text-[.8vw]">
                    For feelings we never speak of
                  </h2>
                </div>

                {/* CD */}
                <div className="Image flex justify-center">
                  <img
                    ref={cdRef}
                    className="w-[71vw] md:w-[41vw] lg:w-[29vw] drop-shadow-[0_25px_60px_rgba(0,0,0,0.5)] "
                    src="/images/CD1.png"
                    alt="CD"
                    onClick={()=>window.open("https://youtu.be/K77Fa8sPayA?si=ZVz7yFBRgA9E8S8t")}
                  />
                </div>

                {/* CLICK TEXT */}
                <div className="relative">
                  <h2 className="absolute font-[PumpkinCustard] text-[6vw] md:text-[4vw] lg:text-[2vw] bottom-2 right-4 lg:right-8 text-[#ED0C32]">
                    Rotate
                  </h2>
                </div>

              </div>
            </div>
          </div>

          {/* ========================================= */}
          {/* RIGHT */}
          {/* ========================================= */}

          <div className="RIGHT w-full h-[40%] md:h-[40%] lg:w-[60%] lg:h-screen flex lg:justify-center lg:items-center">

            <div className="w-full h-full lg:w-[95%] lg:h-[75%] rounded-[1vw] bg-[#131313]">

              <div className="w-full h-full flex flex-col items-center pt-4">

                {/* TITLE */}
                <h1 className="font-[LeagueGothic-CondensedRegular] uppercase text-[10vw] md:text-[7vw] lg:text-[5vw] leading-none text-white">
                  Most Popular
                </h1>

                <h2 className="font-[Quatera-Italic] text-[3vw] md:text-[2vw] lg:text-[1vw] text-white">
                 Find your own memories inside it.
                </h2>

                {/* Hidden Image for Texture */}
                {/* Hidden Image for Texture — never remove display:none */}
<img
  ref={imageRef}
  src="/images/Cover1.png"
  alt="cover"
  crossOrigin="anonymous"
  style={{ display: "none" }}
/>

{/* WebGL Ripple Canvas */}
<div
  className="relative lg:w-[28vw] w-[70vw] md:w-[40vw] mt-6"
  style={{ cursor: "pointer" }}
  onMouseMove={onMouseMove}
  onMouseLeave={onMouseLeave}
  onClick={() => window.open("https://youtu.be/vdewKpcJUiY?si=1KvMgg_vT7THhLag", "_blank")}
>
  <canvas
    ref={canvasRef}
    width={800}
    height={800}
    className="w-full h-full block rounded-[1vw]"
  />
</div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Popular;