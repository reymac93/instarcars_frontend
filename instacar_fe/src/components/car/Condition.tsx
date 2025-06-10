import "@/styles/detailed/condition.css";
import { useEffect, useState, useRef } from "react";
const Condition = (props: any) => {
  const [distance, setDistance] = useState<number>(0);
  const [milage, setMilage] = useState("");
  const [percent, setPercent] = useState<any>();
  let counter: number = 0;
  const line: any = useRef();
  const hover: any = useRef();
  const gradientBox: any = useRef();

  const averageKm: number = 20000;
  useEffect(() => {
    setDistance(props.car.specs?.kilometres);
    setPercent(Math.round((distance / (averageKm * 2)) * 100));
    setCndition();
  });
  function setCndition() {
    if (isNaN(percent) != true) {
      try {
        if (percent <= 34) {
          setMilage("low");
        } else if (percent <= 66) {
          setMilage("average");
        } else {
          setMilage("high");
        }
      } catch (err) {}
    }
  }
  function isInViewport(condition: any) {
    const lineCurrent = line.current;
    const hoverCurrent = hover.current;
    const conditionCurr = condition.current;
    if (counter == 0) {
      try {
        if (
          conditionCurr.getBoundingClientRect().top + 50 <
          window.innerHeight
        ) {
          if (isNaN(percent) != true) {
            counter = 1;

            if (percent < 99) {
              lineCurrent.style.left = `${percent}%`;
              hoverCurrent.style.left = `${percent}%`;
            } else {
              lineCurrent.style.left = `98%`;
              hoverCurrent.style.left = `100%`;
            }
          }
        }
      } catch (err) {}
    }
  }
  addEventListener("scroll", () => {
    isInViewport(gradientBox);
  });

  return (
    <div className='w-full h-max'>
      <h3 className='text-[22px] details:mb-0 mb-4 font-medium'>
        Condition analysis
      </h3>
      <div className='w-full flex  h-max flex-col items-center'>
        {distance >= 0 ? (
          <h1 className='font-bold text-[22px] tracking-normal details:mt-[27px]'>
            {distance.toLocaleString()} KM
          </h1>
        ) : (
          <h1></h1>
        )}
        <span className='my-2 font-regular text-[16px]'>
          This vehicle has a {milage} mileage at:
        </span>
        <div className='w-full h-[38px] flex justify-between items-center  relative'>
          <div
            ref={line}
            className='h-full w-1 absolute bg-[#fff] z-10 conditionLine'
          ></div>

          <div className='details:w-[654px] w-full h-6 rounded-[11px] bg-[#e3eaed] overflow-hidden relative '>
            <div
              ref={hover}
              className='w-full bg-[#e3eaed] h-full absolute conditionHover left-10'
            ></div>
            <div
              ref={gradientBox}
              className={
                " h-6 w-full bg-gradient-to-r from-[#3FFF73] via-[#FFDB3A] to-[#E5405E] "
              }
            ></div>
          </div>
        </div>

        <div className='w-full h-[20px] mt-[6px] flex justify-between items-center relative'>
          <span className='w-[213px] text-center font-medium text-[14px]'>
            Low
          </span>
          <span className='w-[213px] text-center font-medium text-[14px]'>
            Average
          </span>
          <span className='w-[213px] text-center font-medium text-[14px]'>
            High
          </span>
        </div>
        <span className='font-[14px] mt-[9px] mb-[28px] '>
          Average km based on {averageKm.toLocaleString()} km/year
        </span>
      </div>
      {props.car.carfax ? (
        <button
          className='rounded-[11px] w-[216px] h-[48px] border-2 border-instaGray font-medium text-[14px]'
          onClick={() => {
            props.setStateOfModal({
              state: true,
              modalType: "modalCondition",
            });
          }}
        >
          View CARFAX history report
        </button>
      ) : (
        <></>
      )}
    </div>
  );
};

export default Condition;
