import React, { useEffect } from "react";

import Close from "@/assets/icons/landingPage/close.svg";
import CheckIcon from "@/assets/icons/detailPage/feature-check.svg";
import CarArrowRight from "@/assets/icons/listingPage/carArrowRight.svg";

const FeaturesModal = ({ setStateOfModal, car }: any) => {
  useEffect(() => {
    document.body.style.overflowY = "hidden"; // Disable body scroll
    document.getElementById("featuresModal").style.overflowY = "auto"; // Enable modal scroll
    return () => {
      document.body.style.overflowY = "auto"; // Re-enable body scroll on unmount
    };
  }, []);
  return (
    <>
      <div
        id='featuresModal'
        className='details:w-[864px] w-full details:h-max h-full bg-primary  details:rounded-[11px] z-50 details:pt-[32px] details:pb-[45px] details:overflow-hidden px-[24.5px] shadow-[0px_6px_25px_0px_rgba(0,0,0,.16)] text-white border border-[#29292E]'
      >
        <button
          onClick={() => {
            setStateOfModal({
              state: false,
              modalType: "",
            });
          }}
          className='w-4 h-4  details:mt-0 mt-[28px] details:mb-0 mb-[22px]  '
        >
          {window.innerWidth < 600 ? (
            <CarArrowRight className='details:w-3  w-4 rotate-180' />
          ) : (
            <Close className='details:w-3  w-4 ' />
          )}
        </button>
        <h3 className='details:mt-6 text-[22px]  mb-[24px]'>Features</h3>
        <div className='grid grid-cols-2 details:grid-cols-3 lg:grid-cols-4 details:gap-y-10 details:gap-x-12 '>
          {car?.features.map((detail: string, i: any) => {
            return (
              <div key={i} className='flex justify-center h-[43px] w-max'>
                <CheckIcon className='w-6 h-6 mr-[9px]' />
                <span className='font-medium text-[16px] '>{detail}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div
        onClick={() => {
          setStateOfModal({
            state: false,
            modalType: "",
          });
        }}
        className='w-full h-[105vh] absolute bg-instaGray opacity-60  flex justify-center z-10 '
      ></div>
    </>
  );
};

export default FeaturesModal;
