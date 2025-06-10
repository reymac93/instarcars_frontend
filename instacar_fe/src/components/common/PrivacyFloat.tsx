"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";

const PrivacyFloat = () => {
  const [isShown, setIsShown] = useState(false);
  useEffect(() => {
    const consent = Cookies.get("privacyConsent");
    if (!consent) {
      setIsShown(true);
    }
  }, []);
  const handleHide = () => {
    Cookies.set("privacyConsent", "true", { expires: 365 });

    setIsShown(false);
  };

  return (
    <div>
      {isShown && (
        <div
          className='fixed bottom-40  xl:bottom-20 left-1/2 h-[76px] w-[90%] max-w-[414px] sm:max-w-max  sm:w-[359px] -translate-x-1/2 md:w-[459px] xl:h-[83px] xl:w-[763px] z-30'
        >
          <div
            style={{
              borderColor: "#223135",
              background:
                "linear-gradient(to bottom, rgba(18, 19, 23, .1), rgba(18, 19, 23, .1), rgba(0, 0, 0, 0.1))",

              backdropFilter: "blur(50px)",
              WebkitBackdropFilter: "blur(50px)",
            }}
            className='flex flex-col xl:flex-row xl:items-center justify-between rounded-[12px] border p-[20px] gap-4 xl:gap-5 '
          >
            <div className='w-full  sm:mx-0  text-white  text-[15px] xl:w-[503px] xl:text-[18px]'>
              By using this website, you agree with our{" "}
              <Link href={"/privacy-policy"} className='underline'>
                privacy policy
              </Link>
              .
            </div>
            <div className='flex gap-4'>
              <button
                onClick={handleHide}
                className=' h-[43px] w-[90px] rounded-[10px] bg-white font-bold text-black text-[15px] leading-[22.5px]'
              >
                Agree
              </button>
              <button
                onClick={() => setIsShown(false)}
                className='bg h-[43px] w-[90px] rounded-[10px] border  font-bold text-white text-[15px] leading-[22.5px]'
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrivacyFloat;
