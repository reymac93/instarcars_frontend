"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@radix-ui/react-icons";
import Slider from "react-slick";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { ChatRightArrow } from "../ui/icons";
import LoadingDots from "../loading-dots";
import ClientPortal from "../common/ClientPortal";
import FAQ from "./FAQ";
import { CardData } from "@/assets/data";
import TextAreaModal from "../common/TextAreaModal";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "@/styles/landing/Logos.module.css";
import { ScreenWidths } from "@/lib/consts";

function MultipleItems({ children, ref, setCurrentIndex }) {
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
    afterChange: current => {
      setCurrentIndex(current); // Update currentIndex after slide change

      // Remove the class from all slides
      document.querySelectorAll(".slick-slide").forEach(slide => {
        slide.classList.remove("margin-left-slide");
      });

      // Add the class to the current slide if it's on the second page or beyond
      if (current >= 3) {
        // Assuming 3 slides per page
        const currentSlide = document.querySelector(
          `.slick-slide[data-index="${current}"]`
        );
        if (currentSlide) {
          currentSlide.classList.add("margin-left-slide");
        }
      }
    },
  };
  return (
    <div
      style={{
        margin: "0",
        padding: "0",
      }}
      className='hero-slider-container'
    >
      <Slider ref={ref} className='' {...settings}>
        {children}
      </Slider>
    </div>
  );
}

const Card = ({ description }: { description: string }) => {
  const router = useRouter();

  return (
    <div className='bg-topicCardGradient z-10 flex h-[181px] min-w-[220px] w-[220px] flex-col items-center justify-center rounded-[18px]  '>
      <div className='mb-[6px] h-24 px-[18px] text-left text-[15px] text-white'>
        {description}
      </div>
      <div className={`hover-animation-button-container ${styles["gradient-btn-hover-container"]}`}>
        <button
          onClick={() => {
            localStorage.setItem("chatInput", description);
            router.push(`/chat`);
          }}
          style={{ backgroundColor: "#131317" }}
          className={`rounded-full px-10 py-2 text-[13px] text-white transition-all hover-animation-button ${styles["gradient-btn-hover"]}`}
        >
          Start with this...
        </button>
      </div>
    </div>
  );
};

