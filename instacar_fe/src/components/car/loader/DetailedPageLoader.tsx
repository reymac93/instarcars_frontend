import React from "react";
import CalendarLoader from "./CalendarLoader";

const DetailedLoader = () => {
  return (
    <div className='w-full h-max flex flex-col items-center animate-pulse '>
      <div className='w-full md:h-[469px] h-[393px] md:mt-[36px] gradientGrey'></div>
      <div className='md:w-[1120px] w-[374px] h-max flex md:flex-row flex-col md:justify-between items-start md:mt-[49px]'>
        {/* mobile */}
        <div className='w-[215px] h-[23px] gradientGrey rounded-full mt-[35px] md:hidden'></div>
        <div className='w-[195px] h-[14px] gradientGrey rounded-full mt-[13px] md:hidden'></div>
        <div className='w-full h-[1px] bg-[#000] mt-[20px] md:hidden'></div>
        <div className='w-[82px] h-[23px] rounded-full gradientGrey mt-[28px] md:hidden '></div>
        <div className='w-full h-[14px] flex mt-[11px] md:hidden'>
          <div className='w-[135px] h-full rounded-[10px] gradientGrey  '></div>
          <div className='w-[17px] h-full ml-[3px] rounded-[10px] gradientGrey  '></div>
        </div>
        <div className='w-full h-[1px] bg-[#000] mt-[25px] md:hidden'></div>
        <div className='w-[162px] h-[23px] rounded-full mt-[29px] gradientGrey md:hidden'></div>
        <div className='w-full h-max flex mt-[21px] md:hidden'>
          <div className='w-[185px] h-mam flex flex-col items-start'>
            <div className='w-max h-[20px] flex items-center'>
              <div className='w-[24px] h-full  gradientGrey rounded-[10px]'></div>
              <div className='w-[84px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[40px]'>
              <div className='w-[24px] h-full  gradientGrey rounded-[10px]'></div>
              <div className='w-[115px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[40px]'>
              <div className='w-[24px] h-full  gradientGrey rounded-[10px]'></div>
              <div className='w-[95px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[3px]'>
              <div className='w-[24px] h-full '></div>
              <div className='w-[35px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[30px]'>
              <div className='w-[24px] h-full gradientGrey rounded-[10px] '></div>
              <div className='w-[35px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
          </div>
          <div className='w-max h-mam flex flex-col items-start'>
            <div className='w-max h-[20px] flex items-center'>
              <div className='w-[24px] h-full  gradientGrey rounded-[10px]'></div>
              <div className='w-[84px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[40px]'>
              <div className='w-[24px] h-full  gradientGrey rounded-[10px]'></div>
              <div className='w-[39px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[40px]'>
              <div className='w-[24px] h-full  gradientGrey rounded-[10px]'></div>
              <div className='w-[131px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[3px]'></div>
            <div className='w-max h-[20px] flex items-center mt-[30px]'>
              <div className='w-[24px] h-full gradientGrey rounded-[10px] '></div>
              <div className='w-[21px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
          </div>
        </div>
        <div className='w-full h-[48px] border border-[#000] flex justify-center items-center mt-[43px] md:hidden'>
          <div className='w-[131px] h-[14px] rounded-[10px] gradientGrey '></div>
        </div>
        <div className='w-full h-[1px] bg-[#000] mt-[24px] md:hidden'></div>
        <div className='w-[162px] h-[23px] rounded-full mt-[29px] gradientGrey md:hidden'></div>
        <div className='w-full h-max flex mt-[21px] md:hidden'>
          <div className='w-[185px] h-mam flex flex-col items-start'>
            <div className='w-max h-[20px] flex items-center'>
              <div className='w-[24px] h-full  gradientGrey rounded-[10px]'></div>
              <div className='w-[95px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[3px]'>
              <div className='w-[24px] h-full '></div>
              <div className='w-[35px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[30px]'>
              <div className='w-[24px] h-full  gradientGrey rounded-[10px]'></div>
              <div className='w-[95px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[40px]'>
              <div className='w-[24px] h-full  gradientGrey rounded-[10px]'></div>
              <div className='w-[127px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[3px]'>
              <div className='w-[24px] h-full '></div>
              <div className='w-[108px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[30px]'>
              <div className='w-[24px] h-full gradientGrey rounded-[10px] '></div>
              <div className='w-[95px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[3px]'>
              <div className='w-[24px] h-full  '></div>
              <div className='w-[35px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
          </div>
          <div className='w-max h-mam flex flex-col items-start'>
            <div className='w-max h-[20px] flex items-center'>
              <div className='w-[24px] h-full  gradientGrey rounded-[10px]'></div>
              <div className='w-[84px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[40px]'>
              <div className='w-[24px] h-full  gradientGrey rounded-[10px]'></div>
              <div className='w-[39px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[40px]'>
              <div className='w-[24px] h-full  gradientGrey rounded-[10px]'></div>
              <div className='w-[131px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
            <div className='w-max h-[20px] flex items-center mt-[3px]'></div>
            <div className='w-max h-[20px] flex items-center mt-[30px]'>
              <div className='w-[24px] h-full gradientGrey rounded-[10px] '></div>
              <div className='w-[21px] h-[14px] ml-[8px] gradientGrey rounded-[10px]'></div>
            </div>
          </div>
        </div>
        <div className='w-full h-[48px] border border-[#000] flex justify-center items-center mt-[43px] md:hidden'>
          <div className='w-[131px] h-[14px] rounded-[10px] gradientGrey '></div>
        </div>
        <div className='w-full h-[1px] bg-[#000] mt-[24px] md:hidden mb-[20px]'></div>
        {/* desktop */}
        <div className='w-[657px] h-max md:flex hidden flex-col '>
          <div className='w-[162px] h-[22px] rounded-[50px] gradientGrey mt-[10px]'></div>
          <div className='w-full h-[19px] flex mt-[25px]'>
            <div className='w-[24px] h-full rounded-[4px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
            <div className='w-[24px] h-full rounded-[4px] ml-[44px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
            <div className='w-[24px] h-full rounded-[4px] ml-[44px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
          </div>
          <div className='w-full h-[19px] flex mt-[39px]'>
            <div className='w-[24px] h-full rounded-[4px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
            <div className='w-[24px] h-full rounded-[4px] ml-[44px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
            <div className='w-[24px] h-full rounded-[4px] ml-[44px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
          </div>
          <div className='w-full h-[19px] flex mt-[39px]'>
            <div className='w-[24px] h-full rounded-[4px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
            <div className='w-[24px] h-full rounded-[4px] ml-[44px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
            <div className='w-[24px] h-full rounded-[4px] ml-[44px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
          </div>
          <div className='w-[154px] h-[46px] rounded-[12px] border border-[#E9E9E9] flex justify-center items-center mt-[35px]'>
            <div className='w-[127px] h-[19px] rounded-[50px] gradientGrey'></div>
          </div>
          <div className='w-full h-[1px] bg-[#B8CAD1] mt-[26px]'></div>
          <div className='w-[162px] h-[22px] rounded-[50px] gradientGrey mt-[31px]'></div>
          <div className='w-full h-[19px] flex mt-[25px]'>
            <div className='w-[24px] h-full rounded-[4px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
            <div className='w-[24px] h-full rounded-[4px] ml-[44px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
            <div className='w-[24px] h-full rounded-[4px] ml-[44px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
          </div>
          <div className='w-full h-[19px] flex mt-[39px]'>
            <div className='w-[24px] h-full rounded-[4px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
            <div className='w-[24px] h-full rounded-[4px] ml-[44px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
            <div className='w-[24px] h-full rounded-[4px] ml-[44px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
          </div>
          <div className='w-full h-[19px] flex mt-[39px]'>
            <div className='w-[24px] h-full rounded-[4px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
            <div className='w-[24px] h-full rounded-[4px] ml-[44px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
            <div className='w-[24px] h-full rounded-[4px] ml-[44px] gradientGrey'></div>
            <div className='w-[172px] h-full rounded-[4px] ml-[9px] gradientGrey'></div>
          </div>
          <div className='w-[154px] h-[46px] rounded-[12px] border border-[#E9E9E9] flex justify-center items-center mt-[35px]'>
            <div className='w-[127px] h-[19px] rounded-[50px] gradientGrey'></div>
          </div>
          <div className='w-full h-[1px] bg-[#B8CAD1] mt-[31px]'></div>
          <div className='w-[205px] h-[22px] mt-[32px] gradientGrey rounded-[50px]'></div>
          <div className='w-full h-max flex flex-col items-center mt-[45px]'>
            <div className='w-[111px] h-[22px] rounded-[50px] gradientGrey'></div>
            <div className='w-[271px] h-[22px] gradientGrey rounded-[50px] mt-[13px]'></div>
            <div className='w-[654px] h-[22px] gradientGrey rounded-[50px] mt-[23px]'></div>
            <div className='w-full h-[22px] mt-[16px] flex'>
              <div className='w-[79px] h-full rounded-[50px] gradientGrey ml-[67px]'></div>
              <div className='w-[79px] h-full rounded-[50px] gradientGrey ml-[144px]'></div>
              <div className='w-[79px] h-full rounded-[50px] gradientGrey ml-[144px] '></div>
            </div>
            <div className='w-[266px] h-[16px] gradientGrey mt-[13px]'></div>
          </div>
          <div className='w-[216px] h-[48px] mt-[24px] rounded-[12px] border border-[#E9E9E9] flex justify-center items-center'>
            <div className='w-[187px] h-[19px] rounded-[50px] gradientGrey'></div>
          </div>
          <div className='w-full h-[1px] bg-[#B8CAD1] mt-[32px]'></div>
          <div className='w-[220px] h-[22px] rounded-[50px] gradientGrey mt-[32px]'></div>
          <div className='w-full h-max flex justify-between mt-[32px] '>
            <div className='w-[255px] h-max flex flex-col'>
              <div className='w-full h-[70px] border border-[#EEEEEE] rounded-[12px] flex flex-col pt-[19px] pl-[14px]'>
                <div className='w-[72px] h-[10px] gradientGrey rounded-[12px]'></div>
                <div className='w-[72px] h-[15px] gradientGrey rounded-[12px] mt-[10px]'></div>
              </div>
              <div className='w-full h-[70px] border border-[#EEEEEE] rounded-[12px] flex flex-col pt-[19px] pl-[14px] mt-[15px]'>
                <div className='w-[72px] h-[10px] gradientGrey rounded-[12px]'></div>
                <div className='w-[72px] h-[15px] gradientGrey rounded-[12px] mt-[10px]'></div>
              </div>
              <div className='w-full h-[70px] border border-[#EEEEEE] rounded-[12px] flex flex-col pt-[19px] pl-[14px] mt-[15px]'>
                <div className='w-[72px] h-[10px] gradientGrey rounded-[12px]'></div>
                <div className='w-[72px] h-[15px] gradientGrey rounded-[12px] mt-[10px]'></div>
              </div>
              <div className='w-full h-[70px] border border-[#EEEEEE] rounded-[12px] flex  justify-between pt-[19px] px-[14px] mt-[15px]'>
                <div className='w-[72px] h-max flex flex-col'>
                  <div className='w-[72px] h-[10px] gradientGrey rounded-[12px]'></div>
                  <div className='w-[72px] h-[15px] gradientGrey rounded-[12px] mt-[10px]'></div>
                </div>
                <div className='w-[17px] h-[10px] rounded-[4px] gradientGrey mt-[10px]'></div>
              </div>
              <div className='w-full h-[70px] border border-[#EEEEEE] rounded-[12px] flex justify-between pt-[19px] px-[14px] mt-[15px]'>
                <div className='w-[72px] h-max flex flex-col'>
                  <div className='w-[72px] h-[10px] gradientGrey rounded-[12px]'></div>
                  <div className='w-[72px] h-[15px] gradientGrey rounded-[12px] mt-[10px]'></div>
                </div>
                <div className='w-[17px] h-[10px] rounded-[4px] gradientGrey mt-[10px]'></div>
              </div>
            </div>
            <div className='w-[375px] h-[500px] rounded-[12px] border border-[#EFEFEF] flex flex-col items-center px-[18px]'>
              <div className='w-[177px] h-[22px] mt-[17px] rounded-[50px] gradientGrey'></div>
              <div className='w-full h-[16px] mt-[10px] rounded-[50px] gradientGrey'></div>
              <div className='w-full h-[16px] flex justify-between mt-[24px]'>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
              </div>
              <div className='w-full h-[16px] flex justify-between mt-[24px]'>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
              </div>
              <div className='w-full h-[16px] flex justify-between mt-[24px]'>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
              </div>
              <div className='w-full h-[16px] flex justify-between mt-[24px]'>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
              </div>
              <div className='w-full h-[16px] flex justify-between mt-[10px]'>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
              </div>
              <div className='w-full h-[16px] flex justify-between mt-[24px]'>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
              </div>
              <div className='w-full h-[1px] bg-[#B8CAD1] mt-[18px]'></div>
              <div className='w-full h-[16px] flex justify-between mt-[18px]'>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
              </div>
              <div className='w-full h-[16px] flex justify-between mt-[22px]'>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
              </div>
              <div className='w-full h-[16px] flex justify-between mt-[22px]'>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
              </div>
              <div className='w-full h-[16px] flex justify-start mt-[10px]'>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
              </div>
              <div className='w-full h-[16px] flex justify-between mt-[22px]'>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
                <div className='w-[153.5px] h-[16px] gradientGrey rounded-full'></div>
              </div>
            </div>
          </div>
          <div className='w-[634px] h-[10px] rounded-full gradientGrey mt-[21px] '></div>
          <div className='w-[617px] h-[10px] rounded-full gradientGrey mt-[4px] '></div>
          <div className='w-[212px] h-[10px] rounded-full gradientGrey mt-[7px] '></div>
          <div className='w-full h-[1px] bg-[#B8CAD1] mt-[41px]'></div>
          <div className='w-[305px] h-[22px] rounded-full gradientGrey mt-[35px]'></div>
          <div className='w-full h-[73px] flex mt-[26px]'>
            <div className='w-[119px] h-[37px] rounded-full gradientGrey'></div>
            <div className='w-max h-[37px] rounded-full flex flex-col items-start ml-[30px]'>
              <div className='w-[195px] h-[13px] rounded-full gradientGrey'></div>
              <div className='w-max h-[13px] rounded-full flex mt-[11px]'>
                <div className='w-[12px] h-[13px] rounded-full gradientGrey'></div>
                <div className='w-[261px] h-[13px] ml-[4px] rounded-full gradientGrey'></div>
              </div>
            </div>
          </div>
          <div className='w-max h-max flex flex-col justify-start relative'>
            <div className='w-[624px] h-[13px] rounded-full gradientGrey'></div>
            <div className='w-[624px] h-[13px] rounded-full gradientGrey mt-[11px]'></div>
            <div className='w-[624px] h-[13px] rounded-full gradientGrey mt-[11px]'></div>
            <div className='w-[624px] h-[13px] rounded-full gradientGrey mt-[11px] mb-[10px]'></div>
            <div className='w-full h-[50px] bg-gradient-to-t from-white to-transparent absolute bottom-0'></div>
          </div>
          <div className='w-full h-[13px] flex mt-[10px] mb-[182px]'>
            <div className='w-[80px] h-[13px] gradientGrey rounded-full'></div>
            <div className='w-[12px] h-[13px] gradientGrey rounded-full ml-[3px]'></div>
          </div>
        </div>
        <CalendarLoader />
        {/* mobile after calendar */}
        <div className='w-full h-[1px] bg-[#000] mt-[24px] md:hidden '></div>
        <div className='w-full h-max flex flex-col items-center md:hidden'>
          <div className='w-[204px] h-[23px] mt-[30px] rounded-full gradientGrey'></div>
          <div className='w-[114px] h-[19px] rounded-full gradientGrey mt-[22px]'></div>
          <div className='w-[267px] h-[12px] rounded-[10px] gradientGrey mt-[22px]'></div>
          <div className='w-[374px] h-[23px] rounded-[10px] gradientGrey mt-[23px]'></div>
          <div className='w-[374px] h-[13px] flex mt-[16px]'>
            <div className='w-[43px] h-full ml-[35px] rounded-full gradientGrey'></div>
            <div className='w-[61px] h-full ml-[69px] rounded-full gradientGrey'></div>
            <div className='w-[61px] h-full ml-[69px] rounded-full gradientGrey'></div>
          </div>
          <div className='w-[267px] h-[12px] rounded-[10px] gradientGrey mt-[25px] gradientGrey'></div>
        </div>
        <div className='w-full h-[48px] border border-[#000] flex justify-center items-center mt-[23px] md:hidden'>
          <div className='w-[131px] h-[14px] rounded-[10px] gradientGrey '></div>
        </div>
        <div className='w-full h-[1px] bg-[#000] mt-[22px] md:hidden '></div>
        <div className='w-[204px] h-[23px] mt-[30px] rounded-[10px] gradientGrey md:hidden'></div>
        <div className='w-full h-[57px] flex mt-[25px] md:hidden'>
          <div className='w-[119px] h-full rounded-[10px] gradientGrey'></div>
          <div className='w-full h-full flex flex-col items-start ml-[20px] '>
            <div className='w-[165px] h-[12px] rounded-full gradientGrey'></div>
            <div className='w-full h-[12px] flex mt-[12px]'>
              <div className='w-[12px] h-full rounded-full gradientGrey'></div>
              <div className='w-[177px] h-full ml-[4px] rounded-full gradientGrey'></div>
            </div>
            <div className='w-[84px] h-[12px] ml-[15px] gradientGrey mt-[9px]'></div>
          </div>
        </div>
        <div className='w-full h-[12px] rounded-[10px] gradientGrey mt-[29px] md:hidden'></div>
        <div className='w-full h-[12px] rounded-[10px] gradientGrey mt-[13px] md:hidden'></div>
        <div className='w-full h-[12px] rounded-[10px] gradientGrey mt-[13px] md:hidden'></div>
        <div className='w-full h-[12px] rounded-[10px] gradientGrey mt-[13px] md:hidden'></div>
        <div className='w-full h-[12px] rounded-[10px] gradientGrey mt-[13px] md:hidden'></div>
        <div className='w-full h-[12px] rounded-[10px] gradientGrey mt-[13px] md:hidden'></div>
        <div className='w-[325px] h-[12px] rounded-[10px] gradientGrey mt-[13px] md:hidden'></div>
        <div className='w-[161px] h-[12px] rounded-[10px] gradientGrey mt-[13px] md:hidden'></div>
        <div className='w-full h-[23px] flex mt-[24px] md:hidden'>
          <div className='w-[81px] h-[23px] rounded-[10px] gradientGrey'></div>
          <div className='w-[23px] h-[23px] rounded-[10px] gradientGrey ml-[3px] '></div>
        </div>
        <div className='w-full h-[1px] bg-[#000] mt-[19px] md:hidden'></div>
        <div className='w-[219px] h-[23px] rounded-[10px] gradientGrey mt-[31px]'></div>
        <div className='w-full h-[70px] border border-[#E9E9E9] rounded-[12px] flex flex-col items-start px-[14px] pt-[17px] mt-[15px] md:hidden'>
          <div className='w-[213px] h-[15px] rounded-[10px] gradientGrey'></div>
          <div className='w-[72px] h-[15px] rounded-[10px] mt-[11px] gradientGrey'></div>
        </div>
        <div className='w-full h-[70px] border border-[#E9E9E9] rounded-[12px] flex flex-col items-start px-[14px] pt-[17px] mt-[15px] md:hidden'>
          <div className='w-[213px] h-[15px] rounded-[10px] gradientGrey'></div>
          <div className='w-[72px] h-[15px] rounded-[10px] mt-[11px] gradientGrey'></div>
        </div>
        <div className='w-full h-[70px] border border-[#E9E9E9] rounded-[12px] flex flex-col items-start px-[14px] pt-[17px] mt-[15px] md:hidden'>
          <div className='w-[213px] h-[15px] rounded-[10px] gradientGrey'></div>
          <div className='w-[72px] h-[15px] rounded-[10px] mt-[11px] gradientGrey'></div>
        </div>
        <div className='w-full h-[70px] border border-[#E9E9E9] rounded-[12px] flex pl-[14px] pt-[17px] mt-[15px] md:hidden'>
          <div className='w-max h-max flex-col'>
            <div className='w-[109px] h-[15px] rounded-[10px] gradientGrey'></div>
            <div className='w-[72px] h-[15px] rounded-[10px] mt-[11px] gradientGrey'></div>
          </div>
          <div className='w-[16px] h-[16px] gradientGrey ml-[200px] rounded-full mt-[13px]'></div>
        </div>
        <div className='w-full h-[70px] border border-[#E9E9E9] rounded-[12px] flex pl-[14px] pt-[17px] mt-[15px] md:hidden'>
          <div className='w-max h-max flex-col'>
            <div className='w-[109px] h-[15px] rounded-[10px] gradientGrey'></div>
            <div className='w-[72px] h-[15px] rounded-[10px] mt-[11px] gradientGrey'></div>
          </div>
          <div className='w-[16px] h-[16px] gradientGrey ml-[200px] rounded-full mt-[13px]'></div>
        </div>
        <div className='w-[372px] h-[109px] flex flex-col items-center mt-[14px] border border-[#E9E9E9] rounded-[12px] md:hidden'>
          <div className='w-[177px] h-[25px] gradientGrey rounded-[10px] mt-[18px]'></div>
          <div className='w-[335px] h-[14px] mt-[10px] rounded-[10px] gradientGrey'></div>
          <div className='w-max h-[15px] mt-[7px] flex '>
            <div className='w-[159px] h-[14px] rounded-[12px] gradientGrey'></div>
            <div className='w-[16px] h-[16px] gradientGrey ml-[3px] rounded-[12px] '></div>
          </div>
        </div>
        <div className='w-[351px] h-[12px] gradientGrey rounded-[10px] mt-[15px] md:hidden'></div>
        <div className='w-[351px] h-[12px] gradientGrey rounded-[10px] mt-[4px] md:hidden'></div>
        <div className='w-[374px] h-[12px] gradientGrey rounded-[10px] mt-[4px] md:hidden'></div>
        <div className='w-[351px] h-[12px] gradientGrey rounded-[10px] mt-[4px] md:hidden'></div>
        <div className='w-[74px] h-[12px] gradientGrey rounded-[10px] mt-[4px] mb-[124px] md:hidden'></div>
      </div>
      <div className='w-full h-[77px] fixed bottom-0  bg-white shadow-modalShadow flex items-center px-[25px] justify-between z-40 md:hidden'>
        <div className='w-[181px] h-[14px] gradientGrey rounded-[12px]'></div>
        <div className='w-[158px] h-[51px] gradientGrey rounded-[25px] '></div>
      </div>
    </div>
  );
};

export default DetailedLoader;
