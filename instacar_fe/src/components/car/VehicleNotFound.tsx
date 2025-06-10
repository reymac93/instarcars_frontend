"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import TopBanner from "../common/TopBanner";
import Footer from "../common/Footer";
import { usePathname, useRouter } from "next/navigation";
import { ChevronLeftIcon } from "@radix-ui/react-icons";
import { Close, InstacarsShortie, FullLogoIC, Menu } from "../ui/icons";
import { navLinks, socialIcons } from "@/assets/data";
import { COPYRIGHT, ScreenWidths } from "@/lib/consts";

const VehicleNotFound = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [detailsScreen, setDetailsScreen] = useState(null);
  const pathname = usePathname();
  const router = useRouter(); // Initialize the router
  const menuMain: any = useRef();
  const menuModal: any = useRef();
  const menuModalInside: any = useRef();
  const menuBg: any = useRef();

  const logoDiv: any = useRef();
  const [firstMenu, setFirstMenu] = useState(true);
  useEffect(() => {
    setDetailsScreen(window.innerWidth < ScreenWidths.Details);
  }, []);
  useEffect(() => {
    if (isMenuOpen && detailsScreen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflowY = "auto";
    }

    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflowY = "auto";
    };
  }, [isMenuOpen, detailsScreen]);

  useEffect(() => {
    const handleResize = () => {
      setDetailsScreen(window.innerWidth < ScreenWidths.Details);
    };

    window.addEventListener("resize", handleResize);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  useEffect(() => {
    if (pathname !== "/chat") {
      window.localStorage.removeItem("chatInput");
    }
  }, [pathname]);
  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
    setFirstMenu(false);
  };
  useEffect(() => {
    const menuMainCurr = menuMain.current;
    const menuModalCurr = menuModal.current;
    const menuModalInsideCurr = menuModalInside.current;
    const logoDivCurr = logoDiv.current;
    const menuBgCurr = menuBg.current;

    if (menuModalCurr && !detailsScreen) {
      if (isMenuOpen) {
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
  }, [isMenuOpen, detailsScreen]);
  function MenuExpanded() {
    const handleCloseClick = () => {
    };

    return (
      <div
        ref={menuMain}
        className='w-max h-max justify-center !z-50 absolute -mt-14 -ml-[138px] hidden'
      >
        <div className='w-[360px] h-max  absolute flex justify-end'>
          <div
            ref={menuModal}
            className='w-0 h-0 shadow-[0_4px_20px_0px_rgba(0,0,0,0.15)] max-h-[411.23px] max-w-[360px] bg-menu-gradient  flex-col items-center justify-center px-5 mb-4  !z-50 border-2 menu_border  border-transparent drop-shadow-[0px_4px_20px_rgba(0,0,0,0.15)] rounded-[12px] menuModal'
          >
            <div className='w-full h-max'>
              <div
                className=' w-full  flex justify-between items-center mt-[20px]  h-[36px] logoDiv   font-normal text-white logoDiv '
                ref={logoDiv}
              >
                <div className='flex items-center justify-center'>
                  <InstacarsShortie className='h-[21.71px] w-[30px] ' />
                </div>
                <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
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
  return (
    <>
      {!detailsScreen && (
        <div
          ref={menuBg}
          style={{ display: isMenuOpen ? "flex" : "none" }}
          className={`w-full md:h-[105vh] min-h-full absolute z-[99]  left-0  top-0 menuB`}
        >
          {isMenuOpen && (
            <div
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className='bg-black opacity-50 w-full h-full  absolute  flex justify-center '
            ></div>
          )}
        </div>
      )}
      <div className='flex  w-full items-center justify-center overflow-clip font-normal  text-white'>
        <TopBanner />
      </div>
      <div
        className={`flex h-[32px] mt-9 sm:mt-7 xl:mt-8   items-center justify-between font-normal text-white  w-[348px] sm:w-[372.7px] md:w-[581px] lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1458px]  `}
      >
        {pathname !== "/" && (
          <button onClick={() => router.back()}>
            <ChevronLeftIcon width={22} height={22} />
          </button>
        )}

        <div className='flex items-center justify-center'>
          <button onClick={() => router.back()}>
            <>
              <div className='md:hidden'>
                <InstacarsShortie className='h-[21.71px] w-[30px] ' />
              </div>
              <div className='hidden md:block'>
                <FullLogoIC className='h-[32px] w-[173.18px] ' />
              </div>
            </>
          </button>
        </div>
        <div className='relative z-[9999]'>
          <button
            className={`${
              pathname === "/dealerships" ||
              pathname === "/contact" ||
              pathname === "/investors"
                ? "hidden md:block"
                : ""
            }`}
            onClick={handleMenuClick}
          >
            <Menu />
          </button>
          <MenuExpanded />
        </div>
      </div>
      {isMenuOpen && detailsScreen ? (
        <div className='w-screen h-full top-0 bg-primary fixed  flex  flex-col z-50 overflow-auto'>
          <div className='flex justify-between items-center w-full px-[30px]  mt-6'>
            <Link href='/'>
              <InstacarsShortie className='w-[44px] h-8' />
            </Link>
            <button onClick={() => setIsMenuOpen(false)}>
              <Close className='h-[16px] w-[16px]' />
            </button>
          </div>
          <div className='my-[30px] w-fit px-[30px] text-left flex  flex-col'>
            {navLinks.map((link, i) => (
              <Link
                key={`${link.name}-${i}`}
                onClick={() => setIsMenuOpen(false)}
                className='pb-[17px] font-semibold text-[25px] leading-[37.5px] hover:text-blue-200 text-left '
                href={link.href}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <button className='input_border border-transparent min-h-[70px] h-[70px] rounded-[35px] border-2  mx-[30px] whitespace-nowrap flex-nowrap mb-40 md:mb-0 max-w-[373px]'>
            Dealers - Book a free Demo
          </button>

          <div
            className={` text-gray-400 px-[30px] pb-16 bg-primary  w-full md:absolute md:bottom-0
                         `}
          >
            <div className='flex flex-col  space-y-[12px] '>
              <div className='flex space-x-4'>
                <Link
                  href='https://substack.com/@instacars'
                  target='_blank'
                  className='text-white text-[12px] md:text-[16px]'
                >
                  Join our newsletter
                </Link>

                <div
                  style={{ backgroundColor: "#29292E" }}
                  className='rounded-full w-[9px] h-[9px] my-auto'
                />

                <Link
                  href='https://join.slack.com/t/outboundershq/shared_invite/zt-25npahm6v-pq0dqxSMRoBBChpoIZJktw'
                  target='_blank'
                  className='text-white text-[12px] md:text-[16px]'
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
              <div className=' flex flex-col text-[15px] mt-[12px]'>
                <p className='text-gray-500'>
                  {COPYRIGHT}
                </p>
                <div className='flex space-x-4 text-gray-500 mt-3'>
                  <Link
                    href='/terms-of-use'
                    onClick={() => setIsMenuOpen(false)}
                    className='hover:text-white'
                  >
                    Terms of use
                  </Link>
                  <span>|</span>
                  <Link
                    href='/privacy-policy'
                    onClick={() => setIsMenuOpen(false)}
                    className='hover:text-white'
                  >
                    Privacy policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div></div>
      )}

      <div className='border-t  border-divider pt-8 w-full mt-7 h-screen flex flex-col relative overflow-hidden items-center'>
        <div className='  flex flex-col items-center  w-[280px] sm:w-[343px] md:w-[390.5px] lg:w-[534px] mx-auto '>
          <h1 className=' tracking-normal text-center text-[55px] leading-[69px] text-white font-bold '>
            Oh noo!😨😵‍💫
          </h1>
        </div>
        <h4 className='font-normal  text-center  text-[24px] leading-[36px] my-[27px] lg:whitespace-nowrap'>
          That the vehicle is no longer available
        </h4>
        <Link href='/'>
          <button className='bg-formButtonGradient text-white md:w-[200px] w-[250px] h-[70px] font-bold  rounded-[36px] '>
            Back to home
          </button>
        </Link>

        <div className=' mt-[60px]  md:w-max md:h-max h-[217px] w-[204px]'>
          <img
            src={"https://instacars.io/key.png"}
            className='w-full h-full invert '
          />
        </div>
      </div>
      <Footer hideLayout={false} pathname={""} />
    </>
  );
};

export default VehicleNotFound;
