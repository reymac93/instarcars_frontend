import FeatureCheck from "@/assets/icons/detailPage/feature-check.svg";
import { useEffect, useState } from "react";

const Features = (props: any) => {
  const [smallScreen, setSmallScreen] = useState(false);

  const features = props.car?.features;

  useEffect(() => {
    setSmallScreen(window.innerWidth < 640);

    const handleResize = () => {
      setSmallScreen(window.innerWidth < 640);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {features ? (
        <div className='w-full h-max'>
          <h3 className='text-[22px] mb-4 font-medium'>Features</h3>
          <div className={`w-full ${smallScreen ? "grid grid-cols-2 gap-x-4" : "flex flex-wrap h-max"}`}>
            {
              features.map((feature, index) => (
                <div key={index} className='flex items-start h-max whitespace-normal mb-4 md:mb-[35px]'>
                  <FeatureCheck className='w-6 h-6 mr-2' />
                  <span className={`font-medium text-[16px] details:w-[${index % 3 === 2 ? 127 : 210}px] md:w-[180px]`} style={{flex: 1}}>
                    {feature}
                  </span>
                </div>
              ))
            }
          </div>
          <button
            className='rounded-[11px] w-[164px] h-[48px] border-2 border-instaGray font-medium text-[14px]'
            onClick={() => {
              props.setStateOfModal({
                state: true,
                modalType: "modalFeatures",
              });
            }}
          >
            View more features
          </button>
        </div>
      ) : (
        <></>
      )}
    </>
  );
};

export default Features;
