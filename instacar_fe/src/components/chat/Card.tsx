import Link from "next/link";
import React, { CSSProperties } from "react";

type Car = {
  car: {
    id: number;
    title: string;
    km: number;
    marketPrice: number;
    sellingPrice: number;
    imgURL: string;
  };
};

type CardProps = {
  car: Car["car"];
  sendMessage: (message: string) => void;
  setMessages: (messages: any) => void;
  setIsLoading: (isLoading: boolean) => void;
  scrollToBottom: () => void;
  onCarClick: (car: Car["car"]) => void;
  className?: string;
  style?: CSSProperties;
};
const Card = ({
  car,
  sendMessage,
  setMessages,
  setIsLoading,
  scrollToBottom,
  onCarClick,
  className,
  style,
}: CardProps) => {
  const handleCardClick = () => {
    const message = `I want to know more about ${car.title}.`;
    onCarClick(car);
    sendMessage(
      JSON.stringify({
        type: "message",
        text: message,
        metadata: { car_id: car.id },
      })
    );

    setMessages(prevMessages => [
      ...prevMessages,
      { role: "user", text: message },
    ]);
    setIsLoading(true);
    scrollToBottom();
  };

  return (
    <div
      className={
        `flex flex-col min-h-[331px] overflow-auto h-full relative w-[256px] mx-0 2xl:mx-0 ${className || ""}`
      }
      style={style}
    >
      <div
        key={car.id}
        className={
          "bg-black border border-card-border p-[5px] rounded-[8px] text-white justify-between flex flex-col h-full"
        }
      >
        <div
          onClick={handleCardClick}
          className={"cursor-pointer"}
        >
          <img
            alt='car image'
            src={car.imgURL || ""}
            className={"rounded-[7px] h-[177px] w-[250px] object-cover"}
          />
          <div className={"py-[7px] flex flex-col gap-[6px] flex-1  "}>
            <h2 className={"text-[15px] leading-[22.5px] font-bold"}>
              {car.title}
            </h2>
            <p className={"font-medium text-sm leading-[21px]"}>{`${
              car.km || "0"
            } KM`}</p>
            <p className={"font-medium text-sm leading-[21px]"}>{`$${
              car.marketPrice
            } ${car.sellingPrice < car.marketPrice ? "Below market" : ""}`}</p>
          </div>
        </div>
        <div
          className={
            "border-t border-card-border py-[7px] px-[6px] text-center"
          }
        >
          <p
            className={
              "text-[15px] leading-[22.5px] text-center font-bold text-card-blue"
            }
          >{`$${car.sellingPrice}`}</p>
          <Link
            href={`/car/${car.id}`}
            target='_blank'
            className={
              "text-card-blue text-sm leading-[21px] text-center no-underline"
            }
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card;
