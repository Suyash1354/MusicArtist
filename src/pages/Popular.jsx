import React from "react";

const Popular = () => {
  return (
    <section>
  <div className="w-full h-screen">
    <div className="Container h-screen flex flex-col md:flex-col lg:flex-row">

      <div className="LEFT w-full h-[60%] md:h-[60%] lg:w-[40%] lg:h-screen">

        <div className="w-full h-full md:h-full lg:h-screen  flex justify-center items-center  lg:justify-center md:items- lg:items-center md:p- lg:p-8">

          <div className="TEXT-IMG-CONT uppercase w-full md:w-full h-[80%] md:h-[80%] lg:h-[80%] bg-[#201D1D] flex flex-col justify-between text-white rounded-[1vw]  lg:rounded-[1vw]">

            <div className="TEXT-CONTAINER pl-4 md:pl-6 lg:pl-12">

              <h1 className="font-[LeagueGothic-CondensedRegular] text-[8vw] md:text-[] lg:text-[4vw]">
                Fan favourite
              </h1>

              <h2 className="font-[Quatera-Italic] text-[2.5vw] md:text-[2vw] lg:text-[.8vw]">
                somehow this one stayed with everyone
              </h2>

            </div>

            <div className="Image flex justify-center md:justify-cnter lg:justify-center">

              <img
                className="w-[70vw] md:w-[40vw] lg:w-[28vw]"
                src="/images/CD.png"
                alt=""
              />

            </div>

            <div className="relative">

              <h2 className="absolute font-[PumpkinCustard] text-[6vw] md:text-[4vw] lg:text-[2vw] bottom-2 md:bottom-[] right-4 md:right-[] lg:bottom-2 lg:right-8">
                CLICK
              </h2>

            </div>

          </div>

        </div>

      </div>

      <div className="RIGHT w-full  h-[40%] md:h-[40%] lg:w-[60%] flex lg:justify-center lg:items-center lg:h-screen">
        <div className="w-full h-full lg:w-[95%] lg:h-[75%] rounded-[1vw] bg-[#131313]">
            <div className="w-full h-screen flex flex-col items-center pt-4">
                <h1 className="
font-[LeagueGothic-CondensedRegular]
uppercase
text-[10vw]
md:text-[7vw]
lg:text-[5vw]
leading-none
text-white
">
  Most Popular
</h1>

<h2 className="
font-[Quatera-Italic]
text-[3vw]
md:text-[2vw]
lg:text-[1vw]
text-white
">
  some songs become memories for thousands of people
</h2>

<div className="Img2">
    <img className="lg:w-[30vw] w-[70vw] md:w-[40vw]" src="/images/Cover.jpeg" alt="" />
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
