import Close from "@/assets/icons/landingPage/close.svg";
import UrlIcon from "@/assets/icons/detailPage/urlicon.svg";
import CarArrowRight from "@/assets/icons/listingPage/carArrowRight.svg";
import { useEffect } from "react";

const ConditionModal = ({ setStateOfModal, car }: any) => {
  useEffect(() => {
    document.body.style.overflowY = "hidden"; // Disable body scroll
    document.getElementById("conditionModal").style.overflowY = "auto"; // Enable
    return () => {
      document.body.style.overflowY = "auto"; // Re-enable body scroll on unmount
    };
  }, []);
  return (
    <>
      <div
        id='conditionModal'
        className='details:w-[864px] w-full details:h-max h-full bg-primary details:rounded-[11px] z-50 details:pt-[32px] details:pb-[45px] details:overflow-hidden  px-[24.5px] shadow-[0px_6px_25px_0px_rgba(0,0,0,.16)] text-white border border-[#29292E]'
      >
        <div className='w-full h-max '>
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
          <h3 className='details:mt-6 text-[22px]  mb-[24px]'>
            View CARFAX history report
          </h3>

          <p className='details:h-max w-full h-[100px] whitespace-normal text-[16px]'>
            CARFAX Vehicle History Reports provide unbiased information about a
            vehicle's history. Click below to get your free CARFAX Vehicle
            History Report.
          </p>

          <a
            href={car?.carfax}
            target='_blank'
            className='w-full h-max flex items-center details:mt-[24px]'
          >
            <span className='text-[16px] underline mr-[5px] font-normal'>
              View CARFAX Vehicle History Report
            </span>
            <UrlIcon />
          </a>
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

export default ConditionModal;
