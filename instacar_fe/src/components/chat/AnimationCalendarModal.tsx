import React, { useEffect, useRef, useState } from "react";
import { Close } from "../ui/icons";
import Calendar from "../car/Calendar";
import { ScreenWidths } from "@/lib/consts";

const AnimationCalendarModal = ({
  show,
  car,
  dateSelected,
  setShowModal,
  setDateSelected,
  closeModal,
}: {
  show: boolean,
  car: any,
  dateSelected: number[];
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
  setDateSelected: (date: [number, number, number]) => void;
  closeModal: () => void;
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isPhone, setPhone] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      setPhone(window.innerWidth < ScreenWidths.Mobile);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        closeModal();
      }
    };

    handleResize();
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
  };
  }, []);

  useEffect(() => {
    if (show) {
      document.body.style.overflow = "hidden"; // Disable body scroll
    } else {
      document.body.style.overflowY = "auto"; // Re-enable body scroll on unmount
    }
  }, [show])

  const onClickBook = ({ state, modalType }) => {
    closeModal();
    setShowModal(state);
  };

  const CloseButton = () => {
    if (isPhone) return;
    
    return (
      <div className="absolute top-[8px] right-[12px]">
        <button
          onClick={() => closeModal()}
          className='focus:outline-none'
        >
          <Close className='h-[21px] w-[21px]' />
        </button>
      </div>
    );
  }

  const BoldLine = () => {
    if (!isPhone) return;
    return (
      <div className="absolute top-[10px] left-0 right-0 flex justify-center">
        <button 
          className="w-[101px] h-[5px] bg-[#27272B] rounded-full" 
          onClick={() => closeModal()}
        />
      </div>
    )
  }

  return (
    <div 
      className={`
        fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 
        ${show ? "opacity-100" : "opacity-0 pointer-events-none"}
      `}
    >
      <div
        ref={modalRef}
        className={`
          fixed left-1/2 bottom-0 md:bottom-auto md:top-1/2 -translate-x-1/2 md:-translate-y-1/2
          h-fit w-full md:w-[411px] pt-[32px] pb-[32px] details:pt-[24px] details:pb-0 px-[28px] details:px-0 
          z-50 flex flex-col border-transparent 
          transition-all duration-300 md:transition-none 
          ${show ? "translate-y-0 opacity-100" : "translate-y-[100%] opacity-0 md:translate-y-0"} 
          ${isPhone ? "bg-primary shadow-[0px_-15px_24px_3px_#000000B2] rounded-t-[32px]" : "modal-border rounded-t-[16px]"} 
        `}
      >
        <CloseButton />
        <BoldLine />
        <Calendar
          car={car}
          dateSelected={dateSelected}
          setDateSelected={setDateSelected}
          setStateOfModal={onClickBook}
          className="border-none"
        />
      </div>
    </div>
  );
};

export default AnimationCalendarModal;
