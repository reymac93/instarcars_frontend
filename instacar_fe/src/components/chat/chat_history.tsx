
import { ChatRightArrow, IcDefaultAvatar } from "../ui/icons";
import { MessageProps } from "@/lib/consts";
import Image from "next/image";
import Markdown from "react-markdown";
import instacars from "@/assets/utility/ic-blue.png";
export const HistoryMessage = ({ role, text, consecutiveAssistantMessages }: MessageProps) => {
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
                    {/* {isError && (
            <LoopIcon
              onClick={onRetry}
              className='cursor-pointer items-center mr-2 my-auto text-red-500'
            />
          )} */}
                </div>
            );
        case "assistant":
            return (
                <AssistantMessage
                    text={text}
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



const AssistantMessage = ({ text, showImage, }: { text: string; showImage: boolean; }) => {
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

