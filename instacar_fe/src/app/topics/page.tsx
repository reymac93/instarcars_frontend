"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { redirect } from "next/navigation";
import { CardData } from "@/assets/data";
import { useRouter } from "next/navigation";

const TopicsPage = () => {
  const router = useRouter();
  const [verifiedToken, setVerifiedToken] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      return redirect("/signin");
    }
    const verifyToken = async () => {
      try {
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/auth/verify`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (res.data.success) {
          setVerifiedToken(true);
        } else {
          localStorage.removeItem("token");
          redirect("/signin");
        }
      } catch (err) {
        localStorage.removeItem("token");
        redirect("/signin");
      }
    }
    if (!verifiedToken) {
      verifyToken();
    }

  }, [])
  return (
    <div className='flex flex-col w-full h-full items-center '>
      <div className='flex w-[348px] sm:w-[372.7px]]  h-8 justify-start items-start font-bold text-lg text-white mt-[51px] mb-[30px]'>
        Some topics to start with 🙌🏽
      </div>
      {CardData.map((card, index) => (
        <div key={`${index}-${card.id}`} className='carousel-item mb-[30px]'>
          <div
            style={{ backgroundColor: "#29292E" }}
            className='flex flex-col w-[348px] sm:w-[372.7px]  rounded-box justify-center items-center rounded-[18px] opacity-90'
          >
            <div className='w-[313px] h-[50px] text-white text-left mb-[20px] mt-[20px] ml-[30px] mr-[30px]'>
              {card.description}{" "}
            </div>
            <button
              onClick={() => {
                localStorage.setItem("chatInput", card.description);
                router.push(`/chat`);
              }}
              style={{ backgroundColor: "#131317" }}
              className='w-[313px] h-[43px] text-[13px] py-2 px-10 rounded-full text-white mb-[20px] hover:!bg-[#393945] transition-all '
            >
              Start with this...
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TopicsPage;
