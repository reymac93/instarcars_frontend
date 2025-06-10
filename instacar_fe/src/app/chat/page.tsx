"use client";
import Chat from "@/components/chat/Chat";
import React, { useEffect, useState } from "react";
const ChatPage = () => {
  const [inputValue, setInputValue] = useState<any>(null);
  useEffect(() => {
    const storedInputValue =
      typeof window !== "undefined"
        ? localStorage.getItem("chatInput") || ""
        : "";
    setInputValue(storedInputValue);
  }, []);

  return (
    <div className='px-0 xs:px-0 sm:px-0 w-[90vw] md:w-[581px] lg:w-[708px] xl:w-[760px] mx-auto 2xl:w-[813.4px] mt-[1.5rem]'>
      <Chat initialInput={inputValue} />
    </div>
  );
};

export default ChatPage;
