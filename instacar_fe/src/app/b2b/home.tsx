"use client";

import React from "react";
import Image from "next/image";
import heroImage from "@/assets/images/landing/welcome.png"; // Replace with your actual path
import { useGlobal } from "@/lib/contexts/GlobalContext";
import { ScreenWidths } from "@/lib/consts";
import styles from "@/styles/landing/Logos.module.css";

const Home = () => {
    const { gMenuOpen: globalMenuOpen } = useGlobal();
    return (
        <div className="text-white py-20 px-6 mx-5 flex flex-col items-center">
            <div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-center">
                    <span className="block bg-gradient-to-r   from-[#fbfcfe] via-[#8ABEFF] to-[#1E73E2] bg-clip-text text-transparent">Meet Kaia.</span>
                    <span className="block bg-gradient-to-r from-[#8ABEFF] via-[#4F91F3] to-[#1E73E2] bg-clip-text text-transparent">
                        Talk to your customers in a <br /> whole new way.
                    </span>
                </h1>
            </div>

            {/* Hero Image with Play Button Overlay */}
            <div className="relative max-w-5xl rounded-2xl overflow-hidden shadow-lg mb-8  h-[600px] border border-[#1f1f1f] ">
                <Image
                    src={heroImage}
                    alt="Happy couple in a car"
                    className="rounded-sm h-full object-cover mx-2"
                    priority
                />
                {/* Overlay Div */}
                <div className="absolute inset-0 bg-black opacity-50 z-10" >
                </div >
                <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-6 py-3 rounded-full flex items-center shadow-lg transition z-50 border-2 border-transparent hover:border-blue-500 hover:bg-black">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white">
                        <svg viewBox="0 0 24 24" fill="black" className="w-7 h-7">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </div>
                    <span className="ml-2">Watch Video</span>
                </button>
            </div>
            {/* CTA Button */}
            <div
                className={`
                    flex z-50 relative hidden md:block
                    hover-animation-button-container ${styles["demo-btn-kaia-container"]} 
                    ${(!globalMenuOpen || window.innerWidth >= ScreenWidths.Details) ? "md:block" : "md:hidden"}
                    `}
            >
                <button
                    className={` 
                    text-white transition-all px-[27px] text-[15px] leading-[22.5px] h-full shadow-[0px_0px_14px_0px_#000000] 
                    hover-animation-button ${styles["demo-btn-kaia"]}
                `}
                >
                    Try Kaia for free
                </button>
            </div>
        </div >
    );
};

export default Home;
