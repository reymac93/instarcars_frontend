import { ArrowUpIcon, ChevronLeftIcon } from "@radix-ui/react-icons";
import React, { useEffect, useRef, useState } from "react";
import IcLogoShort from "@/assets/utility/ic-logo-short.svg";

const TextAreaModal = ({
  isOpen,
  onClose,
  onSubmit,
  inputValue,
  setInputValue,
}) => {
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

  const calculateFontSizeAndLineHeight = (length: number) => {
    const maxFontSize = 55; // Maximum font size
    const minFontSize = 20; // Minimum font size
    const maxLineHeight = 70; // Maximum line height
    const minLineHeight = 30; // Minimum line height
    const maxLength = 100; // Character length at which font size and line height are minimum

    // Calculate font size and line height based on length
    const fontSize = Math.max(
      minFontSize,
      maxFontSize - (length / maxLength) * (maxFontSize - minFontSize)
    );
    const lineHeight = Math.max(
      minLineHeight,
      maxLineHeight - (length / maxLength) * (maxLineHeight - minLineHeight)
    );

    return { fontSize, lineHeight };
  };

  useEffect(() => {
    const updateKeyboardHeight = () => {
      if (window.visualViewport) {
        const heightDiff = window.innerHeight - window.visualViewport.height;
        setKeyboardHeight(heightDiff > 0 ? heightDiff : 0);
      }
    };
  
    window.visualViewport?.addEventListener("resize", updateKeyboardHeight);
    updateKeyboardHeight(); // Initial call
  
    return () => {
      window.visualViewport?.removeEventListener("resize", updateKeyboardHeight);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflowY = "hidden";
      if (inputRef.current) {
        inputRef.current.focus();
      }
    } else {
      document.body.style.overflowY = "auto";
    }

    return () => {
      document.body.style.overflowY = "auto";
    };
  }, [isOpen]);
  
  if (!isOpen) return null;

  return (
    <div
      id={"txModal"}
      className='fixed flex flex-col inset-0 bg-primary w-full z-50 px-[30px] lg:hidden overflow-hidden'
      // style={{height: `${viewportHeight}px`}}
    >
      <div className={`flex h-[32px] mt-9 sm:mt-7 xl:mt-8 items-center justify-between font-normal w-full mb-12`}>
        <div onClick={onClose}>
          <ChevronLeftIcon width={22} height={22} />
        </div>
        <div className='flex items-center justify-center'>
          <IcLogoShort className='' />
          {/* <InstacarsShortie /> */}
        </div>
        <div className='relative'></div>
      </div>
      <div className='flex flex-col'>
        <textarea
          ref={inputRef}
          style={{
            fontSize: `${
              calculateFontSizeAndLineHeight(inputValue.length).fontSize
            }px`,
            lineHeight: `${
              calculateFontSizeAndLineHeight(inputValue.length).lineHeight
            }px`,
            resize: "none",
          }}
          className='
            w-full shadow-[0px_0px_6px_rgba(18,18,21,.5)] font-bold outline-none border-none 
            bg-gradient-to-br from-white to-[#107cfe] text-transparent bg-clip-text 
            placeholder:text-transparent placeholder:bg-clip-text placeholder:bg-gradient-to-br 
            placeholder:from-white placeholder:to-[#107cfe] mb-2 resize-none overflow-hidden
          '
          value={inputValue}
          onChange={e => {
            e.target.style.height = 'auto';
            e.target.style.height = `${e.target.scrollHeight}px`;
            setInputValue(e.target.value);
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          inputMode="text"
          placeholder='Start Typing...'
        />
      </div>
      <div 
        className='fixed flex justify-end right-[32px]'
        style={{ bottom: isFocused ? `${keyboardHeight + 32}px` : '32px'}}
      >
        <button
          onClick={() => {
            onSubmit(inputValue);
            onClose();
          }}
          style={{
            background: "linear-gradient(to top, #107CFE 0%, #2139BA 96%, #3B3B4B 100%)",
          }}
          className='bg-blue-500 p-2 rounded-full w-[56px] h-[56px] border-2 border-black/85 flex justify-center items-center'
        >
          <ArrowUpIcon color='white' height={21} width={27} />
        </button>
      </div>
    </div>
  );
};

export default TextAreaModal;
