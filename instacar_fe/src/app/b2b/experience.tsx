"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
    ChatBubbleIcon,
    CalendarIcon,
    LoopIcon,
    RocketIcon,
} from "@radix-ui/react-icons";
import { ArrowRightIcon } from "@radix-ui/react-icons";

import everythingImg from "@/assets/images/landing/explorer.png";
import creativeImg from "@/assets/images/landing/experience.png";
import howtoImg from "@/assets/images/landing/support.png";
import financialImg from "@/assets/images/landing/money.png";
import personalImg from "@/assets/images/landing/conversation.png";


const categories = {
    Everything: {
        title: "Let buyers explore on their terms",
        description:
            "From snapping photos to scheduling drives, these tools make car shopping feel more personal, fun, and frictionless.",
        image: everythingImg,
        features: [
            {
                icon: ChatBubbleIcon,
                title: "Invite a partner to the chat",
                desc: "Car shopping isn't solo. Let customers loop in a friend, partner, or family member so everyone's in the loop.",
                tags: ["NEW", "AI-POWERED"],
            },
            {
                icon: CalendarIcon,
                title: "Book test drives instantly",
                desc: "Book test drives on the spot. Confirmation and reminders handled.",
                tags: ["POPULAR", "AI-POWERED"],
            },
            {
                icon: LoopIcon,
                title: "Trade-in car",
                desc: "Get an instant estimate — no awkward phone calls.",
                tags: ["AI-POWERED"],
            },
            {
                icon: RocketIcon,
                title: "Payment estimator",
                desc: "Monthly payment based on credit and rates — in real time.",
                tags: ["POPULAR", "AI-POWERED"],
            },
        ],
    },
    Creative: {
        title: "Smart tools = Better experiences.",
        description:
            "These tools go beyond filters. Helping buyers find the right fit, faster!",
        image: creativeImg,
        features: [
            {
                icon: LoopIcon,
                title: "Trade-in car",
                desc: "Just answer a few quick questions and get an instant estimate — no guesswork, no awkward phone calls.",
                tags: ["NEW", "AI-POWERED"],
            },
            {
                icon: ChatBubbleIcon,
                title: "Snap & search",
                desc: "Snap a photo, and Kaia will find similar ones in your inventory.",
                tags: ["NEW", "AI-POWERED"],
            },
            {
                icon: CalendarIcon,
                title: "Discover Deals",
                desc: "Discover vehicles with current promotions and discounts tailored to your preferences.",
                tags: ["POPULAR"],
            },
            {
                icon: RocketIcon,
                title: "Suggest the right extras",
                desc: "Kaia brings up what's right at the right time — based on real buyer intent.",
                tags: ["NEW"],
            },
        ],
    },
    "How-tos": {
        title: "Support that feels human.",
        description:
            "Helpful guidance, simplified — no scripts, no handoffs.",
        image: howtoImg,
        features: [
            {
                icon: RocketIcon,
                title: "Explain trade-in process",
                desc: "From valuation to paperwork — so they stay confident and informed.",
                tags: ["POPULAR"],
            },
            {
                icon: CalendarIcon,
                title: "Book test drives instantly",
                desc: "Syncs with your calendar. Confirmations and reminders handled.",
                tags: ["POPULAR", "AI-POWERED"],
            },
            {
                icon: LoopIcon,
                title: "Guide to financing approval",
                desc: "Timelines, checklists, and pre-qual steps.",
                tags: ["AI-POWERED"],
            },
            {
                icon: ChatBubbleIcon,
                title: "Help with document uploads",
                desc: "Uploading IDs, proof of income — no follow-ups required.",
                tags: ["NEW", "AI-POWERED"],
            },
        ],
    },
    Financial: {
        title: "Make money talk easy.",
        description:
            "From payments to pre-approvals, everything's clear, quick, and pressure-free.",
        image: financialImg,
        features: [
            {
                icon: RocketIcon,
                title: "Payment estimator",
                desc: "Based on down payment, credit range, and interest — all in real time.",
                tags: ["POPULAR", "AI-POWERED"],
            },
            {
                icon: LoopIcon,
                title: "See how trade-in affects payments",
                desc: "Shows updated estimates, adjusted loan amounts, and clearer next steps.",
                tags: ["POPULAR", "AI-POWERED"],
            },
            {
                icon: CalendarIcon,
                title: "Pre-qualify without pressure",
                desc: "No hard credit check — just next steps that feel easy.",
                tags: ["POPULAR", "AI-POWERED"],
            },
            {
                icon: ChatBubbleIcon,
                title: "Incentive discovery",
                desc: "Shows offers, rebates, and promos based on buyer profile.",
                tags: ["NEW", "AI-POWERED"],
            },
        ],
    },
    Personal: {
        title: "Conversations that feel personal.",
        description:
            "Every interaction adapts to the shopper — like it was built just for them.",
        image: personalImg,
        features: [
            {
                icon: ChatBubbleIcon,
                title: "Invite a partner to the chat",
                desc: "Loop in a friend, partner, or family member.",
                tags: ["NEW", "AI-POWERED"],
            },
            {
                icon: LoopIcon,
                title: "Return visitor recognition",
                desc: "Picks up right where they left off.",
                tags: ["POPULAR", "AI-POWERED"],
            },
            {
                icon: CalendarIcon,
                title: "Personalized search",
                desc: "Understands things like \"an SUV under $40k with 7 seats\".",
                tags: ["POPULAR", "AI-POWERED"],
            },
            {
                icon: RocketIcon,
                title: "Language and tone matching",
                desc: "Matches the shopper's pace and style.",
                tags: ["POPULAR", "AI-POWERED"],
            },
        ],
    },
};

