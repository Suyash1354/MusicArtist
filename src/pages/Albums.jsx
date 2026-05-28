import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { Draggable } from "gsap/all";
import { InertiaPlugin } from "gsap/InertiaPlugin";

gsap.registerPlugin(Draggable, InertiaPlugin);

const Albums = () => {
  // -------------------------
  // IMAGE DATA
  // -------------------------

  const albums = [
  {
    name: "Broken Angels",
    image: "https://img.youtube.com/vi/vdewKpcJUiY/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=vdewKpcJUiY",
  },
  {
    name: "I See a Perfect Girl",
    image: "https://img.youtube.com/vi/TgZQGKJDO84/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=TgZQGKJDO84",
  },
  {
    name: "Eclipse",
    image: "https://img.youtube.com/vi/uh4sEx7M9CA/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=uh4sEx7M9CA",
  },
  {
    name: "You Are My Obsession",
    image: "https://img.youtube.com/vi/EocCoQ8qlJc/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=EocCoQ8qlJc",
  },
  {
    name: "I Am Unbreakable",
    image: "https://img.youtube.com/vi/CVypTr3VmIQ/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=CVypTr3VmIQ",
  },
  {
    name: "Like a Doll",
    image: "https://img.youtube.com/vi/caim7oMuIm4/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=caim7oMuIm4",
  },
  {
    name: "Last Call",
    image: "https://img.youtube.com/vi/QgtC6tqX5Xo/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=QgtC6tqX5Xo",
  },
  {
    name: "Melancholy",
    image: "https://img.youtube.com/vi/Kl759qEFLbs/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=Kl759qEFLbs",
  },

  // copied first 8 again

  {
    name: "Broken Angels",
    image: "https://img.youtube.com/vi/vdewKpcJUiY/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=vdewKpcJUiY",
  },
  {
    name: "I See a Perfect Girl",
    image: "https://img.youtube.com/vi/TgZQGKJDO84/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=TgZQGKJDO84",
  },
  {
    name: "Eclipse",
    image: "https://img.youtube.com/vi/uh4sEx7M9CA/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=uh4sEx7M9CA",
  },
  {
    name: "You Are My Obsession",
    image: "https://img.youtube.com/vi/EocCoQ8qlJc/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=EocCoQ8qlJc",
  },
  {
    name: "I Am Unbreakable",
    image: "https://img.youtube.com/vi/CVypTr3VmIQ/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=CVypTr3VmIQ",
  },
  {
    name: "Like a Doll",
    image: "https://img.youtube.com/vi/caim7oMuIm4/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=caim7oMuIm4",
  },
  {
    name: "Last Call",
    image: "https://img.youtube.com/vi/QgtC6tqX5Xo/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=QgtC6tqX5Xo",
  },
  {
    name: "Melancholy",
    image: "https://img.youtube.com/vi/Kl759qEFLbs/sddefault.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=Kl759qEFLbs",
  },
];

  const wheelRef = useRef(null);
  const motorRef = useRef(null);
  // add this ref at the top of your component
const isDragging = useRef(false);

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
  inertia: true,

  onDragStart: () => {                        // ← kill motor only when drag starts
    isDragging.current = true;
    if (motorRef.current) motorRef.current.kill();
  },

  onPress: () => {
    isDragging.current = false;               // ← reset, don't kill motor yet
  },

  onThrowComplete: () => {
    isDragging.current = false;
    startMotor();
  },
});

    return () => {
      if (motorRef.current) {
        motorRef.current.kill();
      }
    };
  });

  return (
    <section>
      <div className="w-full h-screen relative overflow-hidden">
        {/* Heading */}
        <div className="flex justify-center p-20">
          <h1 className="font-[LeagueGothic-CondensedRegular] text-[9vw] lg:text-[6vw]">
            RECOVERED MEMORIES
          </h1>
        </div>

        {/* Wheel */}
        <div
          ref={wheelRef}
          style={{ transformOrigin: "50% 130vh" }}
          className="w-full flex justify-center mt-20"
        >
          {albums.map((items, index) => {
            const middleCard = (albums.length - 1) / 2;

            const angle = (index - middleCard) * 22;

            return (
             <div
  key={index}
  style={{
    transformOrigin: "50% 130vh",
    transform: `rotate(${angle}deg)`,
  }}
  className="absolute"
  onClick={() => window.open(items.youtubeLink, "_blank")}  // ← add this
>
                {/* Card */}
                <div className="w-[320px] bg-[#252525] rounded-lg overflow-hidden ring-1 ring-white/10 ring-inset px-1.5 py-1.5 border-t border-white/10">
                  
                  {/* Image */}
                  <div className="w-full bg-[#2a2a2a] flex items-center justify-center overflow-hidden rounded-lg">
                    <img
                      src={items.image}
                      alt={items.name}
                      className="w-full h-[200px] object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="px-4 py-3.5">
                    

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