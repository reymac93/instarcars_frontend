"use client";
import React, { useEffect, useRef, useState } from "react";
import { Close, Menu, InstacarsShortie } from "./ui/icons";
import Link from "next/link";
import TopBanner from "./common/TopBanner";
import PrivacyFloat from "./common/PrivacyFloat";
import Footer from "./common/Footer";
import { usePathname, useRouter } from "next/navigation";
import { ChevronLeftIcon } from "@radix-ui/react-icons";
import { socialIcons } from "@/assets/data";
import Logo from "@/assets/utility/ic-logo-long.svg";
import path from "path";
import { useGlobal } from "@/lib/contexts/GlobalContext";
import { COPYRIGHT, ScreenWidths } from "@/lib/consts";
// import styles from "@/styles/landing/Logos.module.css";
// import { verifyToken } from "@/lib/api";

const DEFAULT_NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Investors", href: "/investors" },
  { name: "Dealers", href: "/dealerships" },
  { name: "Contact Us", href: "/contact" },
  { name: "FAQ", href: "/faq" },
  { name: "Login / Register", href: "/signin" },
];

const AUTHENTICATED_NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Investors", href: "/investors" },
  { name: "Dealers", href: "/dealerships" },
  { name: "Contact Us", href: "/contact" },
  { name: "FAQ", href: "/faq" },
  { name: "My Settings", href: "/mysetting" },
];

const B2B_NAV_LINKS = [
  { name: "Talk to sales", href: "/" },
  { name: "Get Started-Free", href: "/" }
];

