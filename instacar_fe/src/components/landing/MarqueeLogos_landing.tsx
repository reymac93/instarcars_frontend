"use client";
import React, { useEffect, useState } from "react";
import styles from "@/styles/landing/Logos.module.css";
import Cadillac from "@/assets/brands/Cadillac.svg";
import Dodge from "@/assets/brands/dodge.svg";
import Jeep from "@/assets/brands/jeep.svg";
import Nissan from "@/assets/brands/nissan.svg";
import Maserati from "@/assets/brands/Maserati.svg";
import Fiat from "@/assets/brands/fiat.svg";
import Kia from "@/assets/brands/kia.svg";
import Ram from "@/assets/brands/ram.svg";
import Porsche from "@/assets/brands/Porsche.svg";
import Ford from "@/assets/brands/ford.svg";
import Landrover from "@/assets/brands/landrover.svg";
import Subaru from "@/assets/brands/subaru.svg";
import Alfaromeo from "@/assets/brands/alfa-romeo.svg";
import Gmc from "@/assets/brands/gmc.svg";
import Lexus from "@/assets/brands/lexus.svg";
import Toyota from "@/assets/brands/toyota.svg";
import Astonmartin from "@/assets/brands/astonmartin.svg";
import Honda from "@/assets/brands/honda.svg";
import Lincoln from "@/assets/brands/lincoln.svg";
import Volkswagen from "@/assets/brands/volkswagen.svg";
import Audi from "@/assets/brands/audi.svg";
import Hummer from "@/assets/brands/hummer.svg";
import Mazda from "@/assets/brands/mazda.svg";
import Volvo from "@/assets/brands/volvo.svg";
import Bently from "@/assets/brands/bently.svg";
import Hyunda from "@/assets/brands/hyunda.svg";
import Mercedesbenz from "@/assets/brands/mercedes-benz.svg";
import Bmw from "@/assets/brands/bmw.svg";
import Infiniti from "@/assets/brands/infiniti.svg";
import Mini from "@/assets/brands/mini.svg";
import Chevrolet from "@/assets/brands/chevrolet.svg";
import Jaguar from "@/assets/brands/jaguar.svg";
import Mitsubishi from "@/assets/brands/mitsubishi.svg";
import Marquee from "react-fast-marquee";
import { useGlobal } from "@/lib/contexts/GlobalContext";
import { ScreenWidths } from "@/lib/consts";

const allLogos = [
    <Cadillac key={"cadillac"} className='orb' />,
    <Dodge key='dodge' className='orb' />,
    <Jeep key={"jeep"} className='orb' />,
    <Nissan key='nissan' className='orb' />,
    <Maserati key='maserati' className='orb' />,
    <Fiat key='fiat' className='orb' />,
    <Kia key='kia' className='orb' />,
    <Ram key='ram' className='orb' />,
    <Porsche key='porsche' className='orb' />,
    <Ford key='ford' className='orb' />,
    <Landrover key='landrover' className='orb' />,
    <Subaru key='subaru' className='orb' />,
    <Alfaromeo key='alfaromeo' className='orb' />,
    <Gmc key='gmc' className='orb' />,
    <Lexus key='lexus' className='orb' />,
    <Toyota key='toyota' className='orb' />,
    <Astonmartin key='astonmartin' className='orb' />,
    <Honda key='honda' className='orb' />,
    <Lincoln key='lincoln' className='orb' />,
    <Volkswagen key='volkswagen' className='orb' />,
    <Audi key='audi' className='orb' />,
    <Hummer key='hummer' className='orb' />,
    <Mazda key='mazda' className='orb' />,
    <Volvo key='volvo' className='orb' />,
    <Bently key='bently' className='orb' />,
    <Hyunda key='hyunda' className='orb' />,
    <Mercedesbenz key='mercedesbenz' className='orb' />,
    <Bmw key='bmw' className='orb' />,
    <Infiniti key='infiniti' className='orb' />,
    <Mini key='mini' className='orb' />,
    <Chevrolet key='chevrolet' className='orb' />,
    <Jaguar key='jaguar' className='orb' />,
    <Mitsubishi key='mitsubishi' className='orb' />,
];

const MarqueeLogos = () => {
    const { gMenuOpen: globalMenuOpen } = useGlobal();
    const [isMobileOrTablet, setIsMobileOrTablet] = useState(false);

    useEffect(() => {
        const checkScreenSize = () => {
            setIsMobileOrTablet(window.innerWidth < 1024); // 1024px is typically the breakpoint for desktop
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);

        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    return (
        <div className='md:mb-[96px] mb-[51px] flex w-full items-center justify-center max-w-4xl'>
            <div className='md:mx-auto h-full w-full font-normal text-white xs:w-full md:w-[581px] lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1458px]'>
                <div className='relative flex w-full items-center h-[46.91px]'>
                    <div
                        className={`
              flex z-50 relative hidden md:block
              hover-animation-button-container ${styles["demo-btn-container"]} 
              ${(!globalMenuOpen || window.innerWidth >= ScreenWidths.Details) ? "md:block" : "md:hidden"}
            `}
                    >
                        {/* <button
              className={` 
                text-white transition-all px-[27px] text-[15px] leading-[22.5px] h-full shadow-[0px_0px_14px_0px_#000000] 
                hover-animation-button ${styles["demo-btn"]}
              `}
            >
              Works with all major DMS platforms
            </button> */}
                    </div>
                    <div
                        className={`
              absolute flex items-center
              ${isMobileOrTablet ? 'w-screen' : 'md:ml-[10px] md:w-[100vw] md:overflow-hidden'}
            `}>
                        {isMobileOrTablet ? (
                            <Marquee
                                speed={25}
                                loop={0}
                                gradient={false}
                                className={`w-full -z-10 ${styles["overflowVisible"]}`}
                            >
                                {allLogos.map((logo, index) => (
                                    <div key={`${logo.key}-${index}`} className='orb'>
                                        {logo}
                                    </div>
                                ))}
                            </Marquee>
                        ) : (
                            <div className='flex w-full items-center justify-center max-w-4xl'>
                                <div className="flex flex-wrap justify-center w-full">
                                    {allLogos.map((logo, index) => (
                                        <div key={`${logo.key}-${index}`} className='orb-landing scale-50'>
                                            {logo}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div >
    );
};

export default MarqueeLogos;
