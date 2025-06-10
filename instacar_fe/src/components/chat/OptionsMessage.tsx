import { ScreenWidths } from "@/lib/consts";
import { useEffect, useState } from "react";

const OptionsMessage = ({
  options = [],
  car,
  onClick,
  showOptionsMessage,
}: {
  options: string[];
  car?: any;
  onClick: (option: string, car: any) => void;
  showOptionsMessage: boolean;
}) => {
  const [isClientMobile, setIsClientMobile] = useState<boolean>(false);

  useEffect(() => {
    setInitialValues();

    const handleResize = () => {
      setInitialValues();
    };

    window.addEventListener("resize", handleResize);
  
    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const setInitialValues = () => {
    setIsClientMobile(false);
    if (window.innerWidth < ScreenWidths.Tablet) {
      setIsClientMobile(true);
    }
  };

  return (
    showOptionsMessage && (
      <div
        className={
          "mt-10 mb-[14px] h-[55px] details:mt-14 details:mb-12 options-slider-container w-[100vw] lg:w-full"
        }
        style={{ 
          display: showOptionsMessage ? "flex" : "none",
          marginLeft: isClientMobile ? `-5vw` : 'unset',
          marginRight: isClientMobile ? `-5vw` : 'unset' 
        }}
      >
        <div 
          className='flex w-fit gap-[12px] overflow-x-auto scrollbar-none'
          style={{ 
            paddingLeft: isClientMobile ? `5vw` : 'unset', 
            paddingRight: isClientMobile ? `5vw` : 'unset',
          }}
        >
          {options.map((option, i) => (
            <div
              key={option + i}
              className={
                "border-2 border-bot-chat-bubble h-[55px] w-fit p-4 cursor-pointer hover:bg-[#28282c] text-white rounded-[18px] flex items-center justify-center text-[15px]"
              }
              onClick={() => onClick(option, car)}
            >
              {option}
            </div>
          ))}
        </div>
      </div>
    )
  );
};

export default OptionsMessage;