const FeatureShowcase = () => {
    const [active, setActive] = useState("Everything");
    const [openItems, setOpenItems] = useState<{ [key: number]: boolean }>({});
    const [isMobile, setIsMobile] = useState(false);
    const [isWideScreen, setIsWideScreen] = useState(false);
    useEffect(() => {
        const handleResize = () => {
            setIsWideScreen(window.innerWidth > 700);
        };

        handleResize(); // run once on mount
        window.addEventListener("resize", handleResize); // optional: track future resizes

        window.removeEventListener("resize", handleResize);

        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 1024);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    const toggleOpen = (index: number) => {
        setOpenItems((prev) => ({ ...prev, [index]: !prev[index] }));
    };

    const data = categories[active];

    return (
        <div className="text-white pt-10 px-6 mx-5 flex flex-col items-center">
            <div className="text-center max-w-5xl mb-12">
                <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                    Experience how Kaia works for you
                </h2>
                <p className="text-gray-400 text-lg">
                    Learn how Kaia handles live customer moments that lead to more sales.
                </p>
                <div
                    className={`mt-8 -mx-4 px-4 pb-5  mx-auto overflow-x-auto ${isWideScreen ? 'max-w-3xl' : 'w-[640px]'}`} style={{
                        WebkitOverflowScrolling: "touch",
                        display: "flex",
                        flexWrap: "nowrap",
                        overflowX: "auto",
                        justifyContent: "flex-start",
                        msOverflowStyle: 'none',  // Hide scrollbar IE and Edge
                        scrollbarWidth: 'none',    // Hide scrollbar Firefox
                        gap: "12px"
                    }}
                >
                    {Object.keys(categories).map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActive(cat)}
                            className={`px-4 py-2 rounded-full text-sm transition border flex-shrink-0 ${active === cat ? "bg-white text-black font-semibold" : "border-gray-600 text-gray-400 hover:border-white"}`}
                            style={{
                                minWidth: "135px",
                                height: "50px"
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>
            <div className="relative w-full max-w-5xl overflow-hidden shadow-lg mb-8 bg-[#1f1f1f] rounded-3xl border border-[#1f1f1f] px-1">
                <div className={`p-8 w-full max-w-5xl flex ${isMobile ? 'flex-col' : 'flex-col md:flex-row'} items-center justify-between gap-10`}>
                    <div>
                        <h3 className="text-2xl font-semibold">{data.title}</h3>
                        <p className="text-gray-400 text-sm max-w-lg">{data.description}</p>
                    </div>
                    {!isMobile && (
                        <button className="border border-white px-5 py-2 rounded-full text-white hover:bg-white hover:text-black transition flex items-center gap-2" >
                            Request early access <ArrowRightIcon />
                        </button>
                    )}
                </div>
                <div
                    className="w-full"
                >
                    <div className={`w-full flex ${isMobile ? 'flex-col' : 'flex-col md:flex-row'} justify-between gap-5 border border-[#1f1f1f] rounded-3xl`} >
                        <div className={`flex-1 ${isMobile ? "h-[400px]" : "h-[400px]"} mt-1 mb-2 `} >
                            <Image
                                src={data.image}
                                alt="Feature Visual"
                                className="rounded-xl object-cover"
                                style={{ height: "inherit" }}
                                priority
                            />
                        </div>
                        <div className="flex-1 space-y-6 w-full max-w-sm mx-auto">
                            {data.features.map((item, i) => (
                                <div key={i} className="bg-[#1a1a1a] rounded-xl border border-gray-700 overflow-hidden">
                                    <div className="flex items-center justify-between p-4">
                                        <div
                                            onClick={() => {
                                                // Close all other panels and toggle the current one
                                                setOpenItems((prev) => {
                                                    const allClosed = Object.keys(prev).reduce((acc, key) => ({
                                                        ...acc,
                                                        [key]: false
                                                    }), {});
                                                    return {
                                                        ...allClosed,
                                                        [i]: !prev[i]
                                                    };
                                                });
                                            }}
                                            className="flex items-center gap-3 cursor-pointer"
                                        >
                                            <item.icon className="mt-1" />
                                            <h4 className="font-medium">{item.title}</h4>
                                        </div>
                                    </div>
                                    <div className={`transition-all duration-300 ease-in-out px-4 ${openItems[i] ? "max-h-96 py-4" : "max-h-0 overflow-hidden"}`}>
                                        {item.desc && <p className="text-gray-400 text-sm mb-2">{item.desc}</p>}
                                        <div className="flex gap-2 flex-wrap">
                                            {item.tags?.map((tag, j) => (
                                                <span
                                                    key={j}
                                                    className={`text-xs font-semibold px-3 py-1 rounded-full border ${tag === "AI-POWERED"
                                                        ? "border-transparent bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white shadow"
                                                        : "border-[#2C2C2C] text-white bg-transparent"
                                                        }`}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                    {isMobile && (
                        <button className="border border-white m-5 px-5 py-2 rounded-full text-white hover:bg-white hover:text-black transition flex items-center gap-2 ">
                            Request early access <ArrowRightIcon />
                        </button>
                    )}
                </div>
            </div>
        </div >
    );
};

export default FeatureShowcase;