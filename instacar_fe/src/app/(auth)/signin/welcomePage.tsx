"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import welcomeImage from "@/assets/images/login/welcome.png";

import Logo from "@/assets/logo/iclogolongdarkmode.svg";
import MobileLogo from "@/assets/logo/ic mobile.svg";
import { ChevronLeft } from 'lucide-react';
import * as Toolbar from '@radix-ui/react-toolbar';
import { Cross1Icon, MobileIcon } from '@radix-ui/react-icons';
import Link from 'next/link';
// import signinImage from "@/assets/images/login/signin.png";
export default function WelcomePage() {
    const [isMobile, setIsMobile] = useState(false);
    const router = useRouter();
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768); // Tailwind's md breakpoint
        };

        handleResize(); // set initial
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);
    const handleContinue = () => {
        router.push("/mysetting"); // or whatever route comes next
    };

    return (
        <>
            {!isMobile ?
                <div
                    className={`flex bg-[#121317] text-white  ${isMobile ? 'min-h-[1403px]' : 'h-auto'
                        }bg-[#121317]`}
                >
                    <div
                        className={` md:w-1/2 relative flex bg-[#121317] text-white  ${isMobile ? 'min-h-[1403px]' : 'h-auto'
                            }`}
                    >
                        {/* Left Side */}
                        <div className="w-full max-w-md mx-auto flex flex-col justify-between min-h-screen px-4 py-6">
                            {/* Top */}
                            <div>
                                {/* Back Button */}
                                <Toolbar.Root className="flex items-center gap-2 bg-[#121317] text-white">
                                    <Toolbar.Button
                                        onClick={() => router.back()}
                                        className="mr-3 p-1 rounded  flex items-center gap-5"
                                        aria-label="Go back"
                                    >
                                        <ChevronLeft className="h-5 w-5 text-white" />
                                    </Toolbar.Button>
                                    <Logo className="w-[200px] h-[35px]" onClick={() => router.push("/")} />
                                </Toolbar.Root>
                            </div>
                            {/* Content Container */}
                            <div className="text-center">
                                <h2 className="text-2xl font-semibold mb-10">Welcome to Kaia</h2>
                                <div className="max-w-md w-full mx-auto p-3">
                                    <p className="text-gray-400 mb-8 leading-relaxed  text-center space-x-1">
                                        We could’ve hired a copywriter for a fancy tagline, but we figured our users say it better.
                                    </p>
                                    <div className="space-y-6 text-sm text-gray-400 text-center space-x-1">
                                        <p className="mb-1">
                                            “As a first-time buyer, I had no idea where to start. Kaia took all the guesswork out of it. Super helpful and fast responses.”
                                        </p>
                                        <p className="text-[15px] text-[500]  text-gray-500 mt-1">— Chris W., Toronto</p>
                                        <p className="mb-1">
                                            “The interface is gorgeous. Felt like using a premium app — way better than the clunky dealership websites.”
                                        </p>
                                        <p className="text-[15px] text-[500]  text-gray-500 mt-1">— Ben Q., Oakville</p>
                                        <p className="mb-1">
                                            “I did everything from my phone while waiting for coffee. It’s that fast and user-friendly.”
                                        </p>
                                        <p className="text-[15px] text-[500]  text-gray-500 mt-1">— Nadia K., North York</p>
                                    </div>

                                    {/* Button */}
                                    <button
                                        onClick={handleContinue}
                                        className="mt-10 w-full bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold py-3 rounded-full  max-w-[373px] max-h-[53px]"
                                    >
                                        Continue
                                    </button>
                                </div>
                            </div>
                            <div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side Image */}
                    <div className="hidden md:flex md:w-1/2 relative">
                        <Image
                            src={welcomeImage}
                            alt="Friends traveling"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 z-10" />
                    </div>
                </div > :
                <div className="w-full flex flex-col items-center h-[1837px]">
                    <div className="relative w-full h-full">
                        <Image
                            src={welcomeImage}
                            alt="Friends traveling"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 z-10" />
                        <div className="absolute top-10 left-10 right-4 z-20 flex items-center justify-between">
                            <Link href="/" aria-label="Go to home">
                                <MobileLogo className="w-[200px] h-[35px]" onClick={() => router.push("/")} />
                            </Link>
                            <button onClick={() => ""} aria-label="Close">
                                <Cross1Icon className="w-6 h-6 text-white" />
                            </button>
                        </div>

                    </div>

                    <div className="w-full flex flex-col items-center ">
                        <h2 className="text-[25px] text-[600]  font-semibold mt-10">Welcome to Kaia</h2>
                        <div className="max-w-md w-full mx-auto p-3">
                            <p className="text-gray-400 mb-8 leading-relaxed  text-center space-x-1">
                                We could’ve hired a copywriter for a fancy tagline, but we figured our users say it better.
                            </p>
                            <div className="space-y-6 text-sm text-gray-400 text-center space-x-1 ">
                                <p className="text-[15px] text-[500]  text-gray-500 mt-1">
                                    “As a first-time buyer, I had no idea where to start. Kaia took all the guesswork out of it. Super helpful and fast responses.”
                                </p>
                                <p className="text-[15px] text-[500]  text-gray-500 mt-1">— Chris W., Toronto</p>
                                <p className="text-[15px] text-[500]  text-gray-500 mt-1">
                                    “The interface is gorgeous. Felt like using a premium app — way better than the clunky dealership websites.”
                                </p>
                                <p className="text-[15px] text-[500]  text-gray-500 mt-1">— Ben Q., Oakville</p>
                                <p className="text-[15px] text-[500]  text-gray-500 mt-1">
                                    “I did everything from my phone while waiting for coffee. It’s that fast and user-friendly.”
                                </p>
                                <p className="text-[15px] text-[500]  text-gray-500 mt-1">— Nadia K., North York</p>
                            </div>

                            {/* Button */}
                            <button
                                onClick={handleContinue}
                                className="mt-[300px] w-full bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold py-3 rounded-full  max-w-[373px] max-h-[53px]"
                            >
                                Continue
                            </button>
                        </div>
                    </div >
                </div >
            }
        </>
    );
}
