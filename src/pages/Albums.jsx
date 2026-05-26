import React from "react";

const Albums = () => {
  const albums = [
    {
      name: "Noir Youth",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
      name: "Midnight Echo",
      video:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    {
      name: "Lost Memory",
      video: "https://www.w3schools.com/html/movie.mp4",
    },
    {
      name: "Velvet Void",
      video:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    {
      name: "Silent Waves",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
      name: "Ghost Signal",
      video: "https://www.w3schools.com/html/movie.mp4",
    },
    {
      name: "Afterlight",
      video:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    {
      name: "Dead Summer",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
  ];

  return (
    <section>
      <div className="w-full h-screen ">
        <div className="flex justify-center p-20">
          <h1 className="font-[LeagueGothic-CondensedRegular] text-[6vw]">
            RECOVERED MEMORIES
          </h1>
        </div>

        {/* Horizontal scroll container */}
        <div className="w-full h-screen flex gap-20 flex-nowrap mt-20">
          {albums.map((items, index) => (
            <div className="flex h-fit ">
  <div className="
    w-[300px]
    bg-[#0C0C0C]
    rounded-lg
    overflow-hidden
    ring-1 ring-white/10
    ring-inset px-1.5 py-1.5 border-t border-white/10
  ">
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default Albums;
