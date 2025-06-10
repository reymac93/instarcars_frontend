/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import Markdown from "react-markdown";
import Image from "next/image";
import { LoopIcon, MixerVerticalIcon } from "@radix-ui/react-icons";
import Link from "next/link";

import useWebSocket from "@/hooks/useWebSocket";
import Carousel from "./Carousel";
import LoadingDots from "../loading-dots";
import { ChatRightArrow, IcDefaultAvatar } from "../ui/icons";
import instacars from "@/assets/utility/ic-blue.png";
import FilterOptions from "./FilterOptions";
import { createChatId, getFacets } from "@/lib/api";
import ClientPortal from "../common/ClientPortal";
import FAQ from "../landing/FAQ";
import { MessageProps } from "@/lib/consts";
import OptionsMessage from "./OptionsMessage";
import AnimationCalendarModal from "./AnimationCalendarModal";
import AnimationBookingModal from "./AnimationBookingModal";
import { HistoryMessage } from './chat_history';

type Car = {
  id: string;
  title: string;
  km: number;
  sellingPrice: number;
  marketPrice: number;
  imgURL: string;
};

type AssistantText =
  | { type: "message"; content: string }
  | { type: "suggestion"; content: Car[] }
// | { type: "options"; content: string[] };

type ChatItem = {
  role: "user" | "assistant";
  text: string | AssistantText;
  consecutiveAssistantMessages?: number;
};

type InputData = {
  role: string;
  content: string;
};

export function transformChatHistory(inputs: InputData[]): ChatItem[] {
  const result: ChatItem[] = [];
  let consecutiveAssistantMessages = 0;

  inputs.forEach((input) => {
    if (input.role === "user") {
      result.push({
        role: "user",
        text: input.content
      });
      consecutiveAssistantMessages = 0;
    } else if (input.role === "assistant") {
      let parsedContent: any;

      try {
        parsedContent = eval(input.content); // NOTE: still dangerous — better: use JSON.parse if safe
      } catch (e) {
        parsedContent = input.content;
      }

      if (Array.isArray(parsedContent)) {
        if (
          typeof parsedContent[0] === "string" &&
          Array.isArray(parsedContent[1])
        ) {
          // Format: [messageText, carsArray]
          consecutiveAssistantMessages += 1;
          result.push({
            role: "assistant",
            text: {
              type: "message",
              content: parsedContent[0],
            },
            consecutiveAssistantMessages
          });

          consecutiveAssistantMessages += 1;
          result.push({
            role: "assistant",
            text: {
              type: "suggestion",
              content: parsedContent[1],
            },
            consecutiveAssistantMessages
          });

        } else if (parsedContent.every((item: any) => typeof item === "string")) {
          // ✅ FIXED: array of strings like multiple assistant messages
          parsedContent.forEach((line: string) => {
            consecutiveAssistantMessages += 1;
            result.push({
              role: "assistant",
              text: {
                type: "message",
                content: line,
              },
              consecutiveAssistantMessages
            });
          });

        }
      } else {
        // Simple assistant message
        consecutiveAssistantMessages += 1;
        result.push({
          role: "assistant",
          text: {
            type: "message",
            content: input.content
          },
          consecutiveAssistantMessages
        });
      }
    }
  });

  return result;
}


type RawMessage = {
  message_id: string;
  chat_id: string;
  message: {
    role: string;
    content: string;
  };
  type: string;
  created_at: string;
};

type OutputMessage = {
  role: string;
  content: string;
};

export function convertMessages(rawMessages?: RawMessage[] | null): OutputMessage[] {
  if (!Array.isArray(rawMessages)) {
    console.warn("convertMessages: rawMessages is not an array", rawMessages);
    return [];
  }

  return rawMessages
    .filter((msg) => msg && msg.message && typeof msg.message.role === 'string' && typeof msg.message.content === 'string')
    .map((msg) => ({
      role: msg.message.role,
      content: msg.message.content
    }));
}

