"use client"
import React, { useState, useEffect } from 'react';
import Image from "next/image";
import Logo from "@/assets/logo/iclogolongdarkmode.svg";
import MobileLogo from "@/assets/logo/ic mobile.svg";
import { base_url } from '@/global/constants';
import { useRouter } from "next/navigation";
import CustomAlert from '@/components/alert/customAlert';
import verifiedImage from '@/assets/images/login/login.png'


import { ChevronLeft } from 'lucide-react';
import * as Toolbar from '@radix-ui/react-toolbar';
import { Cross1Icon } from '@radix-ui/react-icons';
import Link from 'next/link';

export default function VerifyEmailPage({ email }: { email: string }) {
    const router = useRouter();
    const [isAlert, setIsAlert] = useState(false)
    const [content, setContent] = useState("");
    const [variant, setVariant] = useState<"error" | "info" | "success" | "warning">("info");
    const [isPageLoading, setIsPageLoading] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768); // Tailwind's md breakpoint
        };

        handleResize(); // set initial
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);
    const handleResendEmail = async () => {
        try {
            setIsPageLoading(true);
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/resend-verification`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                // Optionally send user email/token
                body: JSON.stringify({ email }),
            });
            if (response.ok) {
                setIsPageLoading(false);
                setContent("Please check your email.");
                setVariant("success");
                setIsAlert(true);
            } else {
                setContent("Failed to resend email. Please try again.");
                setVariant("error");
                setIsAlert(true);
            }
        } catch (error) {
            console.log("Error resending email:", error);
            // alert("An error occurred.");
        }
    };
    if (isPageLoading) {
        return (
            <div className="w-full min-h-screen flex items-center justify-center bg-[#111] text-white">
                <svg className="animate-spin h-10 w-10 text-blue-400" viewBox="0 0 24 24">
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                    />
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                    />
                </svg>
                <span className="ml-3 text-sm">Loading your settings...</span>
            </div>
        );
    } else {
        return (<div className="flex h-screen  text-white bg-[#121317] ">
            {isMobile ?
                <div className="flex h-screen bg-[#121317] text-white  w-full">
                    {/* Left Side: Form */}
                    <div className="w-full md:w-1/2 flex flex-col justify-between items-center">
                        {/* Back Button */}
                        <div className=" inset-0 z-0">
                            <div className="absolute top-10 left-10 right-4 z-20 flex items-center justify-between">
                                <Link href="/" aria-label="Go to home">
                                    <MobileLogo className="w-[200px] h-[35px]" onClick={() => router.push("/")} />
                                </Link>
                                <button onClick={() => ""} aria-label="Close">
                                    <Cross1Icon className="w-6 h-6 text-white" />
                                </button>
                            </div>
                        </div>
                        <div className='flex flex-col items-left'>
                            <h2 className="text-[25px] text-[600] font-semibold mb-10">Verify your email</h2>
                            <div className="max-w-md w-full text-left">
                                {/* Header */}
                                <p className="mb-6 text-gray-300 text-[15px] text-[500] ">
                                    We sent you an email to verify your account.<br />
                                    Click on the link below to get started.
                                </p>
                                <div className="space-y-2 mb-12">
                                    <a href="mailto:" className="text-[#107CFE] hover:underline">Open mail app</a><br />
                                    <a href="#" onClick={(e) => { e.preventDefault(); handleResendEmail(); }} className="text-[#107CFE] hover:underline">Resend email</a>
                                </div>
                            </div>
                        </div>
                        <div className="max-w-md w-full text-center">
                            <p className="text-[12px] text-[500] text-[#EFF6FF]">
                                By signing up to the Instacars account, you agree to our <br />
                                <a href="/privacy-policy" target="_blank" className="underline ml-1 text-[#eff6ff]" rel="noopener noreferrer">Privacy Policy</a> |
                                <a href="/terms-of-use" target="_blank" className="underline ml-1 text-[#eff6ff]" rel="noopener noreferrer">Terms of Service</a>
                            </p>
                        </div>
                    </div >

                    {/* Right panel: Image with dark overlay */}
                    < div className="hidden md:flex md:w-1/2 relative" >
                        <Image
                            src={verifiedImage} // Update path if needed
                            alt="Background"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/60 z-10"></div>
                    </div >
                    {isAlert ? <CustomAlert setHideAlert={(() => { setIsAlert(false) })} content={content} variant={variant} /> : ""
                    }
                </div >
                :
                <div className="w-full max-w-md mx-auto flex flex-col justify-between items-center min-h-screen py-6 bg-[#121317]  ">
                    {/* Top */}
                    <div className=' w-full flex justify-between items-center px-4 py-2 mb-6'>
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
                    <div className="">
                        <h2 className="text-[25px] text-[600] font-semibold mb-10">Verify your email</h2>
                        <div className="max-w-md w-full mx-auto text-[15px] text-[500] ">
                            {/* Header */}
                            <p className="mb-6 text-gray-300">
                                We sent you an email to verify your account.<br />
                                Click on the link below to get started.
                            </p>
                            <div className="space-y-2 mb-12">
                                <a href="mailto:" className="text-[#107CFE] hover:underline">Open mail app</a><br />
                                <a href="#" onClick={(e) => { e.preventDefault(); handleResendEmail(); }} className="text-[#107CFE] hover:underline">Resend email</a>
                            </div>
                        </div>
                    </div>
                    <div className=' w-full flex justify-between items-center px-4 py-2 mb-6'>
                        <p className="text-[12px] text-[#EFF6FF]">
                            By signing up to the Instacars account, you agree to our<br />
                            <a href="/privacy-policy" target="_blank" className="underline ml-1 text-[#eff6ff]" rel="noopener noreferrer">Privacy Policy</a> |
                            <a href="/terms-of-use" target="_blank" className="underline ml-1 text-[#eff6ff]" rel="noopener noreferrer">Terms of Service</a>
                        </p>
                    </div>
                </div >
            }
            {/* Right panel: Image with dark overlay */}
            {!isMobile && < div className="hidden md:flex md:w-1/2 relative" >
                <Image
                    src={verifiedImage} // Update path if needed
                    alt="Background"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/60 z-10"></div>
            </div >}
            {isAlert ? <CustomAlert setHideAlert={(() => { setIsAlert(false) })} content={content} variant={variant} /> : ""}
        </div>
        );
    }
}
