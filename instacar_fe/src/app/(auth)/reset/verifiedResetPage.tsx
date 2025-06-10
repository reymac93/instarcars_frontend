"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Logo from "@/assets/logo/iclogolongdarkmode.svg";
import MobileLogo from "@/assets/logo/ic mobile.svg";
import resetImage from "@/assets/images/login/reset.png";
import { ChevronLeft } from "lucide-react";
import * as Toolbar from "@radix-ui/react-toolbar";
import { useRouter } from "next/navigation";
import { Cross1Icon } from "@radix-ui/react-icons";

export default function VerifiedResetPage({ handleSubmit }) {
    const [isMobile, setIsMobile] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleResend = () => {
        handleSubmit();
    };

    return isMobile ? (
        <div className="w-full min-h-[1403px] bg-[#121317] text-white px-6 py-10 flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <MobileLogo className="w-[45px] h-[35px]" onClick={() => router.push("/")} />
                <button aria-label="Close">
                    <Cross1Icon className="w-6 h-6 text-white" />
                </button>
            </div>

            <div className="flex-grow flex flex-col justify-center items-center text-center">
                <h2 className="text-[25px] text-[600]  font-semibold mb-4">Check your email</h2>
                <p className="text-gray-400 text-sm mb-8">
                    Please check your inbox for instructions to reset your password.
                </p>
                <button
                    onClick={handleResend}
                    className="w-full bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold py-3 rounded-full  max-w-[373px] max-h-[53px]"
                >
                    Resend email
                </button>
            </div>

            <div className="text-center mt-10 text-[12px] text-[500]  text-[#EFF6FF]">
                <a href="/privacy-policy" target="_blank" className="underline mr-2">Privacy Policy</a> |
                <a href="/terms-of-use" target="_blank" className="underline ml-2">Terms of Service</a>
            </div>
        </div>
    ) : (
        <div className="flex min-h-screen bg-[#121317] text-white w-full">
            <div className="w-1/2 flex flex-col justify-between items-center px-24 py-10">
                <div className="max-w-md w-full mx-auto p-3 ">
                    <Toolbar.Root className="flex flex-start items-center mb-10 ">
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
                <div className="max-w-[373px] w-full mx-auto ">
                    <h2 className="text-[25px] text-[600]  font-semibold mb-2">Check your email</h2>
                    <p className="text-gray-400 text-sm mb-8">
                        Please check the email address for instruction to reset your password.
                    </p>
                    <button
                        onClick={handleResend}
                        className="w-full bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold py-3 rounded-full  max-w-[373px] max-h-[53px]"
                    >
                        Resend email
                    </button>
                </div>
                <div className="max-w-md w-full mx-auto p-3 ">
                    <p className="text-[12px] text-[#EFF6FF]">
                        <a href="/privacy-policy" target="_blank" className="underline mr-2">Privacy Policy</a> |
                        <a href="/terms-of-use" target="_blank" className="underline ml-2">Terms of Service</a>
                    </p>
                </div>

            </div>

            <div className="w-1/2 relative hidden md:block">
                <Image
                    src={resetImage}
                    alt="Reset Password"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/50 z-10" />
            </div>
        </div>
    );
}
