import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@radix-ui/react-icons";
import { useEffect, useRef, useState } from "react";
import { ChatWidths, ScreenWidths } from "@/lib/consts";
import Card from "./Card";
import ScrollDots from "./ScrollDots";

const SamplePrevArrow = ({ onClick }: { onClick: () => void }) => {
  return (
    <div
      className={`
        items-center justify-center bg-white rounded-full w-9 h-9 shadow-[0px_3px_6px_#12131780] 
        absolute top-1/3 -left-2 transform -translate-y-1/3 max-w-9 z-40 cursor-pointer hidden md:flex 
        ${onClick === null ? "!hidden" : "hidden md:flex"}
      `}
      onClick={onClick}
    >
      <ArrowLeftIcon
        width={24}
        height={24}
        className='text-[#2d4046] text-center'
      />
    </div>
  );
};

const SampleNextArrow = ({ onClick }: { onClick: () => void }) => {
  return (
    <div
      className={`
        items-center justify-center bg-white rounded-full w-9 h-9 shadow-[0px_3px_6px_#12131780] 
        absolute top-1/3 -right-2  transform -translate-y-1/3 max-w-9 z-40 cursor-pointer hidden md:flex 
        ${onClick === null ? "!hidden" : "hidden md:flex"}
      `}
      onClick={onClick}
    >
      <ArrowRightIcon
        width={24}
        height={24}
        className='text-[#2d4046] text-center'
      />
    </div>
  );
};

const CARD_WIDTH = 256;
const GAP = 8;

