import React, { useEffect, useRef, useState } from "react";
import { Close, IconChevronUpDown } from "../ui/icons";
import { ChevronDownIcon, ChevronUpIcon } from "@radix-ui/react-icons";
interface FaqItem {
  question: string;
  answer: string;
}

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
    question: "There are so many used cars listed here. Are they all good?",
    answer:
      "Yes, all the used cars listed on our platform are thoroughly inspected and certified by our team of experts to ensure they meet the highest standards of quality and safety.",
  },
  {
    question: "How are Instacars prices so great?",
    answer:
      "Instacars is Canada's best online search platform to find new and used cars in your area. We work directly with car dealers to get you the best possible rates.",
  },
  {
    question: "Why do so many Canadians trust Instacars?",
    answer:
      "Instacars has earned the trust of many Canadians due to its commitment to providing a transparent and user-friendly car buying experience.",
  },
];

const FAQ = ({
  setShowModal,
}: {
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  useEffect(() => {
    document.body.style.overflow = "hidden"; // Disable body scroll
    return () => {
      document.body.style.overflowY = "auto"; // Re-enable body scroll on unmount
    };
  }, []);
  const handleClickOutside = (event: MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
      setShowModal(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <>
      <div className='fixed inset-0 bg-black/60 bg-opacity-10 z-40' />{" "}
      {/* Backdrop overlay */}
      <div
        ref={modalRef}
        className='fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 rounded-[25px] xl:w-[972px] xl:h-[728px] z-50 modal-border flex flex-col border-transparent bg-white'
      >
        <div className='px-7 pt-8 pb-8 flex flex-col items-center'>
          <div className='flex justify-between w-full items-center mb-6'>
            <h2 className='xl:text-[30px] leading-[30px] text-white font-bold text-center mx-auto'>
              Frequently Asked Questions🤔
            </h2>
            <button
              onClick={() => setShowModal(false)}
              className='focus:outline-none'
            >
              <Close className='h-[21px] w-[21px]' />
            </button>
          </div>

          <div className='space-y-3 w-full'>
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                onClick={() => toggleExpand(index)}
                className='px-8 py-4 border border-border-footer rounded-[25px] cursor-pointer '
              >
                <div className='flex justify-between items-center w-[100%]'>
                  <h3 className='xl:text-[24px] xl:leading-[36px] text-white font-medium '>
                    {faq.question}
                  </h3>
                  <button className=''>
                    {expandedIndex === index ? (
                      <ChevronUpIcon className='h-[40px] w-[40px]' />
                    ) : (
                      <ChevronDownIcon className='h-[40px] w-[40px]' />
                    )}
                  </button>
                </div>
                {expandedIndex === index && (
                  <p className='text-gray-300 text-[15px] leading-[22.5px] w-[90%] mt-2'>
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQ;
