"use client";
import { signIn, signOut, useSession } from 'next-auth/react';
import React, { useState, useEffect } from "react";
import axios from 'axios';
import Image from "next/image";
import { EyeClosedIcon, EyeOpenIcon } from "@radix-ui/react-icons";
import Logo from "@/assets/logo/iclogolongdarkmode.svg";
import MobileLogo from "@/assets/logo/ic mobile.svg";
import appleIcon from "@/assets/icons/apple.svg.png";
import googleIcon from "@/assets/icons/GoogleIcon.svg.png";
import signinImage from "@/assets/images/login/signin.png";
import WelcomePage from "./welcomePage";
import { redirect } from "next/navigation";
import { base_url } from '@/global/constants';
import { useGlobal } from '@/lib/contexts/GlobalContext';

import { ChevronLeft } from 'lucide-react';
import * as Toolbar from '@radix-ui/react-toolbar';
import { useRouter } from 'next/navigation';
import { Cross1Icon } from '@radix-ui/react-icons';
import Link from 'next/link';
export default function LoginPage() {
    const { data: session } = useSession();
    const { setToken } = useGlobal();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
    const [showWelcome, setShowWelcome] = useState(false); // ✅ controls the WelcomePage
    const [desktop, setDesktop] = useState(true);
    const isFormValid = email && password;
    const router = useRouter();
    const [isMobile, setIsMobile] = useState(false);
    const [showImage, setShowImage] = useState(true);
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768); // Tailwind's md breakpoint
        };

        handleResize(); // set initial
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        if (session?.user) {
            // User just logged in
            axios.post(`${base_url}/save-user`, {
                id: session.user.id || undefined,
                email: session.user.email,
                name: session.user.name,
                picture: session.user.image,
            }).then((response) => {
                redirect("/")
            }).catch((error) => {
                console.log('Error saving user:', error);
            });
        }
        if (session?.accessToken) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${session.accessToken}`;
        }
    }, [session]);

    if (session) {
        return redirect("/");
    }

    const handleSignIn = (provider: 'google' | 'apple') => {
        signIn(provider, { callbackUrl: '/', redirect: true });
    }
    const handleLogin = async () => {
        const newErrors: typeof errors = {};
        // Email validation
        if (!email) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Please enter a valid email address";
        }

        // Password validation
        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }
        setErrors(newErrors);
        if (Object.entries(newErrors).length === 0) {
            try {
                const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/signin`, { email, password, });
                // Success case
                const token = response.data.token;
                setToken(token); // Save token in context 
                localStorage.setItem("token", token); // Save token
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                // Step 2: Send token to Next.js API to set token
                const visitWelcome = localStorage.getItem("visitWelcome");
                if (visitWelcome === "ok") {
                    router.push("/mysetting"); // or whatever route comes next
                } else {
                    localStorage.setItem("visitWelcome", "ok"); // Save token
                    setShowWelcome(true); // ✅ show welcome page
                }
                setShowPassword(true);
            } catch (err: any) {
                localStorage.removeItem("token"); // Save token
                if (err.response?.data?.detail) {
                    setErrors(err.response.data.detail);
                }
                setErrors(prev => ({
                    ...prev,
                    email: "Please check Email.",
                    password: "Password is not correct."
                }));
            }
        }
    };

    if (showWelcome) {
        return <WelcomePage />;
    }

    return (
        <div
            className={`flex bg-[#121317] text-white  ${isMobile ? 'min-h-[1403px]' : 'h-auto'
                } bg-[#121317] `}
        >
            {/* Left Side */}
            <div className="w-full max-w-md mx-auto flex flex-col justify-between min-h-screen bg-[#121317]  max-w-[570px] mt-[30px]">
                {/* Top */}
                <div >
                    {/* Header */}
                    <Toolbar.Root className={`flex ${isMobile && 'justify-between'}  gap-2 items-center bg-[#121317] text-white mb-6`}>
                        {!isMobile && <Toolbar.Button
                            onClick={() => router.back()}
                            className="mr-3 p-1 rounded  flex gap-2 items-center"
                            aria-label="Go back"
                        >
                            <ChevronLeft className="h-5 w-5 text-white" />
                        </Toolbar.Button>}
                        {!isMobile && <Logo className="w-[200px] h-[35px]" onClick={() => router.push("/")} />}
                        {isMobile &&
                            <div className='flex justify-between items-center w-full px-[30px]'>
                                <MobileLogo className="w-[45px] h-[35px]" onClick={() => router.push("/")} />
                                <button onClick={() => ""} aria-label="Close">
                                    <Cross1Icon className="w-6 h-6 text-white" />
                                </button>
                            </div>}
                    </Toolbar.Root>
                </div>
                {/* Content Container */}
                <div className='bg-[#121317] w-full max-w-[373px] mx-auto flex flex-col justify-between min-h-screen px-2 py-6'>
                    <div className="relative z-10 max-w-md w-full mx-auto  ">
                        {/* Desktop logo */}
                        {/* Heading */}
                        <h2 className="text-[25px] font-[600] font-semibold mb-6">Welcome back</h2>
                        {/* Form Fields */}
                        <div className="space-y-5 ">
                            {/* Email Field */}
                            <div>
                                <label className="block mb-2 text-[15px] font-[500]">Email address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full  py-3 px-5 text-white placeholder-gray-400 bg-transparent border border-white rounded-full focus:outline-none  max-w-[373px] max-h-[53px]"
                                    placeholder="Type your email address"
                                />
                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                            </div>

                            {/* Password Field */}
                            <div className="relative max-w-[373px] ">
                                <label className="block mb-2 text-[15px] font-[500]">Password</label>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full py-3 px-5 pr-12 text-white placeholder-gray-400 bg-transparent border border-white rounded-full focus:outline-none max-w-[373px] max-h-[53px]"
                                    placeholder="Type your password  "
                                />
                                <button
                                    type="button"
                                    className="absolute right-4 top-[50px] "
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
                                </button>
                                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                            </div>

                            {/* Forgot Password */}
                            <div className="text-[15px] font-[500]text-right text-[#107cfe] max-w-[373px]">
                                <a href="/reset">Forgot password</a>
                            </div>

                            {/* Continue Button */}
                            <button
                                onClick={handleLogin}
                                disabled={!isFormValid}
                                className={`w-full py-3 rounded-full font-semibold transition ${isFormValid
                                    ? "bg-blue-600 hover:bg-blue-700 text-white"
                                    : "bg-[#27272B] text-[rgba(255,255,255,0.5)] cursor-not-allowed"
                                    }  max-w-[373px] max-h-[53px]`}
                            >
                                Continue
                            </button>

                            {/* General Error */}
                            {errors.general && <p className="text-red-500 text-sm mt-3">{errors.general}</p>}
                        </div>

                        {/* Signup */}
                        <p className="text-[15px] font-[500] mt-6 text-gray-400">
                            Don't have an account? <a href="/signup" className="text-[#107CFE]">Sign up</a>
                        </p>

                        {/* OR Divider */}
                        <div className="w-[340px] h-[23px] flex items-center justify-between text-[#EFF6FF] text-[15px] font-[500] my-[30px]">
                            <div className="flex-1 h-px bg-[#EFFFFF]"></div>
                            <span className="px-4">OR</span>
                            <div className="flex-1 h-px bg-[#EFFFFF]"></div>
                        </div>

                        {/* OAuth Buttons */}
                        <div className="space-y-6">
                            <button
                                className="w-full flex items-center justify-center 
             border border-white 
             text-black 
             py-3 
             rounded-full 
             bg-white 
             hover:bg-white/90 
             transition 
             max-w-[373px] max-h-[53px]
             font-[500] text-[15px] leading-[100%] tracking-[0] 
             text-center"
                                onClick={() => handleSignIn('apple')}
                                style={{ fontFamily: 'Poppins' }}
                            >
                                <Image
                                    src={appleIcon}
                                    alt="Apple"
                                    width={15}
                                    height={19}
                                    style={{ marginRight: '15px' }}
                                />
                                Continue with Apple
                            </button>
                            <button
                                className="w-full max-w-[373px] max-h-[53px]
             flex items-center justify-center
             py-3 px-6 rounded-full border border-white
             text-white text-[15px] leading-[15px] tracking-[0]
             font-[500] text-center hover:bg-white/10 transition"
                                style={{ fontFamily: 'Poppins' }}
                                onClick={() => handleSignIn('google')}
                            >
                                <Image
                                    src={googleIcon}
                                    alt="Google"
                                    width={15}
                                    height={19}
                                    style={{ marginRight: '15px' }}
                                />
                                Continue with Google
                            </button>
                        </div>

                        {/* Footer */}
                    </div>
                </div>
                <div className="text-[#EFF6FF] mt-10 text-left text-[12px] text-[500]">
                    <a href="/privacy-policy" target="_blank" className="underline mr-2 text-[#EFF6FF]">Privacy Policy</a> |
                    <a href="/terms-of-use" target="_blank" className="underline ml-2 text-[#EFF6FF] ">Terms of Service</a>
                </div>
            </div>
            {/* Right Side Image for Desktop */}
            {
                !isMobile && <div className="hidden md:flex md:w-1/2 relative">
                    <Image
                        src={signinImage}
                        alt="Driving"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 z-10" />
                </div>
            }
        </div >

    );
}