const UserMessage = ({ text }: { text: string }) => {
  return (
    <div className='relative w-full flex items-start flex-row-reverse my-5 details:my-[35px]'>
      <img
        src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5rtjwAKhST9R_uAXklTo5e-5zBvbA3JXe6w&s'
        alt='user_img'
        className='w-8 h-8 object-contain rounded-full mt-2 ml-2'
      />
      <div className='mx-0 my-2 py-2 px-4  items-start rounded-[18px] max-w-[65%] w-fit break-words bg-user-chat-bubble text-[15px]'>
        {text}
      </div>
    </div>
  );
};

const AssistantMessage = ({
  text,
  showImage,
}: {
  text: string;
  showImage: boolean;
}) => {
  return (
    <div className='relative w-full flex items-start'>
      {showImage ? (
        <Image
          className='rounded-full object-contain mr-[10px] mt-2'
          width={32}
          height={32}
          alt='instacars'
          src={instacars}
        />
      ) : (
        <div className='w-8 h-8 rounded-full object-contain mr-[10px] mt-2'></div>
      )}
      <div className='assistantMessage mx-0 my-2 py-2 px-4 pr-5 items-start rounded-[18px] max-w-[65%] w-fit break-words bg-bot-chat-bubble font-medium text-[15px]'>
        <Markdown className='font-medium text-[15px]'>{text}</Markdown>
      </div>
    </div>
  );
};

const TypingMessage = () => {
  return (
    <div className=' flex flex-row items-start  self-start w-full'>
      <Image
        className='rounded-full object-contain mr-[10px] mt-2'
        width={32}
        height={32}
        alt='instacars'
        src={instacars}
      />
      <div className='my-2 px-7 py-3   bg-bot-chat-bubble max-w-[65%] w-fit  rounded-[18px] flex justify-center items-center'>
        <div className='dot-flashing'></div>
      </div>
    </div>
  );
};

const CodeMessage = ({ text }: { text: string }) => {
  return (
    <div className={"codeMessage"}>
      {text.split("\n").map((line, index) => (
        <div key={index}>
          <span>{`${index + 1}. `}</span>
          {line}
        </div>
      ))}
    </div>
  );
};

const Message = ({ role, text, consecutiveAssistantMessages, isError, onRetry, }: MessageProps & { isError?: boolean; onRetry?: () => void }) => {
  switch (role) {
    case "user":
      return (
        <div className='relative w-full flex items-start flex-row-reverse my-5 details:my-[35px]'>
          <IcDefaultAvatar
            className='w-8 h-8 object-contain rounded-full mt-2 ml-2'
          />

          <div className='mx-0 my-2 py-2 px-4 items-start rounded-[18px] max-w-[65%] w-fit break-words bg-user-chat-bubble text-[15px]'>
            {text}
          </div>
          {isError && (
            <LoopIcon
              onClick={onRetry}
              className='cursor-pointer items-center mr-2 my-auto text-red-500'
            />
          )}
        </div>
      );
    case "assistant":
      return (
        <AssistantMessage
          text={text.content}
          showImage={
            consecutiveAssistantMessages <= 1 || !consecutiveAssistantMessages
          }
        />
      );
    case "code":
      return <CodeMessage text={text} />;
    default:
      return null;
  }
};


