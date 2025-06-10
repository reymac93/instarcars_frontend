import Close from "@/assets/icons/landingPage/close.svg";
import CarArrowRight from "@/assets/icons/listingPage/carArrowRight.svg";
import { useEffect } from "react";

const NoteModal = ({ setStateOfModal, car }: any) => {
  useEffect(() => {
    document.body.style.overflowY = "hidden"; // Disable body scroll
    document.getElementById("noteModal").style.overflowY = "auto"; // Enable modal scroll

    return () => {
      document.body.style.overflowY = "auto"; // Re-enable body scroll on unmount
    };
  }, []);
  return (
    <>
      <div
        id='noteModal'
        className='details:w-[893px] w-full details:h-max h-full bg-primary details:rounded-[11px] z-50 details:py-[32px] details:overflow-hidden overflow-y-auto  px-[24.5px] shadow-[0px_6px_25px_0px_rgba(0,0,0,.16)] text-white border border-[#29292E]'
      >
        <button
          onClick={() => {
            setStateOfModal({
              state: false,
              modalType: "",
            });
          }}
          className='w-4 h-4  details:mt-0 mt-[25px] details:mb-0 mb-[22px] '
        >
          {window.innerWidth < 600 ? (
            <CarArrowRight className='details:w-3  w-4 rotate-180' />
          ) : (
            <Close className='details:w-3  w-4 ' />
          )}
        </button>
        <h3 className='details:mt-6 text-[22px]  '>
          Seller’s notes about this car
        </h3>
        <p className='w-full h-max mt-[24px] leading-[25px] whitespace-normal details:mb-0 mb-6'>
          {car?.desc}
        </p>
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

export default NoteModal;
