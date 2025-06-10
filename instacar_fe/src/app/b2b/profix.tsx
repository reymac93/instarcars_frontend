"use client";

import React from "react";
import Image from "next/image";
import heroStatsImg from "@/assets/images/landing/profit.png"; // Replace with your image path
import { ArrowRightIcon } from "@radix-ui/react-icons";

const ProfitsSection = () => {
    return (
        <div className="text-white pt-10 px-6 mx-5 flex flex-col items-center">
            {/* Headline */}
            <h2 className="text-2xl md:text-4xl font-semibold text-center mb-8">
                Maximize profits & customer retention <br />
                <span className="text-gray-300">with Kaia Automotive Intelligence</span>
            </h2>
            {/* Stats Row */}
            <div className="flex flex-col xl:flex-row justify-center gap-12 mb-16 text-center max-w-3xl ">
                <div>
                    <h3 className="text-3xl font-bold">38%</h3>
                    <p className="text-sm text-gray-400">Increase in revenue month over month</p>
                </div>
                <div>
                    <h3 className="text-3xl font-bold">3X</h3>
                    <p className="text-sm text-gray-400">More qualified leads per dealership</p>
                </div>
                <div>
                    <h3 className="text-3xl font-bold">92%</h3>
                    <p className="text-sm text-gray-400">Of inquiries moved to sales within weeks</p>
                </div>
            </div>

            {/* Image + Overlay Text */}
            <div className="relative w-full rounded-2xl overflow-hidden shadow-lg mb-8 max-w-5xl h-[700px] border border-[#1f1f1f]">
                <Image
                    src={heroStatsImg}
                    alt="Team using Kaia"
                    className="rounded-sm w-full h-full object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 z-10" />
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 max-w-3xl text-center">
                    <h3 className="text-xl md:text-2xl font-semibold mb-2">Let Kaia do the heavy lifting</h3>
                    <p className="text-sm md:text-base text-gray-300 mb-4 min-w-[500px]">
                        Find out how leading dealerships are using Kaia to boost sales by 27%, hit 98% customer satisfaction, and cut costs by 22% — all while doing more with less.
                    </p>
                    <button className="flex items-center gap-2 px-5 py-2 border border-blue-500 text-blue-500 rounded-full hover:bg-blue-600 hover:text-white transition mx-auto">
                        Learn more <ArrowRightIcon />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfitsSection;