const ConditionalMessage = ({ index, role, res, car, onOptionClick, sendMessage, setMessages, setIsLoading, scrollToBottom,
  setSelectedCar, consecutiveAssistantMessages, showOptionsMessage, showCalendarModal, setShowOptionsMessage, setShowCalendarModal,
  setBookCar, isError, onRetry, }: {
    index: number;
    role: "user" | "assistant" | "code";
    res: any;
    car?: any;
    onOptionClick: (option: string, car: any) => void;
    sendMessage: (message: string) => void;
    setMessages: (messages: any) => void;
    setIsLoading: (loading: boolean) => void;
    scrollToBottom: () => void;
    setSelectedCar: (car: any) => void;
    onBookAppointment: (formData: any) => void;
    consecutiveAssistantMessages: any;
    showOptionsMessage: any;
    showCalendarModal: boolean;
    setShowOptionsMessage: any;
    setShowCalendarModal: any;
    setBookCar: any;
    isError?: boolean;
    onRetry?: () => void;
  }) => {
  const [persistedCar] = useState(car);

  useEffect(() => {
    if (res.type === "book_appointment" && !showCalendarModal && persistedCar) {
      setBookCar(persistedCar);
      setShowCalendarModal(true);
    }
  }, [res.type]);

  if (res.type === "suggestion") {
    if (!!res.content.length) {
      return (
        <Carousel
          key={index}
          cars={res.content}
          sendMessage={sendMessage}
          setMessages={setMessages}
          setIsLoading={setIsLoading}
          scrollToBottom={scrollToBottom}
          setSelectedCar={setSelectedCar}
        />
      );
    }
    return;
  } else if (res.type === "book_appointment") {
    if (!persistedCar) {
      return (
        <Message
          key={index}
          role="assistant"
          text={{ content: "Before you can book a test drive please select one of the cars shown." }}
          consecutiveAssistantMessages={consecutiveAssistantMessages}
          isError={isError}
          onRetry={onRetry}
        />
      );
    }

    return null;
  } else if (res.type === "options") {
    useEffect(() => {
      setShowOptionsMessage(true); // ✅ runs after render
    }, []);
    if (showOptionsMessage) {
      return (
        <OptionsMessage
          key={index}
          car={persistedCar}
          options={res.content}
          onClick={onOptionClick}
          showOptionsMessage={showOptionsMessage}
        />
      );
    }
  } else {
    return (
      <Message
        key={index}
        role={role}
        text={res}
        consecutiveAssistantMessages={consecutiveAssistantMessages}
        isError={isError}
        onRetry={onRetry}
      />
    );
  }
};