const ChatSection = () => {
  const router = useRouter();

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [visibleCards, setVisibleCards] = useState<number>(3);
  const [inputValue, setInputValue] = useState<string>("");
  const [arrowOpacity, setArrowOpacity] = useState(0.5);
  const [isLoading, setIsLoading] = useState(false);
  const [smallScreen, setSmallScreen] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExpanded, setIsEnabled] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [detailsScreen, setDetailsScreen] = useState(null);
  const [carouselMarginLeft, setCarouselMarginLeft] = useState<number>(0);
  const [isClientMobile, setIsClientMobile] = useState<boolean>(false);
  const inputRef = useRef(null);
  const formContainerRef = useRef<HTMLDivElement>(null);
  const carouselContainerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDetailsScreen(window.innerWidth < ScreenWidths.Details);
    setIsClientMobile(window.innerWidth <= 768);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setDetailsScreen(window.innerWidth < ScreenWidths.Details);
      setIsClientMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const [isReady, setIsReady] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    if (carouselContainerRef.current && isClientMobile) {
      const { width } = carouselContainerRef.current.getBoundingClientRect();
      setCarouselMarginLeft((window.innerWidth - width) / 2);
    }

    if (carouselRef.current) {
      setIsReady(true);
      updateScrollStates(); // Initialize states
    }
  }, [isClientMobile]);
  const handleScroll = () => {
    updateScrollStates();
  };
  const updateScrollStates = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
    }
  };

  useEffect(() => {
    function isScrollPresent() {
      return (
        document.body.scrollHeight > window.innerHeight
      );
    }
    // if scroll present make textarea fixed
    if (isScrollPresent()) {
      setIsFixed(true);
    } else {
      setIsFixed(false);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!formContainerRef.current) return;

      const sectionHeight = formContainerRef.current.offsetTop + 61 + 19;
      if ((window.scrollY + window.innerHeight) > sectionHeight) {
        setIsFixed(false);
      } else {
        setIsFixed(true);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup the event listener on component unmount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleCards(1);
      } else if (window.innerWidth > 768) {
        setVisibleCards(3);
      }
    };
    handleResize();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setSmallScreen(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleScrollLeft = () => {
    if (isReady && canScrollLeft) {
      // Check if scrolling is possible
      carouselRef.current!.scrollLeft -=
        carouselRef.current!.offsetWidth * 0.75;
    }
  };

  const handleScrollRight = () => {
    if (isReady && canScrollRight) {
      // Check if scrolling is possible
      carouselRef.current!.scrollLeft +=
        carouselRef.current!.offsetWidth * 0.75;
    }
  };

  const handleMoreTopics = () => {
    setVisibleCards(prev => Math.min(prev + 3, CardData.length));
    setIsEnabled(true);
  };

  useEffect(() => {
    setCurrentIndex(0);
  }, [visibleCards]);

  useEffect(() => {
    setArrowOpacity(inputValue.trim() ? 1 : 0.55);
  }, [inputValue]);

  const handleFormSubmit = async (inputValue: string) => {
    localStorage.setItem("chatInput", inputValue);
    router.push(`/chat`);
  };

  const [showModal, setShowModal] = useState(false);

  return (
    <section
      className='flex w-full items-center justify-center'
    >
      <div className='min-h-[326px] w-[90vw] overflow-visible md:w-[581px] lg:w-[685px] xl:w-[690px]'>
        <h6 className='mb-[8px] flex h-[30px] w-full items-start justify-start text-xl font-bold text-white'>
          Some topics to start with 🙌🏽
        </h6>
        {detailsScreen ? (
          <Link
            style={{ color: "#107CFE" }}
            className='mb-[21px] flex h-[25px] w-fit items-start justify-start text-[15px] font-normal leading-[25px] cursor-pointer z-50 '
            href='/topics'
          >
            Browse more topics →
          </Link>
        ) : (
          <div
            onClick={handleMoreTopics}
            style={{ color: "#107CFE" }}
            className='mb-[21px] flex h-[25px] w-fit z-50 items-start justify-start text-[15px] font-normal leading-[25px] cursor-pointer'
          >
            Browse more topics →
          </div>
        )}
        <div
          ref={carouselContainerRef}
          className={`w-full space-y-4 transition-all duration-500 ease-[cubic-bezier(0.25, 1.25, 0.5, 1)] ${isExpanded ? "max-h-[1000px]" : "max-h-[200px]"
            }`}
        >
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className={` 
              ${isExpanded
                ? "grid grid-cols-3"
                : "carousel carousel-center overflow-scroll space-x-4"
              } 
              ${isClientMobile ? "w-[100vw]" : "w-full"}
            `}
            style={{
              marginLeft: !isExpanded ? `-${carouselMarginLeft}px` : undefined,
              marginRight: !isExpanded ? `-${carouselMarginLeft}px` : undefined,
            }}
          >
            <div
              className={`${isExpanded
                ? "grid grid-cols-[1fr_1fr_1fr] gap-[15px]"
                : "carousel-item space-x-[15px] flex"
                }`}
              style={{
                paddingLeft: !isExpanded ? `${carouselMarginLeft}px` : undefined,
                paddingRight: !isExpanded ? `${carouselMarginLeft}px` : undefined,
              }}
            >
              {CardData.map(card => (
                <Card key={card.id} {...card} />
              ))}
            </div>
          </div>
        </div>

        <div className='mt-[14px] flex h-[40px] w-full items-start justify-end bg-transparent mb-14 details:mb-28 pb-24 details:pb-0'>
          <button
            onClick={handleScrollLeft}
            disabled={!canScrollLeft || isExpanded}
            className='mr-1 flex aspect-square h-[40px] w-[40px] items-center justify-center rounded-full text-white disabled:opacity-50'
            style={{ backgroundColor: "#29292E" }}
          >
            <ArrowLeftIcon className='h-6 w-6 transform' />
            <span className='sr-only'>Send message</span>
          </button>
          <button
            onClick={handleScrollRight}
            disabled={!canScrollRight || isExpanded}
            className='flex aspect-square h-[40px] w-[40px] items-center justify-center rounded-full text-white disabled:opacity-50'
            style={{ backgroundColor: "#29292E" }}
          >
            <ArrowRightIcon className='h-6 w-6 transform' />
            <span className='sr-only'>Send message</span>
          </button>
        </div>

        <div ref={formContainerRef}>
          <form
            className='flex items-start mb-[19px] relative w-full display: flex justify-center items-center h-[61px]'
            onSubmit={async e => {
              e.preventDefault();
              if (!inputValue.trim()) return;
              try {
                await handleFormSubmit(inputValue);
                setInputValue("");
              } catch (error) {
                console.log("An error occurred in prompt form:", error);
              }
            }}
          >
            <div
              style={{
                position: isFixed ? "fixed" : "relative",
              }}
              className={`
                ${isFixed ? "bottom-4 details:bottom-6" : ""} 
                block mb-0 details:relative w-[90vw] md:w-[508px] lg:w-[615px] details:w-[686px] z-[20]
                display: flex justify-center items-center
              `}
            >
              {/* No div here{" "} */}
              <textarea
                ref={inputRef}
                className='
                  py-4 px-6 min-h-[56px] overflow-hidden w-[280px] sm:w-[343px] md:w-[508px] lg:w-[615px] mr-[15px] 
                  input_border border-[2px] font-[15px] border-transparent rounded-[28px] shadow-sm resize-none 
                  focus:outline-none flex-1 !z-[99]
                '
                value={inputValue}
                onChange={e => {
                  setInputValue(e.target.value);
                  e.target.style.height = "auto"; // Reset height
                  e.target.style.height = `${e.target.scrollHeight}px`; // Set new height
                }}
                placeholder='Start Typing...'
                spellCheck={false}
                rows={1} // Initial number of rows
                onClick={() => smallScreen && setIsModalOpen(true)}
              />
              <button
                type='submit'
                disabled={isLoading}
                style={{
                  bottom: 0,
                }}
                className='
                  flex bg-black/85 w-[56px] h-[56px] items-center justify-center 
                  border-[2px] border-transparent input_border text-white rounded-full aspect-square 
                '
              >
                {isLoading ? (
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
              </button>{" "}
            </div>
          </form>
        </div>
        <TextAreaModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          inputValue={inputValue}
          setInputValue={setInputValue}
          onSubmit={handleFormSubmit}
        />
        <div
          onClick={() => setShowModal(true)}
          className=' text-center cursor-pointer w-fit mx-auto hidden details:block'
        >
          <p className='text-[15px] leading-[22.5px]  font-normal underline  '>
            How does Instacars Work?{" "}
          </p>
        </div>

        <ClientPortal selector='modal-root' show={showModal}>
          <FAQ setShowModal={setShowModal} />
        </ClientPortal>
      </div>
    </section>
  );
};

export default ChatSection;
