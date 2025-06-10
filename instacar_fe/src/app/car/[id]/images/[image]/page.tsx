"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import ImagesBack from "@/assets/icons/detailPage/imagesBack.svg";
import { getCarDetails } from "@/lib/api";
import LeftArrow from "@/assets/icons/detailPage/detailed-images-left.svg";
import RightArrow from "@/assets/icons/detailPage/detailed-images-right.svg";
import { useGlobal } from "@/lib/contexts/GlobalContext";

const CarImagesPage = () => {
  const { id, image } = useParams();
  const router = useRouter();
  const { gCarData, setGCarData } = useGlobal();

  const [showLoader, setShowLoader] = useState<boolean>(false);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        if (gCarData["_id"] === id) setShowLoader(true);
        const data = await getCarDetails(id);
        if (data) {
          setGCarData(data);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setShowLoader(false);
      }
    };
    fetchCar();
  }, [id]);

  var i: number = -1;
  const imageUrl: string = String(gCarData?.media.images[String(image)]);
  const leftArrowBoolean: boolean = Number(image) != 0;
  const rightArrowBoolean: boolean = Number(image) + 1 != gCarData?.media.images.length;

  useEffect(() => {
    if (gCarData && Number(image) > gCarData?.media.images.length) {
      router.push(`/car/${id}/images/0`);
    }
  }, [gCarData, image, router]);

  return (
    <div className='w-full h-max '>
      {(
        <>
          <header className='w-full md:h-[90px] h-[121px] flex items-center justify-center border-b-[#626268] border-b fixed  top-0 md:shadow-none shadow-modalShadow z-50 bg-[#121317]'>
            <div className='md:w-[1120px] w-full md:h-max h-[70px] flex md:flex-row flex-col md:items-center items-start justify-between pl-[27px]'>
              <Link href={`/car/${id}/images`} className='w-max h-max'>
                <ImagesBack className='w-[25px] h-max md:mb-0 mb-[22px]' />
              </Link>
              <div className='md:w-[1000px] w-[90%] h-[35px] flex justify-center  overflow-hidden'>
                <h1 className='md:text-[25px] text-[22px] tracking-normal w-full md:text-center text-left md:font-bold font-medium'>
                  {gCarData?.name}
                </h1>
              </div>
              <div className='w-[25px] h-1 md:block hidden' />
            </div>
          </header>
          <main className='w-full md:h-max h-screen flex flex-col items-center pt-[121px]'>
            <div className='flex md:w-[1120px] w-full justify-between items-center md:mt-0 mt-[28px] md:px-[10px] px-[26px] h-max  mb-[31px]'>
              {leftArrowBoolean ? (
                <Link href={`/car/${id}/images/${Number(image) - 1}`}>
                  <LeftArrow className='w-6 h-6' />
                </Link>
              ) : (
                <div className='w-6 h-6'></div>
              )}
              <span className='font-medium md:text-[22px] text-[16px]'>
                {Number(image) + 1} / {gCarData?.media?.images.length}
              </span>
              {rightArrowBoolean ? (
                <Link href={`/car/${id}/images/${Number(image) + 1}`}>
                  <RightArrow className='w-6 h-6' />
                </Link>
              ) : (
                <div className='w-6 h-6'></div>
              )}
            </div>

            <div className='md:w-[1366px] w-full md:h-[891px] h-[239px]'>
              <img
                src={imageUrl}
                className='w-full h-full  object-cover'
                alt=''
              />
            </div>
          </main>
        </>
      )}
    </div>
  );
};

export default CarImagesPage;
