"use client";
import React, { useEffect, useState } from 'react';
import axios from 'axios';

import { EyeOpenIcon, EyeClosedIcon } from '@radix-ui/react-icons';
import Image from 'next/image';
import Logo from "@/assets/logo/iclogolongdarkmode.svg";
import MobileLogo from "@/assets/logo/ic mobile.svg";
import signupImage from "@/assets/images/login/signup.png";
import VerifyEmailPage from './verifiedPage';
import { base_url } from '@/global/constants';
import CustomAlert from '@/components/alert/customAlert';
import { redirect } from "next/navigation";


import appleIcon from "@/assets/icons/apple.svg.png";
import googleIcon from "@/assets/icons/GoogleIcon.svg.png";
import { useGlobal } from '@/lib/contexts/GlobalContext';

import { ChevronLeft } from 'lucide-react';
import * as Toolbar from '@radix-ui/react-toolbar';
import { useRouter } from 'next/navigation';
import { Cross1Icon } from '@radix-ui/react-icons';
import Link from 'next/link';

export default function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [retypePassword, setRetypePassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showRetype, setShowRetype] = useState(false);
    const [errors, setErrors] = useState<{ email?: string, password?: string, retype?: string }>({});
    const [isVerified, setIsVerified] = useState(false);
    const [isAlert, setIsAlert] = useState(false)
    const [content, setContent] = useState("");
    const [variant, setVariant] = useState<"error" | "info" | "success" | "warning">("info");
    const [isPageLoading, setIsPageLoading] = useState(false);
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
    }, [])
    const isFormValid =
        email && /\S+@\S+\.\S+/.test(email) &&
        password.length >= 8 && /[0-9!@#$%^&*]/.test(password) &&
        password === retypePassword;

    const handleSubmit = async () => {
        const newErrors: typeof errors = {};
        if (!email) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Please enter a valid email address";

        if (!password) newErrors.password = "Password is required";
        else if (password.length < 8) newErrors.password = "Password must be at least 8 characters";
        else if (!/[0-9!@#$%^&*]/.test(password)) newErrors.password = "Password must include a number or symbol or special character";

        if (!retypePassword) newErrors.retype = "Please confirm your password";
        else if (password !== retypePassword) newErrors.retype = "Passwords do not match";

        setErrors(newErrors);

        if (Object.entries(newErrors).length === 0) {
            try {
                setIsPageLoading(true)
                const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/signup`, { email, password });
                const { detail } = response.data;
                if (detail === "Email already registered") {
                    // Show UI message or set error state here
                    setContent("An account with this email  already exists!");
                    setVariant("error");
                    setIsPageLoading(false)
                    setIsAlert(true);
                    return;
                }
                // Check if response includes expected user fields
                if (response.data?.user.id && response.data?.user.email) {
                    setIsVerified(true);
                    setIsPageLoading(false)
                    return;
                }
            } catch (error) {
                newErrors.password = "Password must include a number or symbol or special character";
                setErrors(newErrors);
            }
        }
    }

    if (isVerified) {
        return <VerifyEmailPage email={email} />;
    }

    if (isPageLoading) {
        return (
            <div className="w-full min-h-screen flex items-center justify-center bg-[#121317]  text-white">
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
        return (
            <div className="flex h-screen  text-white bg-[#121317] ">
                {isMobile ?
                    // <div className='flex '>
                    <div className="w-full flex flex-col justify-between md:px-8  relative top-10">
                        {/* Mobile Hero Section with Background Image */}
                        <div className="relative w-full">
                            {/* Top bar: Logo + Close */}
                            <div className="absolute top-4 left-4 right-4 z-20 flex justify-between">
                                <Link href="/" aria-label="Go to home">
                                    <MobileLogo className="w-[200px] h-[35px]" onClick={() => router.push("/")} />
                                </Link>
                                <button onClick={() => ""} aria-label="Close">
                                    <Cross1Icon className="w-6 h-6 text-white" />
                                </button>
                            </div>
                            {/* Welcome message */}
                            {/* <h2 className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 text-white text-2xl font-semibold">
                                        Welcome back
                                    </h2> */}
                        </div>
                        {/* Form Section */}
                        <div className="max-w-md w-full mx-auto  px-10">
                            {/* <Image src={logo} alt="Instacars Logo" width={120} height={30} className="mb-10" /> */}
                            <h2 className="text-2xl font-semibold mb-6 text-center"> Welcome back</h2>
                            <h2 className="text-2xl font-semibold mb-6 text-center">Create your account</h2>

                            <div className="space-y-6 w-full mx-auto" >
                                {/* Email Field */}
                                <div className='max-w-[373px] '>
                                    <label className="block mb-2 text-sm">Email address</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full py-3 px-5 text-white placeholder-gray-400 bg-transparent border border-white rounded-full focus:outline-none"
                                        placeholder="Type your email address  max-w-[373px] max-h-[53px]"
                                    />
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </div>

                                {/* Password Field */}
                                <div className="relative  max-w-[373px] ">
                                    <label className="block mb-2 text-sm">Password</label>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full py-3 px-5 pr-12 text-white placeholder-gray-400 bg-transparent border border-white rounded-full focus:outline-none"
                                        placeholder="Type your password."
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-4 top-[50px]"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label="Toggle password visibility"
                                    >
                                        {showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
                                    </button>

                                    {/* Static rule comment */}
                                    <p className="text-xs text-gray-400 mt-1">
                                        Your password must be at least 8 characters and include a number or symbol.
                                    </p>

                                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                                </div>

                                {/* Retype Password Field */}
                                <div className="relative  max-w-[373px]">
                                    <label className="block mb-2 text-sm">Retype password</label>
                                    <input
                                        type={showRetype ? 'text' : 'password'}
                                        value={retypePassword}
                                        onChange={(e) => setRetypePassword(e.target.value)}
                                        className="w-full py-3 px-5 pr-12 text-white placeholder-gray-400 bg-transparent border border-white rounded-full focus:outline-none"
                                        placeholder="Type your password."
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-4 top-[50px]"
                                        onClick={() => setShowRetype(!showRetype)}
                                        aria-label="Toggle retype password visibility"
                                    >
                                        {showRetype ? <EyeOpenIcon /> : <EyeClosedIcon />}
                                    </button>
                                    {errors.retype && <p className="text-red-500 text-xs mt-1">{errors.retype}</p>}
                                </div>

                                {/* Submit Button */}
                                <button
                                    onClick={handleSubmit}
                                    disabled={!isFormValid}
                                    className={`w-full py-3 rounded-full font-semibold transition  max-w-[373px] max-h-[53px] ${isFormValid
                                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                        : 'bg-[#27272B] text-[rgba(255,255,255,0.5)]  cursor-not-allowed'
                                        }`}
                                >
                                    Continue
                                </button>
                            </div>

                            <p className="text-sm mt-6 text-gray-400">
                                Already have an account?{' '}
                                <a href="/signin" className="text-[#107CFE]">Log in</a>
                            </p>
                        </div>
                        {/* footer */}
                        <div className="flex justify-center gap-3 text-[#EFF6FF]">
                            <a href="/privacy-policy" target="_blank" className="underline hover:text-white">Privacy policy</a>
                            <span>|</span>
                            <a href="/terms-of-use" target="_blank" className="underline hover:text-white">Terms of service</a>
                        </div>
                    </div>
                    // </div>
                    :
                    <div className="w-full max-w-md mx-auto flex flex-col justify-between min-h-screen py-6 bg-[#121317]">
                        {/* Top */}
                        <div>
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
                        <div className="max-w-md w-full mx-[20px] ">
                            {/* <Image src={logo} alt="Instacars Logo" width={120} height={30} className="mb-10" /> */}
                            <h2 className="text-[25px] texxt-[600] mb-6">Create your account</h2>

                            <div className="space-y-6  max-w-[373px]" >
                                {/* Email Field */}
                                <div >
                                    <label className="block mb-2 text-[15px] text-[500]">Email address</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full py-3 px-5 text-white placeholder-gray-400 bg-transparent border border-white rounded-full focus:outline-none"
                                        placeholder="Type your email address "
                                    />
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </div>

                                {/* Password Field */}
                                <div className="relative  max-w-[373px] ">
                                    <label className="block mb-2 text-[15px] text-[500]">Password</label>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full py-3 px-5 pr-12 text-white placeholder-gray-400 bg-transparent border border-white rounded-full focus:outline-none"
                                        placeholder="Type your password."
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-4 top-[50px]  max-w-[373px] max-h-[53px]"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label="Toggle password visibility"
                                    >
                                        {showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
                                    </button>

                                    {/* Static rule comment */}
                                    <p className="text-xs text-gray-400 mt-1">
                                        Your password must be at least 8 characters and include a number or symbol.
                                    </p>

                                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                                </div>

                                {/* Retype Password Field */}
                                <div className="relative">
                                    <label className="block mb-2 text-[15px] text-[500]">Retype password</label>
                                    <input
                                        type={showRetype ? 'text' : 'password'}
                                        value={retypePassword}
                                        onChange={(e) => setRetypePassword(e.target.value)}
                                        className="w-full py-3 px-5 pr-12 text-white placeholder-gray-400 bg-transparent border border-white rounded-full focus:outline-none"
                                        placeholder="Type your password."
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-4 top-[50px]  max-w-[373px] max-h-[53px]"
                                        onClick={() => setShowRetype(!showRetype)}
                                        aria-label="Toggle retype password visibility"
                                    >
                                        {showRetype ? <EyeOpenIcon /> : <EyeClosedIcon />}
                                    </button>
                                    {errors.retype && <p className="text-red-500 text-xs mt-1">{errors.retype}</p>}
                                </div>

                                {/* Submit Button */}
                                <button
                                    onClick={handleSubmit}
                                    disabled={!isFormValid}
                                    className={`w-full py-3 rounded-full font-semibold transition  max-w-[373px] max-h-[53px] ${isFormValid
                                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                        : 'bg-[#27272B] text-[#FFFFFF88]  text-[15px] text-[500] cursor-not-allowed'
                                        }`}
                                >
                                    Continue
                                </button>
                            </div>

                            <p className="text-[15px] text-[500] mt-6 text-gray-400">
                                Already have an account?{' '}
                                <a href="/signin" className="text-[#107CFE]">Log in</a>
                            </p>
                        </div>
                        <p className="text-[12px] text-gray-400 mt-6 max-w-[373px] ">
                            By signing up for an Instacars account, you agree to our{' '}
                            <a href="/privacy-policy" target="_blank" className="underline text-white hover:text-[#107CFE]">
                                Privacy Policy
                            </a>{' '}
                            and{' '}
                            <a href="/terms-of-use" target="_blank" className="underline text-white hover:text-[#107CFE]">
                                Terms of Service
                            </a>.
                        </p>

                    </div >}
                {/* Right Side: Background Image with Overlay */}
                {
                    !isMobile ? <div className="hidden md:flex md:w-1/2 relative">
                        <Image
                            src={signupImage}
                            alt="Driving"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 z-10" />
                    </div> : ""
                }
                {isAlert ? <CustomAlert setHideAlert={(() => { setIsAlert(false) })} content={content} variant={variant} /> : ""}

            </div>

        );
    }
}