const Chat = ({ initialInput = "" }: { initialInput?: string }) => {
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([])
  const [showOptionsMessage, setShowOptionsMessage] = useState(false);
  const [inputDisabled, setInputDisabled] = useState(false);
  const [consecutiveAssistantMessages, setConsecutiveAssistantMessages] = useState(0);
  const [chatID, setChatID] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [showFaqModal, setShowFaqModal] = useState(false);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showFilterOptions, setShowFilterOptions] = useState(false);
  const [selectedCar, setSelectedCar] = useState<any>(null);
  const [bookCar, setBookCar] = useState<any>(null);
  // automatically scroll to bottom of chat
  const consecutiveAssistantMessagesRef = useRef(consecutiveAssistantMessages);
  const [smallScreen, setSmallScreen] = useState(null);
  const [facetCounts, setFacetCounts] = useState(null);
  const [totalFacets, setTotalFacets] = useState(null);
  const [dateSelected, setDateSelected] = useState([0, 0, 0]);
  const [selectedFilters, setSelectedFilters] = useState({});
  const [isFixed, setIsFixed] = useState(false);
  const [arrowOpacity, setArrowOpacity] = useState(0.5);
  const initialized = useRef(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const hasSentInitialMessageRef = useRef<boolean>(false); // Track if the initial message was sent
  const [messagesHistory, setMessagesHistory] = useState([])

  const selectedFilterCount = useMemo(() => {
    let count = 0;
    for (const category in selectedFilters) {
      if (Array.isArray(selectedFilters[category])) {
        count += selectedFilters[category].filter(item => item.isChecked).length;
      } else {
        count += Object.values(selectedFilters[category]).filter(Boolean).length;
      }
    }
    return count
  }, [selectedFilters])

  const onMessageReceived = useCallback((data: any) => {
    if (data.type === "error") {
      setMessages((prev: MessageProps[]) => {
        const lastMessage = prev[prev.length - 1];
        if (lastMessage?.role === "user") {
          return prev.map((msg, index) =>
            index === prev.length - 1 ? { ...msg, isError: true } : msg
          );
        }
        return prev;
      });
      setInputDisabled(false);
      setIsLoading(false);
      return;
    }
    // display data be received by websocket 
    setMessages((prev: MessageProps[]) => {
      const lastMessage = prev[prev.length - 1];
      const isConsecutiveAssistant = lastMessage?.role === "assistant";
      const newCount = isConsecutiveAssistant
        ? consecutiveAssistantMessagesRef.current + 1
        : 1;

      setConsecutiveAssistantMessages(newCount);

      return [
        ...prev,
        {
          role: "assistant",
          text: data.message,
          consecutiveAssistantMessages: newCount,
        },
      ];
    });
    setInputDisabled(false);
    if (!data.is_last) {
      setIsLoading(true);
    } else {
      setIsLoading(false);
    }
    //  display message for testing from backend server
  }, []);

  const { isConnected, sendMessage, disconnect } = useWebSocket({ chatID, onMessageReceived });

  useEffect(() => {

    if (initialized.current) return;
    initialized.current = true;

    const fetchFacets = async () => {
      const data = await getFacets({});
      setFacetCounts(data.facets);
      setTotalFacets(data.num_found);
    };

    fetchFacets();
    setSmallScreen(window.innerWidth < 768);

    const handleResize = () => {
      setSmallScreen(window.innerWidth < 768);
    };

    const handleScroll = () => {
      if (!sectionRef.current) return;

      const sectionHeight = sectionRef.current.offsetTop + 61 + 19;
      if (window.scrollY + window.innerHeight > (sectionHeight)) {
        setIsFixed(false);
      } else {
        setIsFixed(true);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    const createChat = async () => {
      const data = await createChatId();
      setChatID(data.id);
      //   message history data from backend server 
      const chat_history = data.chat_messages;
      // Mapping over chat history
      const message_array = convertMessages(chat_history);
      // Message history data to display  filtered as properly data
      const classified_chat = transformChatHistory(message_array);
      setMessagesHistory(classified_chat)

    };

    createChat();

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    const isScrollPresent = document.body.scrollHeight > window.innerHeight;
    const sectionHeight = sectionRef.current.offsetTop;
    // if scroll present make textarea fixed
    if (isScrollPresent && (window.scrollY + window.innerHeight) < (sectionHeight + 61)) {
      setIsFixed(true);
    } else {
      setIsFixed(false);
    }
  }, []);

  useEffect(() => {
    // If the user has a chatInput in local storage, we use it as the initial message
    const initialMessages = initialInput
      ? [
        {
          role: "user",
          text: initialInput,
        },
      ]
      : messages.length > 0
        ? []
        : [
          {
            role: "assistant",
            text: { content: "Hey, I'm Kaia. Your car search assistant." },
          },
        ];
    setMessages(initialMessages);
  }, [initialInput]);

  useEffect(() => {
    consecutiveAssistantMessagesRef.current = consecutiveAssistantMessages;
  }, [consecutiveAssistantMessages]);

  useEffect(() => {
    setTimeout(() => {
      scrollToBottom();
    }, 0);
    //  you can check message whenever update message
  }, [messages]);

  useEffect(() => {
    setArrowOpacity(userInput.trim() ? 1 : 0.55);
  }, [userInput]);

  // disconnect the websocket when unmounted
  useEffect(() => {
    return () => {
      if (isConnected) {
        disconnect();
      }
    };
  }, [disconnect, isConnected]);

  useEffect(() => {
    if (isConnected && initialInput && !hasSentInitialMessageRef.current) {
      setIsLoading(true);
      sendMessage(
        JSON.stringify({
          type: "message",
          text: initialInput,
        })
      );
      hasSentInitialMessageRef.current = true

      // Once we have sent the initial message, we remove the chatInput from local storage
      localStorage.removeItem("chatInput");
    }
  }, [initialInput, isConnected]);

  const scrollToBottom = () => {
    setTimeout(() => {
      if (messagesEndRef.current && sectionRef.current) {
        sectionRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
      }
    }, 10);
  };

  const handleRetry = (message: string) => {
    sendMessage(
      JSON.stringify({
        type: "message",
        text: message,
        metadata: selectedCar ? { car_id: selectedCar?.id } : null,
      })
    );
    setIsLoading(true);
    scrollToBottom();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!userInput?.trim()) return;
    setIsSending(true);
    sendMessage(
      JSON.stringify({
        type: "message",
        text: userInput,
        metadata: selectedCar ? { car_id: selectedCar?.id } : null,
      })
    );
    setMessages(prevMessages => [
      ...prevMessages,
      { role: "user", text: userInput as any },
    ]);

    setUserInput("");
    setIsSending(false);
    setIsLoading(true);
    scrollToBottom();
  };

  const handleOptionClick = (option: string, car: any) => {
    if (!option.trim()) return;

    if (option.includes("Book")) {
      setBookCar(car);
      setShowCalendarModal(true);
      return;
    }

    sendMessage(
      JSON.stringify({
        type: "message",
        text: option,
        metadata: selectedCar ? { car_id: selectedCar?.id } : null,
      })
    );
    setMessages(prevMessages => [
      ...prevMessages,
      { role: "user", text: option },
    ]);
    setIsLoading(true);
    scrollToBottom();
    setShowOptionsMessage(false); // Hide OptionsMessage after selection
  };

  const handleBookAppointment = (formData: any) => {
    const bookAppointment = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/book-appointment/${selectedCar.id}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          }
        );
        if (!response.ok) {
          throw new Error("Failed to book appointment");
        }
        const result = await response.json();
        setMessages(prevMessages => [
          ...prevMessages,
          { role: "assistant", text: result.message },
        ]);
      } catch (error) {
        console.log("Error booking appointment:", error);
      }
    };
    bookAppointment();
  };

  return (
    <div className={"w-full h-full"}>
      <div
        ref={messagesContainerRef}
        className="
          min-h-[calc(100vh-230px)] sm:min-h-[calc(100vh-300px)] lg:min-h-[calc(100vh-360px)] 
          flex-grow overflow-visible md:overflow-y-auto md:overflow-x-clip md:p-2.5 flex flex-col order-2 
          whitespace-pre-wrap sm:mb-[61px] md:mb-[84px]
        "
      >

        {messagesHistory?.map((msg, index) =>
        (
          <ConditionalMessage
            key={index}
            index={index}
            role={msg.role}
            res={msg.text}
            car={selectedCar}
            onOptionClick={handleOptionClick}
            sendMessage={sendMessage}
            setMessages={setMessages}
            setIsLoading={setIsLoading}
            scrollToBottom={scrollToBottom}
            setSelectedCar={setSelectedCar}
            onBookAppointment={handleBookAppointment}
            consecutiveAssistantMessages={msg.consecutiveAssistantMessages}
            showOptionsMessage={showOptionsMessage}
            showCalendarModal={showCalendarModal}
            setShowOptionsMessage={setShowOptionsMessage}
            setShowCalendarModal={() => setShowCalendarModal(true)}
            setBookCar={setBookCar}
            isError={msg.isError}
            onRetry={() => handleRetry(msg.text)}
          />))
        }
        {messages.map((msg, index) =>
        (
          <ConditionalMessage
            key={index}
            index={index}
            role={msg.role}
            res={msg.text}
            car={selectedCar}
            onOptionClick={handleOptionClick}
            sendMessage={sendMessage}
            setMessages={setMessages}
            setIsLoading={setIsLoading}
            scrollToBottom={scrollToBottom}
            setSelectedCar={setSelectedCar}
            onBookAppointment={handleBookAppointment}
            consecutiveAssistantMessages={msg.consecutiveAssistantMessages}
            showOptionsMessage={showOptionsMessage}
            showCalendarModal={showCalendarModal}
            setShowOptionsMessage={setShowOptionsMessage}
            setShowCalendarModal={() => setShowCalendarModal(true)}
            setBookCar={setBookCar}
            isError={msg.isError}
            onRetry={() => handleRetry(msg.text)}
          />))
        }


        {isLoading && <TypingMessage />}
        <div ref={messagesEndRef} className='' />
      </div>

      <div className="mt-3 details:mt-8"></div>

      <div ref={sectionRef}>
        <form
          className='flex items-center w-full sm:px-0 mx-auto z-10 h-[61px] mb-[19px]'
          onSubmit={handleSubmit}
        >
          <div
            id="TypingDivSection"
            style={{ position: isFixed ? "fixed" : "relative" }}
            className={`
              ${isFixed ? "bottom-4 sm:bottom-6 lg:bottom-12" : ""} 
              flex items-center w-[90vw] md:w-[581px] lg:w-[708px] xl:w-[760px] 2xl:w-[813.4px]
            `}
          >
            <div
              onClick={e => {
                setShowFilterOptions(true);
              }}
              className='w-[56px] h-[56px] flex items-center justify-center border-2 border-border-filter-chat rounded-full aspect-square text-border-filter-chat mr-[15px] bg-primary details:bg-black cursor-pointer relative'
            >
              <MixerVerticalIcon className='h-[24px] w-[24px]' />
              {!!selectedFilterCount && (
                <div className='rounded-full w-[27px] h-[28px] py-1 px-2 text-white text-[12px] font-medium bg-buttonGradient absolute -top-2 -right-1 text-center'>
                  {selectedFilterCount}
                </div>
              )}
            </div>
            <div className='relative w-full'>
              {/* No div here{" "} */}
              <input
                type='text'
                className='py-4 px-6 min-h-[56px] overflow-hidden w-full input_border_transparent border-[2px] font-[15px]  border-transparent rounded-[40px] shadow-sm resize-none focus:outline-none '
                value={userInput || ""}
                onChange={e => setUserInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter") {
                    e.stopPropagation(); // Prevent the filter options from opening
                  }
                }}
                placeholder='Start Typing...'
                spellCheck={false}
              />
            </div>
            <button
              type='submit'
              disabled={inputDisabled}
              className='flex details:bg-black/85 w-[56px] ml-[15px] h-[56px] items-center justify-center border-[2px] border-transparent input_border_transparent  text-white rounded-full aspect-square'
            >
              {isSending ? (
                <LoadingDots />
              ) : (
                <ChatRightArrow
                  style={{
                    color: "#FFF",
                    stroke: "#27272B",
                    opacity: arrowOpacity,
                  }}
                  className='transform'
                />
              )}
              <span className='sr-only'>Send message</span>
            </button>
          </div>
        </form>
      </div>

      {smallScreen ? (
        <Link
          className=' text-center cursor-pointer w-fit mx-auto md:block details:mb-0 hidden'
          href='/faq'
        >
          <p className='text-[15px] leading-[22.5px]  font-normal underline hidden md:block  '>
            Is Instacars a legit website to buy cars from?
          </p>
        </Link>
      ) : (
        <div
          onClick={() => setShowFaqModal(true)}
          className='text-center cursor-pointer w-fit mx-auto md:block details:mb-0 hidden'
        >
          <p className='text-[15px] leading-[22.5px] font-normal underline hidden md:block'>
            Is Instacars a legit website to buy cars from?
          </p>
        </div>
      )}

      {showFilterOptions && (
        <FilterOptions
          setShowFilterOptions={setShowFilterOptions}
          sendMessage={sendMessage}
          setMessages={setMessages}
          setIsLoading={setIsLoading}
          facetCounts={facetCounts}
          totalFacets={totalFacets}
          setTotalFacets={setTotalFacets}
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
        />
      )}

      <ClientPortal selector='modal-root' show={showFaqModal}>
        <FAQ setShowModal={setShowFaqModal} />
      </ClientPortal>

      <AnimationCalendarModal
        show={showCalendarModal}
        car={bookCar}
        dateSelected={dateSelected}
        setDateSelected={setDateSelected}
        closeModal={() => setShowCalendarModal(false)}
        setShowModal={setShowBookingModal}
      />

      <AnimationBookingModal
        show={showBookingModal}
        setShowModal={({ state }) => setShowBookingModal(state)}
        bookCar={bookCar}
        dateSelected={dateSelected}
      />
    </div>
  );
};

export default Chat;