"use client";
import React from "react";
import Image from "next/image";
import Logo from "@/assets/logo/iclogolongdarkmode.svg"; // adjust if necessary
import Link from "next/link";

export default function SetPwdPage() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-[#121317] text-white px-4">
            <div className="w-full max-w-lg bg-zinc-900 p-8 rounded-2xl shadow-xl text-center">
                {/* Logo */}
                <div className="flex justify-center mb-8">
                    <Image src={Logo} alt="Instacars Logo" width={120} height={30} />
                </div>

                {/* Title */}
                <h1 className="text-2xl font-semibold mb-4">

                </h1>

                {/* Description */}
                <p className="text-gray-300 mb-8">
                    We received a request to reset your Instacars password.
                </p>

                {/* CTA Button */}
                <Link href="/reset">
                    <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-full transition  max-w-[373px] max-h-[53px]">
                        Reset Password
                    </button>
                </Link>

                {/* Extra Info */}
                <p className="text-sm text-gray-400 mt-8">
                    If you didn’t request this, you can ignore this email — <br />
                    your password will remain unchanged.
                </p>

                <p className="text-sm text-gray-500 mt-6">
                    Thanks, <br />
                    <span className="font-medium">The Instacars Team</span>
                </p>
            </div>
        </div>
    );
}
