import Footer from "@/components/common/Footer";
import Link from "next/link";
import React from "react";

const NotFoundPage = () => {
  return (
    <>
      <div className='border-t  border-divider pt-8 w-full mt-7 h-screen flex flex-col relative overflow-hidden '>
        <div className='  flex flex-col items-center  w-[280px] sm:w-[343px] md:w-[390.5px] lg:w-[534px] mx-auto '>
          <div className='text-center'>
            <h1 className='text-[55px] leading-[69px] text-white font-bold tracking-normal '>
              Yikes, sorry!😨😵‍💫
            </h1>
          </div>
          <h4 className=' font-normal  text-center  text-[24px] leading-[36px] my-[27px] lg:whitespace-nowrap'>
            We can’t seem to find the page you’re looking for
          </h4>
          <Link href='/'>
            <button className='bg-formButtonGradient text-white md:w-[200px] w-[250px] h-[70px] font-bold  rounded-[36px] '>
              Back to home
            </button>
          </Link>
          <div className='-ml-14 lg:-ml-28 md:w-max md:h-max h-[186px] w-[445px]'>
            <img
              src={"https://instacars.io/brokenCar.png"}
              className='w-full h-full  invert'
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFoundPage;
