import React, { useEffect, useState } from "react";

import Close from "@/assets/icons/landingPage/close.svg";

import AllWheelDrive from "@/assets/icons/detailPage/all-wheel-drive.svg";
import Gear from "@/assets/icons/detailPage/gear.svg";
import Dors from "@/assets/icons/detailPage/dors.svg";
import SpeedMeter from "@/assets/icons/detailPage/speed-meter.svg";
import Seats from "@/assets/icons/detailPage/cars-seats.svg";
import Engine from "@/assets/icons/detailPage/engine.svg";
import Horsepower from "@/assets/icons/detailPage/horse-power.svg";
import CheckIcon from "@/assets/icons/detailPage/feature-check.svg";
import CarArrowRight from "@/assets/icons/listingPage/carArrowRight.svg";

const DetailsModal = ({ setStateOfModal, car }: any) => {
  useEffect(() => {
    document.body.style.overflowY = "hidden"; // Disable body scroll
    document.getElementById("detailsModal").style.overflowY = "auto"; // Enable modal scroll
    return () => {
      document.body.style.overflowY = "auto"; // Re-enable body scroll on unmount
    };
  }, []);
  return (
    <>
      <div
        id='detailsModal'
        className='details:w-[864px] w-full details:h-max h-full bg-primary details:rounded-[11px] z-50 details:pt-[32px] details:pb-[45px] details:overflow-hidden   pl-[24.5px] shadow-[0px_6px_25px_0px_rgba(0,0,0,.16)] text-white border border-[#29292E]'
      >
        <button
          onClick={() => {
            setStateOfModal({
              state: false,
              modalType: "",
            });
          }}
          className='w-4 h-4  details:mt-0 mt-[25px] details:mb-0 mb-[30px] '
        >
          {window.innerWidth < 600 ? (
            <CarArrowRight className='w-4 rotate-180 details:w-3' />
          ) : (
            <Close className='details:w-3  w-4 ' />
          )}
        </button>
        <h3 className='details:mt-6 text-[22px] font-medium  mb-[24px]'>
          Vehicle details
        </h3>
        <div className='w-full grid grid-cols-2 details:grid-cols-3 lg:grid-cols-4  h-max '>
          {car.specs.kilometres ? (
            <div className='flex items-center w-max h-max mb-[30px]'>
              <div className='w-6 h-6  mr-2'>
                <SpeedMeter />
              </div>
              <span className='font-medium text-[16px] w-[145px]'>
                {Number(car.specs.kilometres).toLocaleString()} KM
              </span>
            </div>
          ) : (
            <></>
          )}

          {car.specs.transmission ? (
            <div className='flex items-center w-max h-max mb-[30px]'>
              <div className='w-6 h-6  mr-2'>
                <Gear />
              </div>
              <span className='font-medium text-[16px] w-[145px]'>
                {car.specs?.transmission}
              </span>
            </div>
          ) : (
            <></>
          )}

          {car.specs.engine ? (
            <div className='flex items-center w-max h-max mb-[30px]'>
              <div className='w-6 h-6  mr-2'>
                <Engine />
              </div>
              <span className='font-medium text-[16px] w-[145px]'>
                {car.specs?.engine}
              </span>
            </div>
          ) : (
            <></>
          )}

          {car.specs.drivetrain ? (
            <div className='flex items-center w-max h-max mb-[30px]'>
              <div className='w-6 h-6  mr-2'>
                <AllWheelDrive />
              </div>
              <span className='font-medium text-[16px] w-[145px]'>
                {car.specs?.drivetrain}
              </span>
            </div>
          ) : (
            <></>
          )}
          <div className='flex items-center w-max h-max details:mb-0 mb-[30px] '>
            <div className='w-6 h-6  mr-2'>
              <Horsepower />
            </div>
            <span className='font-medium text-[16px] w-[145px]'>1000 RPM</span>
          </div>

          {car.specs.doors ? (
            <div className='flex items-center w-max h-max details:mb-0 mb-[30px]'>
              <div className='w-6 h-6  mr-2'>
                <Dors />
              </div>
              <span className='font-medium text-[16px]    w-[145px]'>
                {car.specs?.doors}
              </span>
            </div>
          ) : (
            <></>
          )}
          {car.specs.passengers ? (
            <div className='flex items-center w-max h-max  details:mb-0'>
              <div className='w-6 h-6  mr-2'>
                <Seats />
              </div>
              <span className='font-medium text-[16px] w-[145px]'>
                {car.specs?.passengers}
              </span>
            </div>
          ) : (
            <></>
          )}
        </div>
        <div className='w-[95%] h-[1px] bg-divider mt-10  details:mb-6 mb-[35px]'></div>
        <h3 className='text-[16px] mb-[30px] '>More details</h3>
        <div className='grid grid-cols-2 details:grid-cols-3 lg:grid-cols-4 details:gap-y-[25px] gap-y-[40px] details:mb-0 mb-10'>
          {car?.features.map((detail: string, i: any) => {
            return (
              <div key={i} className='flex items-center'>
                <CheckIcon className='w-6 h-6 mr-[9px]' />

                <span className='font-medium text-[16px] w-[145px]'>
                  {detail}
                </span>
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

export default DetailsModal;
