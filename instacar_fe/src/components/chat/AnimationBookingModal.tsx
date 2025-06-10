import { useEffect, useRef, useState } from "react";
import BookingModal from "../car/modals/BookingModal";
import { ScreenWidths } from "@/lib/consts";

const AnimationBookingModal = ({ show, setShowModal, bookCar, dateSelected }: any) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isPhone, setPhone] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      setPhone(window.innerWidth < ScreenWidths.Mobile);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setShowModal(false);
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
          fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
          w-[90vw] md:w-fit z-50 flex flex-col border-transparent 
          transition-all duration-300 md:transition-none 
          ${isPhone ? "bg-primary shadow-[0px_-15px_24px_3px_#000000B2] rounded-[32px]" : "modal-border rounded-[16px]"} 
        `}
        // className={`
        //   fixed left-1/2 bottom-0 md:bottom-auto md:top-1/2 -translate-x-1/2 md:-translate-y-1/2
        //   w-full md:w-fit z-50 flex flex-col border-transparent h-max-[90vh] md:h-h-max-full 
        //   transition-all duration-300 md:transition-none 
        //   ${show ? "translate-y-0 opacity-100" : "translate-y-[100%] opacity-0 md:translate-y-0"} 
        //   ${isPhone ? "bg-primary shadow-[0px_-15px_24px_3px_#000000B2] rounded-t-[32px]" : "modal-border rounded-t-[16px]"} 
        // `}
      >
        <BookingModal 
          setStateOfModal={({ state }) => setShowModal(state)} 
          id={bookCar?.id} 
          dateSelected={dateSelected} 
          isPhone={isPhone}
          className="bg-transparent border-none"
        />
      </div>
    </div>
  )
}

export default AnimationBookingModal;