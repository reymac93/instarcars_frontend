// app/(auth)/newPwd/NewPasswordContent.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";
import Logo from "@/assets/logo/iclogolongdarkmode.svg";
import MobileLogo from "@/assets/logo/ic mobile.svg";
import bgImage from "@/assets/images/login/new-password.png";
import { ChevronLeft } from 'lucide-react';
import * as Toolbar from '@radix-ui/react-toolbar';
import { Cross1Icon } from '@radix-ui/react-icons';
export default function NewPasswordPage() {
    const searchParams = useSearchParams();
    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [errors, setErrors] = useState<{ password?: string; confirm?: string; server?: string }>({});
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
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
    const validate = () => {
        const newErrors: typeof errors = {};
        if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }
        if (password !== confirmPassword) {
            newErrors.confirm = "Passwords do not match";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!token) {
            setErrors({ server: "Missing or invalid token." });
            return;
        }
        if (!validate()) return;

        setStatus("submitting");
        setErrors({});

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/confirm-reset-password`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, new_password: password }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.detail || "Password reset failed");
            }

            setStatus("success");
            setTimeout(() => {
                router.push("/signin");
            }, 2000);
        } catch (err: any) {
            setErrors({ server: err.message });
            setStatus("error");
        }
    };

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
                    <Toolbar.Root className={`flex ${isMobile && 'justify-between'} items-center gap-2 py-6 bg-[#121317] text-white mb-6`}>
                        <Toolbar.Button
                            onClick={() => router.back()}
                            className="mr-3 p-1 rounded  flex items-center gap-5"
                            aria-label="Go back"
                        >
                            <ChevronLeft className="h-5 w-5 text-white" />
                            {!isMobile && <Logo className="w-[200px] h-[35px]" onClick={() => { router.push("/") }} />}
                        </Toolbar.Button>
                        {isMobile && <MobileLogo className="w-[45px] h-[35px]" onClick={() => { router.push("/") }} />}

                        {isMobile && <button onClick={() => ""} aria-label="Close">
                            <Cross1Icon className="w-6 h-6 text-white" />
                        </button>}
                    </Toolbar.Root>
                </div>
                <div>
                    <h2 className="text-[25px] text-[600] font-semibold mb-6">Enter new password</h2>

                    <form className="space-y-5 max-w-[373px] " onSubmit={handleSubmit}>
                        <div className="relative max-w-[373px] ">
                            <label className="block mb-2 text-[15px] text-[500] ">New Password</label>
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Type your password"
                                className="w-full py-3 px-5 pr-12 text-white bg-transparent border border-white rounded-full focus:outline-none"
                            />
                            <button type="button" className="absolute right-4 top-[50px]" onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
                            </button>
                            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                        </div>

                        <div className="relative max-w-[373px] ">
                            <label className="block mb-2 text-[15px] text-[500] ">Confirm Password</label>
                            <input
                                type={showConfirm ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Retype your password"
                                className="w-full py-3 px-5 pr-12 text-white bg-transparent border border-white rounded-full focus:outline-none"
                            />
                            <button type="button" className="absolute right-4 top-[50px]" onClick={() => setShowConfirm(!showConfirm)}>
                                {showConfirm ? <EyeOpenIcon /> : <EyeClosedIcon />}
                            </button>
                            {errors.confirm && <p className="text-red-500 text-xs mt-1">{errors.confirm}</p>}
                        </div>

                        {errors.server && <p className="text-red-500 text-[15px] text-[500] ">{errors.server}</p>}
                        {status === "success" && <p className="text-green-500 text-[15px] text-[500] ">Password updated successfully! Redirecting...</p>}

                        <button
                            type="submit"
                            disabled={status === "submitting"}
                            className={`w-full py-3 rounded-full font-semibold transition ${status === "submitting" ? "bg-[#27272B] text-[rgba(255,255,255,0.5)] cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white text-[15px] text-[500]"
                                }`}
                        >
                            {status === "submitting" ? "Updating..." : "Continue"}
                        </button>
                    </form>
                </div>
                <div>
                    <p className="text-xs text-[#EFF6FF] text-[12px] text-[500] mt-10 ">
                        <a href="/privacy-policy" target="_blank" className="underline mr-2">Privacy Policy</a> |
                        <a href="/terms-of-use" target="_blank" className="underline ml-2">Terms of Service</a>
                    </p>
                </div>
            </div>

            {
                !isMobile && <div className="hidden md:flex md:w-1/2 relative">
                    <Image
                        src={bgImage}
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
