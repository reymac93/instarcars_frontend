"use client";

import React, { useState, useEffect } from 'react';
import { redirect } from "next/navigation";
interface FaqItem {
  question: string;
  answer: string;
}
const FAQPage = () => {
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      return redirect("/signin");
    }
  }, [])
  const faqs: FaqItem[] = [
    {
      question: "How does Instacars work?",
      answer:
        "Instacars is Canada's best online search platform to find new and used cars in your area. We work directly with car dealers to get you the best possible rates. Once you find a car you like, just fill in the information and the dealers will directly reach out to you. You have an option to choose from contact over Phone, WhatsApp or email. It's just that simple!",
    },
    {
      question: "Does Instacars charge any fees?",
      answer:
        "Instacars is Canada's best online search platform to find new and used cars in your area. We work directly with car dealers to get you the best possible rates.",
    },
    {
      question: "There soo many used cars listed here. Are they all in good?",
      answer:
        "Instacars is Canada's best online search platform to find new and used cars in your area. We work directly with car dealers to get you the best possible rates.",
    },
    {
      question: "How are Instacars prices so great?",
      answer:
        "Instacars is Canada's best online search platform to find new and used cars in your area. We work directly with car dealers to get you the best possible rates.",
    },
  ];

  return (
    <div className='details:flex items-center details:justify-between font-normal text-white  w-[348px] sm:w-[372.7px] md:w-[581px] mt-[51px] details:mt-[90px] '>
      <div className='pb-8 '>
        <h2 className='text-xl text-white font-bold text-left mb-8'>
          Frequently Asked Questions🤔
        </h2>
        <div className='space-y-[29px]'>
          {faqs.map(faq => (
            <div key={faq.question}>
              <h3 className='text-lg text-white font-medium mb-[6px]'>
                {faq.question}
              </h3>
              <p className='text-gray-300'>{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
