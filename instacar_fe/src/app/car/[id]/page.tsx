"use client";

import Link from "next/link";
import { ChevronLeftIcon } from "@radix-ui/react-icons";
import { redirect } from "next/navigation";

import AboutNote from "@/components/car/AboutNote";
import Calculator from "@/components/car/Calculator";
import Calendar from "@/components/car/Calendar";
import Condition from "@/components/car/Condition";
import Features from "@/components/car/Features";
import Slider from "@/components/car/Slider";
import VehicleDetails from "@/components/car/VehicleDetails";
import VehicleNotFound from "@/components/car/VehicleNotFound";
import ToolTip from "@/components/ui/toolTip";
import { getCarDetails } from "@/lib/api";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import NoteModal from "@/components/car/modals/NoteModal";
import DetailsModal from "@/components/car/modals/DetailsModal";
import FeaturesModal from "@/components/car/modals/FeaturesModal";
import ConditionModal from "@/components/car/modals/ConditionModal";
import BookingModal from "@/components/car/modals/BookingModal";
import DetailedLoader from "@/components/car/loader/DetailedPageLoader";
import SwiperMobile from "@/components/car/SwiperMobile";
import TopBanner from "@/components/common/TopBanner";
import {
  Close,
  IcFacebook,
  IcInstagram,
  IcLinkedIn,
  Menu,
  IcReddit,
  IcSnapchat,
  IcSpotify,
  IcTikTok,
  IcX,
  IcYouTube,
} from "@/components/ui/icons";
import Footer from "@/components/common/Footer";
import Arrow from "@/assets/icons/listingPage/carArrowRight.svg";
import Logo from "@/assets/utility/ic-logo-long.svg";
import LogoShort from "@/assets/utility/ic-logo-short.svg";
import { socialIcons, navLinks } from "@/assets/data";
import { useGlobal } from "@/lib/contexts/GlobalContext";
import { COPYRIGHT, ScreenWidths } from "@/lib/consts";

const CarDetailsPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const { gCarData, setGCarData } = useGlobal();

  // const [gCarData, setCar] = useState(gCarData);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stateOfModal, setStateOfModal] = useState({ state: false, modalType: "" });
  const [imageOk, setImageOk] = useState(false);
  const [dateSelected, setDateSelected] = useState([0, 0, 0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [detailsScreen, setDetailsScreen] = useState(null);
  const [firstMenu, setFirstMenu] = useState(true);

  const menuMain: any = useRef();
  const menuModal: any = useRef();
  const menuModalInside: any = useRef();
  const logoDiv: any = useRef();
  const menuBg: any = useRef();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      return redirect("/signin");
    }
    setDetailsScreen(window.innerWidth < ScreenWidths.XLargeDesktop);

    const handleResize = () => {
      setDetailsScreen(window.innerWidth < ScreenWidths.XLargeDesktop);
    };

    window.addEventListener("resize", handleResize);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (menuOpen && detailsScreen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflowY = "auto";
    }

    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflowY = "auto";
    };
  }, [menuOpen, detailsScreen]);

  useEffect(() => {
    async function isUrlOk(url: any): Promise<any> {
      const img = new Image();
      img.src = url;
      return new Promise(resolve => {
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
      });
    }
    isUrlOk(gCarData.media?.images[0]).then((res: any) => {
      setImageOk(res);
    });
  }, [gCarData.media?.images[0]]);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        if (gCarData["_id"] !== id) setLoading(true);
        const data = await getCarDetails(id);
        if (data) {
          setGCarData(data);
        }
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  useEffect(() => {
    const menuMainCurr = menuMain.current;
    const menuModalCurr = menuModal.current;
    const menuModalInsideCurr = menuModalInside.current;
    const logoDivCurr = logoDiv.current;
    const menuBgCurr = menuBg.current;

    if (menuModalCurr && !detailsScreen) {
      if (menuOpen) {
        setTimeout(() => {
          menuMainCurr.classList.remove("hidden");
          menuMainCurr.classList.add("flex");
          menuModalCurr.style.opacity = "100%";
          menuBgCurr.classList.remove("hidden");
          menuBgCurr.classList.add("flex");
        }, 1);
        setTimeout(() => {
          menuModalCurr.style.width = "374px";
          menuModalCurr.style.height = "77px";
          menuBgCurr.style.opacity = "50%";
          logoDivCurr.style.opacity = "100%";
        }, 150);
        setTimeout(() => {
          menuModalCurr.style.height = "562px";
        }, 300);
        setTimeout(() => {
          menuModalInsideCurr.style.opacity = "100%";
        }, 800);
      } else if (!firstMenu) {
        setTimeout(() => {
          menuMainCurr.classList.remove("hidden");
          menuMainCurr.classList.add("flex");
          menuModalCurr.style.opacity = "100%";
          menuBgCurr.classList.remove("hidden");
          menuBgCurr.classList.add("flex");
          menuModalCurr.style.width = "374px";
          menuModalCurr.style.height = "562px";
          menuBgCurr.style.opacity = "50%";
          logoDivCurr.style.opacity = "100%";
          menuModalInsideCurr.style.opacity = "100%";
        }, 0);
        setTimeout(() => {
          menuModalInsideCurr.style.opacity = "0%";
        }, 1);
        setTimeout(() => {
          menuModalCurr.style.height = "77px";
        }, 200);
        setTimeout(() => {
          logoDivCurr.style.opacity = "0%";
          menuBgCurr.style.opacity = "0%";
        }, 300);
        setTimeout(() => {
          menuModalCurr.style.opacity = "0%";
        }, 500);
        setTimeout(() => {
          menuMainCurr.classList.add("hidden");
          menuMainCurr.classList.remove("flex");
          menuBgCurr.classList.add("hidden");
          menuBgCurr.classList.remove("flex");
        }, 800);
        setTimeout(() => {
          menuModalCurr.style.width = "250px";
          menuModalCurr.style.height = "50px";
        }, 750);
      }
    }
  }, [menuOpen, detailsScreen]);

  function modalReturn(types: string, setStateOfModal: any, id: any): any {
    switch (types) {
      case "modalNote":
        return <NoteModal car={gCarData} setStateOfModal={setStateOfModal} />;
      case "modalDetails":
        return <DetailsModal setStateOfModal={setStateOfModal} car={gCarData} />;
      case "modalFeatures":
        return <FeaturesModal setStateOfModal={setStateOfModal} car={gCarData} />;
      case "modalCondition":
        return <ConditionModal setStateOfModal={setStateOfModal} car={gCarData} />;
      case "modalBook":
        return (
          <BookingModal
            setStateOfModal={setStateOfModal}
            id={id}
            dateSelected={dateSelected}
          />
        );
    }
  }

  function toLocation(location: string) {
    let returnStr: any = "";

    try {
      let arr = location.split("%20");

      for (let i = 0; i < arr.length; i++) {
        returnStr +=
          String(arr[i]).charAt(0).toUpperCase() +
          String(arr[i]).slice(1) +
          " ";
      }
      returnStr = returnStr.substring(0, returnStr.length - 1);
      return returnStr;
    } catch (err) { }
  }

  if (error) {
    return <VehicleNotFound />;
  } else if (loading) {
    return <DetailedLoader />;
  }

  function MenuExpanded() {
    const handleCloseClick = () => {
      setMenuOpen(false);
    };

    return (
      <div
        ref={menuMain}
        className='w-max h-max justify-center z-[9999] absolute -mt-14 -ml-[138px] hidden'
      >
        <div className='w-[360px] h-max  absolute flex justify-end'>
          <div
            ref={menuModal}
            className='w-0 h-0 shadow-[0_4px_20px_0px_rgba(0,0,0,0.15)] max-h-[411.23px] max-w-[360px] bg-menu-gradient  flex-col items-center justify-center px-5 mb-4  z-[9999] border-2 menu_border  border-transparent drop-shadow-[0px_4px_20px_rgba(0,0,0,0.15)] rounded-[12px] menuModal'
          >
            <div className='w-full h-max'>
              <div
                className=' w-full  flex justify-between items-center mt-[20px]  h-[36px] logoDiv   font-normal text-white logoDiv '
                ref={logoDiv}
              >
                <div className='flex items-center justify-center'>
                  <LogoShort className='h-8 w-[44px]' />
                </div>
                <button onClick={() => setMenuOpen(!menuOpen)}>
                  <Close className='h-[16px] w-[16px]' />
                </button>
              </div>
              <div
                className='w-max h-max opacity-0  menuModalInside'
                ref={menuModalInside}
              >
                <div className='mt-[30px] flex w-[320px] flex-col text-left font-sans text-[25px] font-bold text-white gap-[6px]'>
                  {navLinks.map((link, i) => (
                    <Link
                      key={`${link.name}-${i}`}
                      onClick={handleCloseClick}
                      className='py-[8px] hover:text-blue-200'
                      href={link.href}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const ExtraHeader = () => {
    if (detailsScreen) return;

    return (
      <>
        <div className='details:border-b h-[1px] w-full absolute top-[62px] border-divider' />
        <div className='w-full h-max absolute details:flex flex-col z-40 hidden'>
          <div className='flex h-[32px] items-center justify-between font-normal text-white w-[348px] sm:w-[372.7px] md:w-[581px] lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1458px] mx-auto '>
            <button onClick={() => router.back()}>
              <ChevronLeftIcon width={22} height={22} />
            </button>

            <button
              onClick={() => {
                router.push("/");
              }}
            >
              <Logo className='h-[32px] w-[173.18px] ' />
            </button>
            <div className='relative !z-[999]'>
              <button
                onClick={() => {
                  setMenuOpen(!menuOpen);
                  setFirstMenu(false);
                }}
              >
                <Menu />
              </button>
              <MenuExpanded />
            </div>
          </div>
        </div>
      </>
    );
  }

  const MobileHeader = () => {
    if (!detailsScreen) return;

    return (
      <div className='absolute w-full bg-gradient-to-b from-[#111216] to bg-transparent h-[155px] z-50 top-0 flex justify-between pt-[30px] px-[30px] items-start'>
        <button onClick={() => router.back()}>
          <ChevronLeftIcon width={22} height={22} />
        </button>

        <div className='flex items-center justify-center'>
          <Link className='h-[32px] -mt-2' href='/'>
            <Logo />
          </Link>
        </div>

        <div className='relative !z-[9999]'>
          <button
            onClick={() => {
              setMenuOpen(!menuOpen);
            }}
          >
            <Menu />
          </button>
          <MenuExpanded />
        </div>
      </div>
    );
  }

  const MobileMenuDialog = () => {
    if (!menuOpen || !detailsScreen) return;

    return (
      <div className='w-screen h-full top-0 bg-primary fixed flex flex-col z-50 overflow-auto'>
        <div className='flex justify-between items-center w-full px-[30px] mt-6'>
          <Link href='/'>
            <LogoShort className='w-[44px] h-8' />{" "}
          </Link>
          <button onClick={() => setMenuOpen(false)}>
            <Close className='h-[16px] w-[16px]' />
          </button>
        </div>
        <div className='my-[30px] w-fit px-[30px] text-left flex flex-col'>
          {navLinks.map((link, i) => (
            <Link
              key={`${link.name}-${i}`}
              onClick={() => setMenuOpen(false)}
              className='pb-[17px] font-semibold text-[25px] leading-[37.5px] hover:text-blue-200 text-left '
              href={link.href}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <button className='input_border border-transparent min-h-[70px] h-[70px] rounded-[35px] border-2 mx-[30px] whitespace-nowrap flex-nowrap mb-40 md:mb-0 max-w-[373px]'>
          Dealers - Book a free Demo
        </button>

        <div className={`text-gray-400 px-[30px] pb-16 bg-primary w-full md:absolute md:bottom-0`}>
          <div className='flex flex-col space-y-[12px]'>
            <div className='flex space-x-4'>
              <Link
                href='https://substack.com/@instacars'
                className='text-white text-[16px] md:text-[16px]'
                target='_blank'
              >
                Join our newsletter
              </Link>

              <div
                style={{ backgroundColor: "#29292E" }}
                className='rounded-full w-[9px] h-[9px] my-auto'
              />

              <Link
                href='https://join.slack.com/t/outboundershq/shared_invite/zt-25npahm6v-pq0dqxSMRoBBChpoIZJktw'
                className='text-white text-[16px] md:text-[16px]'
                target='_blank'
              >
                Join our community
              </Link>
            </div>

            <div className='flex gap-x-6 flex-wrap gap-y-4 items-center'>
              {socialIcons.map((social, i) => (
                <Link
                  key={`${social}-${i}`}
                  href={social.href}
                  className='hover:text-white'
                  target='_blank'
                >
                  {<social.icon />}
                </Link>
              ))}
            </div>
          </div>
          <div className='w-full'>
            <div className='flex flex-col text-[15px] mt-[12px]'>
              <p className='text-gray-500'>
                {COPYRIGHT}
              </p>
              <div className='flex space-x-4 text-gray-500 mt-3'>
                <Link
                  href='/terms-of-use'
                  className='hover:text-white'
                >
                  Terms of Use
                </Link>
                <span>|</span>
                <Link
                  href='/privacy-policy'
                  className='hover:text-white'
                >
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {!detailsScreen && (
        <div
          ref={menuBg}
          style={{ display: menuOpen ? "flex" : "none" }}
          className={`w-full md:h-[105vh] min-h-full absolute z-[39] left-0 top-0 menuB`}
        >
          {menuOpen && (
            <div
              onClick={() => setMenuOpen(!menuOpen)}
              className='bg-black opacity-50 w-full h-full absolute flex justify-center '
            />
          )}
        </div>
      )}
      <div className={`w-full`}>
        <div
          className={`
            mb-4 details:mb-5 flex w-full items-center justify-center overflow-clip font-normal text-white 
            ${menuOpen && detailsScreen && "hidden"}
          `}
        >
          <TopBanner />
        </div>
        <>
          {
            gCarData.deleted_date || Object.keys(gCarData).length === 0 ? (
              <VehicleNotFound />
            ) : (
              <>
                <div className='h-max w-full justify-center relative'>
                  {stateOfModal.state ? (
                    <div className={`
                      fixed inset-0 flex items-center justify-center z-50 w-full bg-[rgba(0,0,0,0.55)] ${!detailsScreen && "mx-auto"}
                    `}>
                      {modalReturn(stateOfModal.modalType, setStateOfModal, id)}
                    </div>
                  ) : (
                    <></>
                  )}

                  <div className='h-max w-full flex justify-center relative '>
                    <ExtraHeader />
                    <div className='w-full h-max flex items-center flex-col '>
                      <MobileMenuDialog />
                      <div className='w-full h-[438px] details:hidden z-10'>
                        <MobileHeader />
                        <SwiperMobile car={gCarData} />
                      </div>
                      {/* h-max   flex items-start mb-6 sm:w-[372.7px] md:w-[581px] lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1458px] mx-auto */}
                      <div
                        className={`
                          h-max flex items-start mb-6 mt-6 details:mt-24 
                          ${detailsScreen
                            ? "w-full px-[30px]"
                            : "sm:w-[372.7px] md:w-[581px] lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1458px] mx-auto"
                          }
                        `}
                      >
                        <img
                          src={gCarData.dealer?.imgUrl}
                          className='w-[133px] h-[50px] mt-[8px] details:hidden hidden'
                        ></img>

                        <div className='w-full h-full flex flex-col justify-start'>
                          <h1 className='text-[25px] tracking-normal font-bold'>
                            {gCarData.name}
                          </h1>
                          <h3 className='text-[14px] font-medium'>
                            {gCarData.specs?.kilometres
                              ? Number(gCarData.specs?.kilometres).toLocaleString(
                                "en-US"
                              )
                              : "--"}{" "}
                            KM |{" "}
                            <a className='underline'>
                              {toLocation(gCarData.location?.city)},{" "}
                              {toLocation(gCarData.location?.province)}
                            </a>
                          </h3>
                        </div>
                      </div>
                      {/* here */}
                      <div
                        className={`px-[30px] ${detailsScreen
                          ? "w-full px-[30px]"
                          : "w-[374px] sm:w-[372.7px] md:w-[581px] lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1458px] mx-auto"
                          } `}
                      >
                        <div className='w-[374px] w-full h-[1px] bg-[#626268] details:hidden '></div>
                        <div className='w-[374px] h-max flex flex-col justify-between mt-6 mb-[21px] details:hidden'>
                          <span className='font-medium text-[22px] '>
                            ${Number(gCarData?.price).toLocaleString()}
                          </span>
                          {gCarData.badge?.marketValue ? (
                            <div className='flex items-center'>
                              <h3 className='text-[14px] '>
                                {gCarData.badge?.marketValue}
                              </h3>
                              <ToolTip
                                priceDesc={String(
                                  gCarData.badge?.badgeType
                                ).toUpperCase()}
                              />
                            </div>
                          ) : (
                            <></>
                          )}
                        </div>
                        <div className='w-[374px] w-full h-[1px] bg-[#626268] mb-[25px] details:hidden'></div>
                      </div>

                      <Slider car={gCarData} />
                      <div
                        className={` h-max flex justify-between details:mt-[50px]  ${detailsScreen
                          ? "w-full px-[30px]"
                          : "sm:w-[372.7px] md:w-[581px] lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1458px] mx-auto"
                          } `}
                      >
                        <div
                          className={`details:w-[654px] h-max ${detailsScreen ? "w-full" : ""
                            }`}
                        >
                          <VehicleDetails
                            car={gCarData}
                            setStateOfModal={setStateOfModal}
                          />
                          {gCarData.features?.length ? (
                            <div className='w-full bg-[#626268] h-[1px] my-[26px]'></div>
                          ) : (
                            <></>
                          )}
                          {gCarData.features?.length ? (
                            <Features
                              setStateOfModal={setStateOfModal}
                              car={gCarData}
                            />
                          ) : (
                            <></>
                          )}
                          <div className='w-full bg-[#626268] h-[1px] my-[26px] details:hidden'></div>
                          <div className='w-full h-full md:hidden details:hidden'>
                            <Calendar
                              car={gCarData}
                              dateSelected={dateSelected}
                              setDateSelected={setDateSelected}
                              setStateOfModal={setStateOfModal}
                            />
                          </div>
                          <div className='w-full bg-[#626268] h-[1px] my-[26px] md:hidden details:block'></div>

                          <Condition
                            car={gCarData}
                            setStateOfModal={setStateOfModal}
                          />
                          <div className='w-full bg-[#626268] h-[1px] my-[26px]'></div>

                          <div className='w-full h-max details:hidden '>
                            <AboutNote
                              car={gCarData}
                              setStateOfModal={setStateOfModal}
                            />
                          </div>
                          <div className='w-full bg-[#626268] h-[1px] my-[26px] details:hidden'></div>
                          <Calculator
                            car={gCarData}
                            dateSelected={dateSelected}
                            setDateSelected={setDateSelected}
                            setStateOfModal={setStateOfModal}
                          />
                          <div className='w-full bg-[#626268] h-[1px] my-[26px] details:block hidden'></div>
                          <div className='w-[654px] h-max details:block hidden'>
                            <AboutNote
                              car={gCarData}
                              setStateOfModal={setStateOfModal}
                            />
                          </div>
                        </div>
                        <div className='w-full h-full details:block hidden details:pl-[54px]'>
                          <Calendar
                            car={gCarData}
                            dateSelected={dateSelected}
                            setDateSelected={setDateSelected}
                            setStateOfModal={setStateOfModal}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      background: "linear-gradient(180deg, rgba(39, 39, 43, .9) 45%, #29292E 100%)",
                      backdropFilter: "blur(20px)",
                    }}
                    className='w-full h-[77px] fixed bottom-0 flex items-center px-[24.5px] justify-between z-40 details:hidden'
                  >
                    <span className='text-[16px]'>Book a test drive today</span>
                    <button
                      className='w-[158px] h-[50px]  rounded-[36px] bg-buttonGradient text-white text-[16px] font-semibold'
                      onClick={() => {
                        setStateOfModal({
                          state: true,
                          modalType: "modalBook",
                        });
                      }}
                    >
                      Reserve
                    </button>
                  </div>
                </div>
              </>
            )
          }
        </>
      </div>
      <Footer hideLayout={false} pathname={""} />
    </>
  );
};

export default CarDetailsPage;
