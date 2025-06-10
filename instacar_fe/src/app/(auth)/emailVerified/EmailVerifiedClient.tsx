"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";
import Logo from "@/assets/logo/iclogolongdarkmode.svg";
import MobileLogo from "@/assets/logo/ic mobile.svg";
import verifiedImage from "@/assets/images/login/reset.png";
import { ChevronLeft } from 'lucide-react';
import * as Toolbar from '@radix-ui/react-toolbar';
import { socialIcons } from '@/lib/socialIcons'; // adjust path if needed
import { Cross1Icon } from '@radix-ui/react-icons';
export default function EmailVerifiedClient() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [token, setToken] = useState<string | null>(null);
    const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768); // Tailwind's md breakpoint
        };

        handleResize(); // set initial
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);
    useEffect(() => {
        const t = searchParams.get("token");
        setToken(t);
    }, [searchParams]);

    useEffect(() => {
        const verifyToken = async () => {
            if (!token || typeof token !== "string" || !/^[\w-]+\.[\w-]+\.[\w-]+$/.test(token)) {
                setStatus("error");
                return;
            }

            try {
                const res = await axios.post(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/auth/verified`,
                    { token }
                );

                if (res.data.success) {
                    localStorage.setItem("token", token);
                    setStatus("success");
                    setTimeout(() => {
                        router.push("/mysetting");
                    }, 2000);
                } else {
                    setStatus("error");
                }
            } catch (err) {
                setStatus("error");
            }
        };

        if (token) verifyToken();
    }, [token, router]);

    return (
        <div
            className={`flex bg-[#121317] text-white  ${isMobile ? 'min-h-[1403px]' : 'h-auto'
                }`}
        >
            {/* Left Side */}
            <div className="w-full max-w-md mx-auto flex flex-col justify-between min-h-screen px-4 py-6">
                {/* Top */}
                <div>
                    {/* Header */}
                    <Toolbar.Root className={`flex ${isMobile && 'justify-between'} items-center gap-2 py-3 bg-[#121317] text-white mb-6`}>
                        <Toolbar.Button
                            onClick={() => router.back()}
                            className="mr-3 p-1 rounded  flex items-center gap-5"
                            aria-label="Go back"
                        >
                            <ChevronLeft className="h-5 w-5 text-white" />
                        </Toolbar.Button>
                        {!isMobile && <Logo className="w-[200px] h-[35px]" onClick={() => { router.push("/") }} />}
                        {isMobile && <MobileLogo className="w-[45px] h-[35px]" onClick={() => { router.push("/") }} />}

                        {isMobile && <button onClick={() => ""} aria-label="Close">
                            <Cross1Icon className="w-6 h-6 text-white" />
                        </button>}
                    </Toolbar.Root>
                </div>
                {status === "loading" && <p>⏳ Verifying your email...</p>}
                {status === "success" && (
                    <>
                        <h2 className="text-[25px] text-[600] font-semibold mb-2">✅ Email Verified</h2>
                        <p className="text-gray-400">Redirecting...</p>
                    </>
                )}
                {status === "error" && (
                    <>
                        <h2 className="text-2xl font-semibold text-red-500">❌ Verification Failed</h2>
                        <p className="text-gray-400">The link is invalid or expired.</p>
                    </>
                )}
                <div className=" text-[#EFF6FF] text-[12px] text-[500]">
                    <a href="/privacy-policy" target="_blank" className="underline mr-1 hover:text-white">Privacy policy</a>
                    <span>|</span>
                    <a href="/terms-of-use" target="_blank" className="underline ml-1 hover:text-white">Terms of service</a>
                </div>
            </div>
            {
                !isMobile && <div className="hidden md:flex md:w-1/2 relative">
                    <Image
                        src={verifiedImage}
                        alt="Reset Password"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 z-10" />
                </div>
            }
        </div >
    );
}