export function RootLayout({ children }: { children: React.ReactNode }) {
  const { gMenuOpen: globalMenuOpen, setGMenuOpen: setGlobalMenuOpen, token } = useGlobal();
  const [navLinks, setNavLinks] = useState(DEFAULT_NAV_LINKS);

  const pathname = usePathname();
  const [detailsScreen, setDetailsScreen] = useState(null);
  const router = useRouter(); // Initialize the router

  useEffect(() => {
    setDetailsScreen(window.innerWidth < ScreenWidths.Details);
  }, []);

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
    if (globalMenuOpen && detailsScreen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflowY = "auto";
    }

    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflowY = "auto";
    };
  }, [globalMenuOpen, detailsScreen]);

  const pathSegments = pathname.split("/");
  const secondLastSegment = pathSegments[pathSegments.length - 2];
  const hasImageId =
    secondLastSegment === "images" && pathSegments[pathSegments.length - 1];
  const hideLayout = pathSegments[1] === "car";
  const isB2B = pathSegments[1] === "b2b";
  const menuMain: any = useRef();
  const menuModal: any = useRef();
  const menuModalInside: any = useRef();
  const logoDiv: any = useRef();
  const menuBg: any = useRef();
  const [firstMenu, setFirstMenu] = useState(true);
  const hideTopBanner =
    pathname === "/signin" ||
    pathname === "/signup" ||
    pathname === "/reset" ||
    pathname === "/newPwd" ||
    pathname === "/emailVerified" ||
    pathname === "/topics";
  useEffect(() => {
    if (pathname !== "/chat") {
      window.localStorage.removeItem("chatInput");
    }
  }, [pathname]);
  useEffect(() => {
    if (token) {
      setNavLinks(AUTHENTICATED_NAV_LINKS);
    } else {
      setNavLinks(DEFAULT_NAV_LINKS);
    }
  }, [token]);
  useEffect(() => {
    const menuMainCurr = menuMain.current;
    const menuModalCurr = menuModal.current;
    const menuModalInsideCurr = menuModalInside.current;
    const logoDivCurr = logoDiv.current;
    const menuBgCurr = menuBg.current;

    if (menuModalCurr && !detailsScreen) {
      if (globalMenuOpen) {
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
  }, [globalMenuOpen, detailsScreen]);

  const handleMenuClick = () => {
    setFirstMenu(!firstMenu);
    setGlobalMenuOpen(!globalMenuOpen);
  };

  function MenuExpanded() {
    const handleCloseClick = () => {
      setGlobalMenuOpen(false);
    };
    return (
      <div
        ref={menuMain}
        className='w-max justify-center !z-50 absolute -mt-14 -ml-[138px] hidden'
      >
        <div className='w-[360px]   absolute flex justify-end' >
          <div
            ref={menuModal}
            className='w-0 shadow-[0_4px_20px_0px_rgba(0,0,0,0.15)]  max-w-[360px] bg-menu-gradient  flex-col justify-b px-5 mb-1  !z-50 border-2 menu_border  border-transparent drop-shadow-[0px_4px_20px_rgba(0,0,0,0.15)] rounded-[12px] menuModal '
            style={{ maxHeight: '430px' }}
          >
            <div className="flex flex-col justify-between w-full">
              <div
                className=' w-full  flex justify-between items-center mt-[20px]  h-[36px] logoDiv   font-normal text-white logoDiv '
                ref={logoDiv}
              >
                <div className='flex items-center justify-center'>
                  <InstacarsShortie className='h-[21.71px] w-[30px]' />
                </div>
                <button
                  onClick={() => {
                    setFirstMenu(false);
                    setGlobalMenuOpen(false);
                  }}
                >
                  <Close className='h-[16px] w-[16px]' />
                </button>
              </div>
              <div
                className='w-max opacity-0  menuModalInside mt-5'
                ref={menuModalInside}
              >
                <div className='mt-[1px] flex w-[320px] flex-col text-left font-sans text-[25px] font-bold text-white gap-[1px] '>
                  {navLinks.map((link, i) => (
                    <Link
                      key={`${link.name}-${i}`}
                      onClick={handleCloseClick}
                      className='pt-[17px] hover:text-blue-200 text-[25px] leading-[37px]'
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

  const Header = () => {
    if (isB2B)
      return (
        <header className="flex h-[32px] mt-9 sm:mt-7 xl:mt-8 items-center justify-between font-normal text-white w-[90vw] md:w-[581px] lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1458px]a">
          <Link href="/" className="flex items-center gap-2">
            <div className='md:hidden'>
              <InstacarsShortie className='h-[21.71px] w-[30px] ' />
            </div>
            <div className='hidden md:block'>
              <Logo className='h-[32px] w-[173.18px] ' />
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex gap-4">
              <button className="border border-[#2C2C2C] rounded-full px-5 py-2 text-sm text-white hover:bg-white/10 transition ">
                Talk to sales →
              </button>
              <button className="rounded-full px-5 py-2 text-sm font-medium text-white border border-[#3b82f6] hover:bg-white/10 transition">
                Get started - Free →
              </button>
            </div>
            <div className="flex lg:hidden">
              <button onClick={handleMenuClick}>
                <Menu />
              </button>
            </div>
          </div>
        </header>
      );
    if (hideLayout) return;
    return (
      !hideTopBanner && (
        <div className='flex h-[32px] mt-9 sm:mt-7 xl:mt-8 items-center justify-between font-normal text-white w-[90vw] md:w-[581px] lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1458px]'>

          {/* Back Button */}
          {pathname !== "/" && (
            <button onClick={() => router.back()}>
              <ChevronLeftIcon width={22} height={22} />
            </button>
          )}

          {/* Logo */}
          <div className='flex items-center justify-center'>
            <button onClick={() => router.push("/")}>
              {hideTopBanner ? (
                <>
                  <div className='md:hidden'>
                    <InstacarsShortie className='h-[21.71px] w-[30px]' />
                  </div>
                  <div className='hidden md:block'>
                    <Logo className='h-[32px] w-[173.18px]' />
                  </div>
                </>
              ) : detailsScreen ? (
                <InstacarsShortie className='h-[21.71px] w-[30px]' />
              ) : (
                <Logo className='h-[32px] w-[173.18px]' />
              )}
            </button>
          </div>

          {/* Menu */}
          <div className='relative z-[9999]'>
            <button
              className={`${pathname === "/dealerships" ||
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
      )
    );

  }

  return (
    <main className='flex h-full w-full flex-col items-center overflow-x-hidden'>
      {!detailsScreen && (
        <div
          ref={menuBg}
          style={{ display: globalMenuOpen ? "flex" : "none" }}
          className={`w-full md:h-[105vh] min-h-full absolute z-[99]  left-0  top-0 menuB`}
        >
          {globalMenuOpen && (
            <div
              onClick={() => {
                setGlobalMenuOpen(!globalMenuOpen);
              }}
              className='bg-black opacity-50 w-full h-full absolute flex justify-center '
            ></div>
          )}
        </div>
      )}
      <div
        style={{
          display: hideLayout || hideTopBanner ? "none" : "flex",
        }}
        className='flex w-full items-center justify-center overflow-clip font-normal text-white'
      >
        <TopBanner />
      </div>
      <Header />
      {globalMenuOpen && detailsScreen ? (
        <div className='w-screen h-full top-0 bg-primary fixed flex flex-col z-50 overflow-auto'>
          <div className='flex justify-between items-center w-full px-[30px]  mt-6'>
            <Link href='/'>
              <InstacarsShortie className='w-[44px] h-8' />
            </Link>
            <button
              onClick={() => {
                setGlobalMenuOpen(false);
              }}
            >
              <Close className='h-[16px] w-[16px]' />
            </button>
          </div>
          <div className='my-[30px] w-fit px-[30px] text-left flex flex-col'>
            {isB2B ? (
              B2B_NAV_LINKS.map((link, i) => (
                <Link
                  key={`${link.name}-${i}`}
                  onClick={() => {
                    setGlobalMenuOpen(false);
                  }}
                  className='pb-[17px] font-semibold text-[25px] leading-[37.5px] hover:text-blue-200 text-left '
                  href={link.href}
                >
                  {link.name}
                </Link>
              ))
            ) : (
              navLinks.map((link, i) => (
                <Link
                  key={`${link.name}-${i}`}
                  onClick={() => {
                    setGlobalMenuOpen(false);
                  }}
                  className='pb-[17px] font-semibold text-[25px] leading-[37.5px] hover:text-blue-200 text-left '
                  href={link.href}
                >
                  {link.name}
                </Link>
              ))
            )}
          </div>
          <button className='input_border border-transparent min-h-[70px] h-[70px] rounded-[35px] border-2  mx-[30px] whitespace-nowrap flex-nowrap mb-40 md:mb-0 max-w-[373px]'>
            Dealers - Book a free Demo
          </button>

          <div
            className={` text-gray-400 px-[30px] pb-16 bg-primary  w-full md:absolute md:bottom-0 `}
          >
            <div className='flex flex-col  space-y-6 '>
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
                    onClick={() => {
                      setGlobalMenuOpen(false);
                    }}
                    className='hover:text-white'
                  >
                    Terms of use
                  </Link>
                  <span>|</span>
                  <Link
                    href='/privacy-policy'
                    onClick={() => {
                      setGlobalMenuOpen(false);
                    }}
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

      {children}
      <PrivacyFloat />
      {!hideTopBanner ?
        <Footer hideLayout={hideLayout} pathname={pathname} /> : ""}
    </main>
  );
}
