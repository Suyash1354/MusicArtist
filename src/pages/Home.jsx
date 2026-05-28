import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const Home = ({ startAnimation }) => {
  const cassetRef = useRef(null);
  const heroRef = useRef();

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) / rect.width;
    const deltaY = (e.clientY - centerY) / rect.height;

    gsap.to(cassetRef.current, {
      x: deltaX * 20,
      y: deltaY * 20,
      duration: 0.8,
      ease: "elastic.out(1, 0.4)",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cassetRef.current, {
      x: 0,
      y: 0,
      duration: 1.2,
      ease: "elastic.out(1, 0.3)",
    });
  };

  // 1. Pass a dependencies array to useGSAP so it reacts to startAnimation changing
  useGSAP(() => {
    // 2. Prevent animations from running if the loader is still active
    if (!startAnimation) return;

    // Run the standalone heroRef animation
    gsap.from(heroRef.current, {
      opacity: 0,
      y: 100,
      duration: 1.5,
      ease: "power4.out"
    });

    const tl = gsap.timeline();

    tl.from(
      ".Name",
      {
        y: window.innerWidth >= 768 && window.innerWidth < 1024 ? 450 : 400,
        duration: 1.5,
        ease: "power4.out",
      },
      ">"
    );

    tl.from(
      ".SecondSection, .Listen",
      {
        opacity: 0,
        duration: 1.5,
        ease: "power4.in",
        filter: "blur(2px)",
      },
      "<"
    );

    tl.from(
      cassetRef.current,
      {
        x: 800,
        rotate: 180,
        duration: 1.5,
        ease: "circ.out",
        force3D: true,
      },
      ">"
    );

    tl.from(
      ".ThirdTwo",
      {
        opacity: 0,
        filter: "blur(6px)",
        duration: 1,
        ease: "steps(20)",
      },
      ">"
    );
  }, { dependencies: [startAnimation] }); // <- Add dependencies here

  return (
    <section ref={heroRef} className="w-full h-full p-4 flex flex-col gap-22 lg:mt-16 ">
      <div className="ContainerSectioin flex flex-col gap-12 md:gap-4 ">
        <div className="FirstSection relative">
          <div className=" overflow-hidden ">
            <h1 className=" Name font-[LeagueGothic-CondensedRegular] text-[#ED0C32] text-[50vw] md:text-[35vw] lg:text-[20vw] uppercase leading-[0.8] md:leading-[0.8] lg:leading-none ">
              Anne Bloom
            </h1>
          </div>
          <img
            className=" absolute w-[50vw] h-[80vw] lg:w-[25vw] lg:h-[40vw] rotate-28 lg:rotate-70 top-50 -right-5 lg:top-0 lg:right-50 "
            src="/images/Casset2.png"
            ref={cassetRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            alt="Cassette"
          />
        </div>
        <div className="SecondSection ">
          <h1 className="font-[Quatera-Italic] w-[25vh] md:w-[40vw] text-white md:text-[3.5vw] lg:w-[18vw] lg:text-[1.5vw]">
            Songs that sound like late-night thoughts
          </h1>
        </div>
      </div>
      <div className="ThirdSection ">
        <div className=" Listen flex items-center gap-2 font-[NeueMontreal-Regular]">
          <h1 className=" text-white uppercase md:text-[2.5vw] lg:text-[1vw]">
            Listen Now
          </h1>
          <svg
            className="w-8"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            stroke="white"
          >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              <path
                d="M5 12H19M19 12L13 6M19 12L13 18"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </g>
          </svg>
        </div>

        <div className=" ThirdTwo text-white mt-30 flex justify-between ">
          <div className="font-[NeueMontreal-Regular] uppercase tracking-[0.15em] text-[2vw] lg:text-[.6vw] ">
            <h1>Cass — 09</h1>
            <h1>Duration — ∞</h1>
            <h1>Format — Digital / Cassette</h1>
          </div>

          <div className="font-[NeueMontreal-Regular] uppercase tracking-[0.15em] text-right text-[2vw] lg:text-[0.8vw]">
            <h1>Berlin, DE</h1>
            <h1>Worldwide</h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;