import React from "react";
import { Driving } from "../ui/icons";

const HeroSection = () => {
  return (
    <div className='relative md:mb-[96px] md:mt-[68px] mt-[37px] mb-[63px] w-full xs:w-[90vw]'>
      <div className='flex flex-col items-center h-full w-full justify-center'>
        <div
          className='relative flex h-[343px] justify-center w-full xs:w-[90vw] md:w-[581px] lg:w-[690px] hero-image rounded-[15px] overflow-hidden'
        >
          <Driving className='object-cover w-full' />
        </div>
        <div className="w-[313px] md:w-[529px] md:-mt-[65px] -mt-[140px] z-10">
          <h1 className="bg-[linear-gradient(170deg,_#fff,_#107cfe)] bg-clip-text text-transparent text-[3.4rem] font-bold leading-none">
            Get matched <br className="hidden md:block" /> to your dream car
          </h1>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;