const Carousel = ({
  cars = [],
  sendMessage,
  setMessages,
  setIsLoading,
  scrollToBottom,
  setSelectedCar,
}: {
  cars: any[];
  sendMessage: (message: string) => void;
  setMessages: (messages: any) => void;
  setIsLoading: (isLoading: boolean) => void;
  scrollToBottom: () => void;
  setSelectedCar: (car: any) => void;
}) => {
  const carouselContainerRef = useRef<HTMLDivElement | null>(null);

  const [isClientMobile, setIsClientMobile] = useState<boolean>(false);
  const [cardHeight, setCardHeight] = useState<number>(0);
  const [gap, setGap] = useState<number>(GAP);
  const [dots, setDots] = useState<number>(0);
  const [selectedDot, setSelectedDot] = useState<number>(0);
  const isScrollingRef = useRef<boolean>(false);
  const isScrollEndCalledRef = useRef<boolean>(false);
  const isManualScrolledRef = useRef<boolean>(false);
  const stepsRef = useRef<number[]>([]);

  useEffect(() => {
    setInitialValues();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setInitialValues();
    };

    const handleManualScroll = () => {
      isManualScrolledRef.current = true; // Indicating the scroll was triggered manually
    };

    const getCurrentDot = () => {
      const div = carouselContainerRef.current;

      if (!div || !stepsRef.current || stepsRef.current.length === 0) return 0;

      for (let i = 0; i < stepsRef.current.length - 1; i++) {
        if (div.scrollLeft >= stepsRef.current[i] && div.scrollLeft < stepsRef.current[i + 1]) {
          const w = stepsRef.current[i + 1] - div.scrollLeft;

          if (i === stepsRef.current.length - 2 && div.scrollLeft + div.clientWidth >= div.scrollWidth) {
            return stepsRef.current.length - 1;
          }

          return w >= (div.clientWidth / 2) ? i : (i + 1);
        }
      }

      return stepsRef.current.length - 1;
    }

    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      if (isScrollEndCalledRef.current) {
        // console.log("Scrolling still ...");
        return;
      }

      isScrollEndCalledRef.current = true;
      isScrollingRef.current = true;

      scrollTimeout = setTimeout(() => {
        isScrollEndCalledRef.current = false;
        isScrollingRef.current = false;

        const div = carouselContainerRef.current;
        if (isManualScrolledRef.current && div) {
          const currentDot = getCurrentDot();
          setSelectedDot((prev) => {
            return prev !== currentDot ? currentDot : prev;
          });
        }
      }, isClientMobile ? 800 : 500);
    };

    window.addEventListener("resize", handleResize);
    carouselContainerRef.current?.addEventListener("scroll", handleScroll);
    carouselContainerRef.current?.addEventListener("mousedown", handleManualScroll);
    carouselContainerRef.current?.addEventListener("touchstart", handleManualScroll);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
      carouselContainerRef.current?.removeEventListener("scroll", handleScroll);
      carouselContainerRef.current?.removeEventListener("mousedown", handleManualScroll);
      carouselContainerRef.current?.removeEventListener("touchstart", handleManualScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const makeSteps = (dots: number, cardsPerScreen: number, gap: number = 8) => {
    return Array.from({ length: dots }, (_, i) =>
      (CARD_WIDTH + gap) * i * cardsPerScreen
    );
  }

  const setInitialValues = () => {
    setIsClientMobile(false);
    setGap(GAP);
    let d = cars.length;

    let calculatedSteps: number[];
    if (window.innerWidth >= ScreenWidths.XLargeDesktop) {
      const gap = (ChatWidths.XLargeDesktop - CARD_WIDTH * 3) / 2;
      d = Math.ceil(cars.length / 3);
      setGap(gap);
      calculatedSteps = makeSteps(d, 3, gap);
    } else if (window.innerWidth >= ScreenWidths.Tablet) {
      d = Math.ceil(cars.length / 2);
      calculatedSteps = makeSteps(d, 2);
    } else {
      d = cars.length;
      calculatedSteps = makeSteps(d, 1);
      setIsClientMobile(true);
    }

    stepsRef.current = calculatedSteps;
    setDots(d);
    setSelectedDot(0);

    if (carouselContainerRef.current) {
      if (d === 1) {
        carouselContainerRef.current.style.display = "flex";
        carouselContainerRef.current.style.justifyContent = "center";
      }
      setCardHeight(carouselContainerRef.current.clientHeight);
    }
  };

  const onClickArrow = (direction: "left" | "right") => {
    if (
      (direction === "left" && selectedDot === 0) ||
      (direction === "right" && selectedDot === (dots - 1)) ||
      isScrollingRef.current
    ) {
      return;
    }

    isScrollingRef.current = true;
    isManualScrolledRef.current = false;
    const newDot = direction === "left" ? selectedDot - 1 : selectedDot + 1;
    carouselContainerRef.current?.scrollTo({
      left: stepsRef.current[newDot],
      behavior: "smooth"
    });
    setSelectedDot(newDot);
  }

  const onClickDot = (index: number) => {
    if (isScrollingRef.current) {
      return;
    }

    isScrollingRef.current = true;
    isManualScrolledRef.current = false;
    carouselContainerRef.current?.scrollTo({
      left: stepsRef.current[index],
      behavior: "smooth"
    });
    setSelectedDot(index);
  }

  return (
    <div className="relative">
      <div
        ref={carouselContainerRef}
        className='
          my-5 details:my-[35px] relative overflow-x-scroll scrollbar-none 
          w-[100vw] lg:w-[688px] xl:w-[740px] xl:mx-auto 2xl:w-[793px]
        '
        style={{
          minHeight: "356px", boxSizing: "border-box",
          marginLeft: isClientMobile ? `-5vw` : 'unset',
          marginRight: isClientMobile ? `-5vw` : 'unset'
        }}
      >
        <div
          className={`flex w-fit gap-[${gap}px] overflow-hidden`}
          style={{
            paddingLeft: isClientMobile ? `5vw` : 'unset',
            paddingRight: isClientMobile ? `5vw` : 'unset',
            gap: `${gap}px`
          }}
        >
          {
            cars.map(car => {
              return (
                <Card
                  key={car.id}
                  car={car}
                  sendMessage={sendMessage}
                  setMessages={setMessages}
                  setIsLoading={setIsLoading}
                  scrollToBottom={scrollToBottom}
                  onCarClick={setSelectedCar}
                  style={{ height: cardHeight ? `${cardHeight}px` : 'unset', overflow: "hidden" }}
                />
              );
            })
          }
        </div>
      </div>
      <ScrollDots count={dots} activeIndex={selectedDot} onDotClick={onClickDot} />
      <div>
        <SamplePrevArrow onClick={selectedDot > 0 ? () => onClickArrow("left") : null} />
        <SampleNextArrow onClick={selectedDot < (dots - 1) ? () => onClickArrow("right") : null} />
      </div>
    </div>
  );
};

export default Carousel;
