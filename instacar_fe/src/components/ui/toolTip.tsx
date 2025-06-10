import React from "react";
import "@/styles/common/tooltip.css";
import Belowmarket from "@/assets/icons/listingPage/belowmarket.svg";
import Link from "next/link";

const ToolTip = (props: any) => {
  let priceDesc: string = props.priceDesc;
  return (
    <div className='relative overflow-visible  toolTipImage w-4 h-4 mb-[2px]'>
      <div className='absolute toolTip  bottom-6 -ml-[14px]'>
        <div className='relative w-full h-full '>
          <div className='arrowToolTip'></div>
          <div className=' h-6 center px-3 rounded-full gradientToolTip  '>
            <h3 className='text-white text-[12px] whitespace-nowrap'>
              {priceDesc}
            </h3>
          </div>
        </div>
      </div>
      <div className='belowIcon'>
        <Belowmarket className='ml-1 w-4 h-4' />
      </div>
    </div>
  );
};

export default ToolTip;
