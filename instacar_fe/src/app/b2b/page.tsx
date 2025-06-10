"use client";

import React from "react";
import Home from "./home";
import FeatureList from "./experience";
import ProfitsSection from "./profix";
import CustomersArea from "./customerArea";
import MarqueeLogos from "@/components/landing/MarqueeLogos_landing";
const HeroSection = () => {
    return (
        <div className=" container flex w-full items-center justify-center flex-col">
            <div className="w-full" >
                <Home />
            </div>
            <div>
                <MarqueeLogos />
            </div>
            <div className="w-full" >
                <FeatureList />
            </div>
            <div className="w-full" >
                <ProfitsSection />
            </div>
            <div className="w-full" >
                <CustomersArea />
            </div>
        </div >

    );
};

export default HeroSection;
