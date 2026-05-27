import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { Draggable } from "gsap/all";
import { InertiaPlugin } from "gsap/InertiaPlugin"; // Premium plugin

gsap.registerPlugin(Draggable, InertiaPlugin);
const Albums = () => {
  const albums = [
    { name: "Noir Youth", video: "https://www.w3schools.com/html/mov_bbb.mp4" },
    {
      name: "Midnight Echo",
      video:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    { name: "Lost Memory", video: "https://www.w3schools.com/html/movie.mp4" },
    {
      name: "Velvet Void",
      video:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    {
      name: "Silent Waves",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    { name: "Ghost Signal", video: "https://www.w3schools.com/html/movie.mp4" },
    {
      name: "Afterlight",
      video:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    {
      name: "Dead Summer",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
      name: "Fading Polaroid",
      video: "https://www.w3schools.com/html/movie.mp4",
    },
    {
      name: "Neon Funeral",
      video:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    {
      name: "Empty Hallways",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
      name: "Winter Static",
      video:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    {
      name: "Dead Summer",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
      name: "Fading Polaroid",
      video: "https://www.w3schools.com/html/movie.mp4",
    },
    {
      name: "Neon Funeral",
      video:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    {
      name: "Neon Funeral",
      video:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
  ];

  const wheelRef = useRef(null);
  const motorRef = useRef(null);

  useGSAP(() => {
    const startMotor = () => {
      motorRef.current = gsap.to(wheelRef.current, {
        rotation: 360,
        duration: 40,
        repeat: -1,
        ease: "none",
      });
    };

    startMotor();

    Draggable.create(wheelRef.current, {
      type: "rotation",
      inertia:true,

      onPress:()=>{
        if(motorRef.current) motorRef.current.kill()
        
      },

      onThrowComplete: () => {
        // we could use onRelease here but it copletely stop current animation when next animation trigger
        startMotor();
      },

    });

    return () => {
      if (motorRef) {
        motorRef.current.kill();
      }
    };
    
  });

  return (
    <section>
      <div className="w-full h-screen relative overflow-hidden ">

        
        
        <div className="flex justify-center p-20">
          <h1 className="font-[LeagueGothic-CondensedRegular] text-[6vw]">
            RECOVERED MEMORIES
          </h1>
        </div>

        {/* The Wrapper */}
        <div
          ref={wheelRef}
          style={{ transformOrigin: "50% 130vh" }}
          className="w-full flex justify-center mt-20"
        >
          {albums.map((items, index) => {
            const middleCard = (albums.length - 1) / 2;

            const angle = (index - middleCard) * 22;

            {
              /* The Card */
            }
            return (
              <div
                style={{
                  transformOrigin: "50% 130vh",
                  transform: `rotate(${angle}deg)`,
                }}
                className=" absolute"
                key={index}
              >
                <div className="w-[320px] bg-[#252525] rounded-lg overflow-hidden ring-1 ring-white/10 ring-inset px-1.5 py-1.5 border-t border-white/10">
                  <div className="w-full bg-[#2a2a2a] flex items-center justify-center">
                    <video
                      className="w-full h-[200px] rounded-lg object-cover"
                      autoPlay
                      muted
                      loop
                      src={items.video}
                    />
                  </div>

                  <div className="px-4 py-3.5">
                    <p className="text-[#aaa] text-xs mb-0.5">React + GSAP</p>
                    <p className="text-white text-[15px] font-medium">
                      {items.name}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Albums;
