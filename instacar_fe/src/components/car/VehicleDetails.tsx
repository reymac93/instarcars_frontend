import React, { useEffect, useState } from "react";
import AllWheelDrive from "@/assets/icons/detailPage/all-wheel-drive.svg";
import Gear from "@/assets/icons/detailPage/gear.svg";
import Dors from "@/assets/icons/detailPage/dors.svg";
import SpeedMeter from "@/assets/icons/detailPage/speed-meter.svg";
import Seats from "@/assets/icons/detailPage/cars-seats.svg";
import Engine from "@/assets/icons/detailPage/engine.svg";
import Horsepower from "@/assets/icons/detailPage/horse-power.svg";

const VehicleDetails = (props: any) => {
  const [smallScreen, setSmallScreen] = useState(false);

  const specs = props.car?.specs;

  useEffect(() => {
    setSmallScreen(window.innerWidth < 640);

    const handleResize = () => {
      setSmallScreen(window.innerWidth < 640);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className='w-full h-max '>
      <h3 className='text-[22px] font-medium mb-4'>Vehicle details</h3>

      <div className={`w-full ${smallScreen ? "grid grid-cols-2 gap-x-4" : "flex flex-wrap h-max"}`}>
        {specs?.["stock-number"] ? (
          <div className='details:flex items-center w-max h-max md:mb-[35px] mb-4  details:order-1 order-1 hidden '>
            <div className='w-6 h-[20px] mr-2 flex'>
              <div className='h-full w-[2px] ml-[2px] bg-white'></div>
              <div className='h-full w-[4px] ml-[2px] bg-white'></div>
              <div className='h-full w-[2px] ml-[2px] bg-white'></div>
              <div className='h-full w-[2px] ml-[2px] bg-white'></div>
              <div className='h-full w-[4px] ml-[2px] bg-white'></div>
            </div>
            <span className='font-medium text-[16px] details:w-[210px] w-[150px] '>
              {specs?.["stock-number"]}
            </span>
          </div>
        ) : (
          null
        )}
        {specs?.transmission ? (
          <div className='flex items-center w-max h-max md:mb-[35px] mb-4  details:order-2 order-3'>
            <div className='w-6 h-6  mr-2'>
              <Gear />
            </div>
            <span className='font-medium text-[16px] details:w-[210px] w-[150px] '>
              {specs?.transmission}
            </span>
          </div>
        ) : (
          null
        )}
        {specs?.doors ? (
          <div className='flex items-center w-max h-max md:mb-[35px] mb-4  details:order-3 order-7'>
            <div className='w-6 h-6  mr-2'>
              <Dors />
            </div>
            <span className='font-medium text-[16px] details:w-[134px] w-[150px]'>
              {specs?.doors}
            </span>
          </div>
        ) : (
          null
        )}
        {specs?.kilometres ? (
          <div className='flex items-center w-max h-max md:mb-[35px] mb-4  details:order-4 order-2'>
            <div className='w-6 h-6  mr-2'>
              <SpeedMeter />
            </div>
            <span className='font-medium text-[16px] details:w-[210px] w-[150px] '>
              {Number(specs?.kilometres).toLocaleString()} KM
            </span>
          </div>
        ) : (
          null
        )}
        {specs?.drivetrain ? (
          <div className='flex items-center w-max h-max md:mb-[35px] mb-4  details:order-5 order-5'>
            <div className='w-6 h-6  mr-2'>
              <AllWheelDrive />
            </div>
            <span className='font-medium text-[16px] details:w-[210px] w-[150px] '>
              {specs?.drivetrain}
            </span>
          </div>
        ) : (
          null
        )}
        {specs?.passengers ? (
          <div className='flex items-center w-max h-max md:mb-[35px] mb-4 details:order-6 order-8'>
            <div className='w-6 h-6  mr-2'>
              <Seats />
            </div>
            <span className='font-medium text-[16px] details:w-[134px] w-[150px]'>
              {specs?.passengers}
            </span>
          </div>
        ) : (
          null
        )}
        {specs?.engine ? (
          <div className='flex items-center w-max h-max md:mb-[35px] mb-4 details:order-7 order-4'>
            <div className='w-6 h-6  mr-2'>
              <Engine />
            </div>
            <span className='font-medium text-[16px] details:w-[210px] w-[150px] '>
              {specs?.engine}
            </span>
          </div>
        ) : (
          null
        )}
        <div className='flex items-center w-max h-max md:mb-[35px] mb-4 details:order-8 order-6'>
          <div className='w-6 h-6  mr-2'>
            <Horsepower />
          </div>
          <span className='font-medium text-[16px] details:w-[210px] w-[150px] '>
            1000 RPM
          </span>
        </div>{" "}
      </div>
      <button
        className='rounded-[11px] w-[156px] h-[48px] border-2 border-instaGray font-medium text-[14px]'
        onClick={() => {
          props.setStateOfModal({
            state: true,
            modalType: "modalDetails",
          });
        }}
      >
        View more details
      </button>
    </div>
  );
};

export default VehicleDetails;
