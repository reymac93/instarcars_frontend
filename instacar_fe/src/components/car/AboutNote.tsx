import React, { useState, useEffect, useRef } from "react";
import RightArrow from "@/assets/icons/listingPage/carArrowRight.svg";
import Location from "@/assets/icons/detailPage/location.svg";

const AboutNote = (props: any) => {
  const descriptionDivRef: any = useRef();
  const [showMore, setShowMore] = useState(false);

  
  useEffect(() => {
    const checkOverflow = () => {
      if (descriptionDivRef.current) {
        const element = descriptionDivRef.current;
        const overflow = element.scrollWidth > element.clientWidth || element.scrollHeight > element.clientHeight;
        setShowMore(overflow);
      }
    };

    checkOverflow();

    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, []);

  return (
    <div className='flex flex-col w-full h-max'>
      <h3 className='text-[22px] font-medium'>Seller’s notes about this car</h3>
      <div className='flex w-full h-max mt-4 details:mb-0 mb-[17px] '>
        <img
          src={props.car.dealer?.imgUrl}
          alt='Dealer'
          className='w-[119px] h-[60px]'
        />
        <div className='h-max  w-full flex flex-col ml-[30px]'>
          <h3 className='text-[14px] mb-1 details:font-semibold font-medium'>
            {props.car.dealer?.name}
          </h3>
          <div className='flex w-max h-max details:items-center items-start'>
            {props.car.dealer?.address ? (
              <Location className=''></Location>
            ) : (
              <></>
            )}
            <h4 className='text-[14px] h-[41px] details:w-max details:h-max w-[219px] '>
              {props.car.dealer?.address}
            </h4>
          </div>
        </div>
      </div>
      <div
        ref={descriptionDivRef}
        className='
          mt-4 details:w-[654px] w-full details:max-h-[125px] max-h-[196px] 
          overflow-hidden text-ellipsis relative text-white'
        style={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
        }}
      >
        {/* <div
          style={{ background: "linear-gradient(to bottom, transparent 0%, #0c0c0f 125%)" }}
          className='w-full h-[50px] absolute bottom-0 z-10 details:visible details:block hidden'
        /> */}
        {props.car?.desc}
      </div>
      {showMore ? (
        <button
          className='underline font-medium text-[14px] flex items-center w-max mt-4 details:mb-0 text-white '
          onClick={() => props.setStateOfModal({ state: true, modalType: "modalNote" })}
        >
          Show more
          <RightArrow className='w-4 h-3 ml-1'></RightArrow>
        </button>
      ) : (
        <></>
      )}
    </div>
  );
};

export default AboutNote;
