"use client";

import React from "react";
import Image from "next/image";
import { ArrowRightIcon } from "@radix-ui/react-icons";
import profitImage from "@/assets/images/landing/profit.png"; // Replace with correct image path

const CustomersArea = () => {
    return (
        <div className="text-white pt-10 px-6 mx-5 flex flex-col items-center">
            <div className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-lg mb-8  border border-[#1f1f1f]  px-2 py-10 flex flex-col md:flex-row gap-8 items-center justify-around">
                {/* Left Content */}
                <div className="max-w-sm flex flex-col items-center text-center ">
                    <h2 className="text-2xl font-semibold">Customers area</h2>
                    <p className="text-gray-400 text-sm">See why your customers are loving Kaia</p>
                    <button className="border border-blue-500 text-blue-500 px-5 py-2 mt-5 rounded-full flex items-center gap-2 hover:bg-blue-600 hover:text-white transition">
                        Learn more <ArrowRightIcon />
                    </button>
                </div>
                {/* Right - Customer Images */}
                <div className="flex flex-wrap gap-4 justify-center">
                    {[...Array(4)].map((_, i) => (
                        <Image
                            key={i}
                            src={profitImage}
                            alt={`Customer ${i + 1}`}
                            className="rounded-xl w-[100px] h-[140px] object-cover"
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CustomersArea;
