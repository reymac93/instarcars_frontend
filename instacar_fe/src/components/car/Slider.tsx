import React, { useEffect, useRef, useState } from "react";
import Arrow from "@/assets/icons/listingPage/carArrowRight.svg";
import Gallery from "@/assets/icons/detailPage/gallary.svg";
import Link from "next/link";
import NoImageIcon from "@/assets/icons/listingPage/noImageIcon.svg";

const Slider = (props: any) => {
  useEffect(() => {
    const imagesCurr = images.current;
    imagesCurr.style.right = "0px";
  }, []);

  const images: any = useRef();
  const leftButton: any = useRef();
  const rightButton: any = useRef();
  let i: number = 3;

  function rightImages(): any {
    const imagesCurr = images.current;
    const leftButtonCurr = leftButton.current;
    const rightButtonCurr = rightButton.current;
    i++;
    if (i == props.car?.media?.images.length) {
      try {
        rightButtonCurr.classList.add("hidden");
      } catch {}
    }
    try {
      leftButtonCurr.classList.remove("hidden");
    } catch (error) {}
    let position: number = Number(imagesCurr.style.right.replace("px", ""));
    position += 489;
    imagesCurr.style.right = String(position + "px");
  }

  function leftImages(): any {
    const imagesCurr = images.current;
    const leftButtonCurr = leftButton.current;
    const rightButtonCurr = rightButton.current;
    i--;
    if (i == 3) {
      try {
        leftButtonCurr.classList.add("hidden");
      } catch {}
    }
    try {
      rightButtonCurr.classList.remove("hidden");
    } catch (error) {}
    let position: number = Number(imagesCurr.style.right.replace("px", ""));
    position -= 489;
    imagesCurr.style.right = String(position + "px");
  }

  return (
    <div className='sm:w-[372.7px] md:w-[581px] lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1455px] mx-auto h-[469px] details:flex hidden z-0 relative'>
      <div className='w-[1455px] h-[469px] absolute mx-auto flex overflow-hidden'>
        {/* car images */}
        <div ref={images} className='w-full h-[469px] absolute sliderDetailed'>
          {props.car.media?.images.length > 0 ? (
            <div className='w-max h-full bg-transparent relative flex gap-x-[14px]'>
              {props.car.media?.images.map((image: any, i: any) => {
                return (
                  <div
                    key={i}
                    className='w-[475px] h-full rounded-[11px] border border-transparent overflow-hidden center'
                  >
                    <img
                      src={image}
                      className='object-cover w-full h-full '
                    ></img>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className='w-full h-full  relative flex gap-x-[13px] '>
              <div className='bg-[#223135] w-[462px] h-full rounded-[11px] overflow-hidden  flex flex-col items-center'>
                <div className='w-full ml-[24px] flex h-max mt-[198px] mb-[16px] '>
                  <NoImageIcon className='mx-auto right-2 relative ' />
                </div>
                <span className='text-[14px] font-medium'>No image</span>
              </div>
              <div className='bg-[#223135] w-[462px] h-full rounded-[11px] overflow-hidden  flex flex-col items-center'>
                <div className='w-full ml-[24px] flex h-max mt-[198px] mb-[16px] '>
                  <NoImageIcon className='mx-auto right-2 relative ' />
                </div>
                <span className='text-[14px] font-medium'>No image</span>
              </div>
              <div className='bg-[#223135] w-[462px] h-full rounded-[11px] overflow-hidden  flex flex-col items-center'>
                <div className='w-full ml-[24px] flex h-max mt-[198px] mb-[16px] '>
                  <NoImageIcon className='mx-auto right-2 relative ' />
                </div>
                <span className='text-[14px] font-medium'>No image</span>
              </div>
            </div>
          )}
        </div>
        {/* Show all pictures button */}
        <Link
          className='w-fit absolute bottom-4 left-[calc(1120px-175px)] z-[55]'
          href={`/car/${props.car?._id}/images`}
        >
          <button
            style={{ background: "linear-gradient(180deg, rgba(18, 19, 23,.8) 0%, rgba(18, 19, 23, 0.8) 100%)" }}
            className='w-[175px] h-[48px] rounded-[11px] border-2 border-detailed-stroke flex  pl-[12px] ml-auto mr-0 items-center shadow-[0px_6px_10px_0px_rgba(0,0,0,.3)]  '
          >
            <Gallery className='' />
            <span className='font-medium text-[14px] ml-1'>
              Show all pictures
            </span>
          </button>
        </Link>
        {/* left and right arrow buttons */}
        {props.car.media?.images.length ? (
          <div className='w-[1120px] h-full flex flex-col pt-[200px] absolute z-[50]'>
            <div className='flex w-full h-max justify-between pl-[10px] mb-[167px]'>
              <button
                ref={leftButton}
                onClick={leftImages}
                className='w-9 h-9 rounded-full flex bg-primary justify-center items-center hidden shadow-[0px_3px_6px_0px_rgba(0,0,0,0.16)]'
              >
                <Arrow className='w-[14px] h-3 rotate-180'/>
              </button>
              <div className='w-full h-max flex justify-end'>
                <button
                  ref={rightButton}
                  onClick={rightImages}
                  className='w-9 h-9 rounded-full bg-primary flex justify-center items-center shadow-[0px_3px_6px_0px_rgba(0,0,0,0.16)]'
                >
                  <Arrow className='w-[14px] h-3' />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <></>
        )}
      </div>
      {/* full bleed bar */}
      <div
        className='w-[720px] 2xl:w-[calc(50vw-231px)] h-full left-[calc(952px+24px+2px)] absolute rounded-[11px] bg-[linear-gradient(90deg,rgba(0,0,0,0),rgba(11,12,14,0.68),rgba(18,19,23,0.8))] z-[40]'
      />
    </div>
  );
};

export default Slider;
