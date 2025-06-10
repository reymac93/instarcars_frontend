"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import axios from "axios";
import Logo from "@/assets/logo/iclogolongdarkmode.svg";
import MobileLogo from "@/assets/logo/ic mobile.svg";
import resetImage from "@/assets/images/login/reset.png";
import VerifiedResetPage from "./verifiedResetPage";


import { ChevronLeft } from 'lucide-react';
import * as Toolbar from '@radix-ui/react-toolbar';
import { useRouter } from 'next/navigation';
import { socialIcons } from '@/lib/socialIcons'; // adjust path if needed
import { Cross1Icon } from '@radix-ui/react-icons';

export default function ResetPage() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [showVerified, setShowVerified] = useState(false); // ✅ toggle page
    const [statusMessage, setStatusMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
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
    const handleSubmit = async () => {
        if (!/\S+@\S+\.\S+/.test(email)) {
            setError("Please enter a valid email address");
            return;
        }
        setError("");
        setIsLoading(true);
        setStatusMessage("");

        try {
            const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/reset-password`, {
                email: email,
            });
            setStatusMessage("✅ Reset link sent! Please check your email.");
        } catch (error) {
            setStatusMessage("❌ Error: Could not send reset link.");
        } finally {
            setIsLoading(false);
        }
        // ✅ Switch to verified screen
        setShowVerified(true);
    };

    if (showVerified) {
        return <VerifiedResetPage handleSubmit={handleSubmit} />;
    }

    const isFormValid = email.length > 0;

    return (
        <div
            className={`flex bg-[#121317] text-white  ${isMobile ? 'min-h-[1403px]' : 'h-auto'
                }`}
        >
            {/* Left Side */}
            <div className="w-full max-w-md mx-auto flex flex-col justify-between min-h-screen py-6">
                {/* Top */}
                <div className="mx-[20px]">
                    {/* Header */}
                    <Toolbar.Root className={`flex ${isMobile && 'justify-between'} items-center gap-2 bg-[#121317] text-white mb-6`}>
                        <Toolbar.Button
                            onClick={() => router.back()}
                            className="mr-3 p-1 rounded  flex items-center gap-5"
                            aria-label="Go back"
                        >
                            <ChevronLeft className="h-5 w-5 text-white" />
                        </Toolbar.Button>
                        {!isMobile && <Logo className="w-[200px] h-[35px]" onClick={() => router.push("/")} />}
                        {isMobile && <MobileLogo className="w-[45px] h-[35px]" onClick={() => router.push("/")} />}
                        {isMobile && <button onClick={() => ""} aria-label="Close">
                            <Cross1Icon className="w-6 h-6 text-white" />
                        </button>}
                    </Toolbar.Root>
                </div>
                <div className="mx-[20px]">
                    {/* Title and Description */}
                    <h2 className="text-[25px] text-[600]  font-semibold mb-4">Reset your password</h2>
                    <p className="text-gray-400 text-[15px] text-[500]  mb-8">
                        Enter your email address and we will send you instructions to reset your password.
                    </p>

                    {/* Form */}
                    <div className="space-y-4 max-w-[373px] ">
                        <div>
                            <label className="block mb-2 text-[15px] text-[500] ">Email address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full py-3 px-5 text-white placeholder-gray-400 bg-transparent border border-white rounded-full focus:outline-none"
                                placeholder="Type your email address"
                            />
                            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                        </div>

                        <button
                            onClick={handleSubmit}
                            disabled={!isFormValid}
                            className={`w-full py-3 rounded-full font-semibold transition max-w-[373px] max-h-[53px] ${isFormValid
                                ? "bg-blue-600 hover:bg-blue-700 text-white"
                                : "bg-[#27272B] text-[rgba(255,255,255,0.5)] cursor-not-allowed text-[15px] text-[500] "
                                }`}
                        >
                            {isLoading ? "Sending..." : "Continue"}
                        </button>

                        {statusMessage && (
                            <div className="mt-4 text-[15px] text-[500]  text-center">
                                {statusMessage}
                            </div>
                        )}
                    </div>
                </div>

                {/* Bottom */}
                {isMobile ?
                    <footer className="w-full px-4 py-10 text-center text-[15px] text-[500]  text-gray-400">
                        {/* Top Divider */}
                        <hr className="border-gray-700 mb-6" />

                        {/* Social Icons */}
                        <div className="flex justify-center flex-wrap items-center gap-5 mb-6">
                            {socialIcons.map(({ href, icon: Icon }, index) => (
                                <a
                                    key={index}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={href}
                                    className="hover:opacity-80 transition-opacity"
                                >
                                    <Icon />
                                </a>
                            ))}
                        </div>

                        {/* Bottom Divider */}
                        <hr className="border-gray-700 mb-6" />

                        {/* Copyright */}
                        <p className="mb-4 text-gray-500">
                            © {new Date().getFullYear()} Instacars Inc. All rights reserved.
                        </p>

                        {/* Policy Links */}
                        <div className="flex  gap-3 text-[#EFF6FF] text-[12px] text-[500] ">
                            <a href="/privacy-policy" target="_blank" className="underline hover:text-white">Privacy policy</a>
                            <span>|</span>
                            <a href="/terms-of-use" target="_blank" className="underline hover:text-white">Terms of service</a>
                        </div>
                    </footer>
                    :
                    <div className="flex  gap-3 text-[#EFF6FF]">
                        <a href="/privacy-policy" target="_blank" className="underline hover:text-white">Privacy policy</a>
                        <span>|</span>
                        <a href="/terms-of-use" target="_blank" className="underline hover:text-white">Terms of service</a>
                    </div>
                }
            </div>


            {/* Right Side */}
            {
                !isMobile && <div className="hidden md:flex md:w-1/2 relative">
                    <Image
                        src={resetImage}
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
