"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useState, useEffect } from "react";
import ImagesBack from "@/assets/icons/detailPage/imagesBack.svg";
import { getCarDetails } from "@/lib/api";
import InfiniteScroll from "react-infinite-scroll-component";
import { useGlobal } from "@/lib/contexts/GlobalContext";

const CarImagesPage = () => {
  const { id } = useParams();
  const { gCarData, setGCarData } = useGlobal();

  const [showLoader, setShowLoader] = useState<boolean>(false);
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        if (gCarData["_id"] === id) {
          setItems(gCarData.media?.images.slice(0, 20)); // Load initial 20 images
        } else {
          setShowLoader(true);
        }

        const data = await getCarDetails(id);
        if (data) {
          setGCarData(data);
          setItems(data.media?.images.slice(0, 20)); // Load initial 20 images
        }
      } catch (error) {
        console.log(error);
      } finally {
        setShowLoader(false);
      }
    };
    fetchCar();
  }, [id]);

  const fetchMoreData = () => {
    if (gCarData) {
      const newItems = gCarData.media?.images.slice(items.length, items.length + 20);
      setItems(prevItems => [...prevItems, ...newItems]);
    }
  };

  var i: number = -1;
  return (
    <div className='w-full h-max '>
      {gCarData && !showLoader ? (
        <>
          <header className='w-full md:h-[90px] h-[121px] flex items-center justify-center  border-b-[#626268] border-b fixed  top-0 md:shadow-none shadow-modalShadow z-50 bg-[#121317]'>
            <div className='md:w-[1120px] w-full md:h-max h-[70px] flex md:flex-row flex-col  md:items-center items-start justify-between pl-[27px]'>
              <Link href={`/car/${id}`} className='w-max h-max'>
                <ImagesBack className='w-[25px] h-max md:mb-0 mb-[22px]' />
              </Link>
              <div className='md:w-[1000px] w-[90%] h-[35px] flex justify-center  overflow-hidden'>
                <h1 className='md:text-[25px] text-[22px] tracking-normal w-full md:text-center  text-left md:font-bold font-medium'>
                  {gCarData?.name}
                </h1>
              </div>
              <div className='w-[25px] h-1 md:block hidden ' />
            </div>
          </header>
          <main className='w-[90vw] md:w-full mx-auto h-max pb-[43px] flex justify-center md:pt-[133px] pt-[150px]'>
            <InfiniteScroll
              dataLength={items.length}
              next={fetchMoreData}
              hasMore={items.length < gCarData.media?.images.length}
              loader={
                <div className='overflow-hidden mx-auto w-fit my-6 '>
                  <svg
                    width='34'
                    height='34'
                    fill='currentColor'
                    className='mr-2 animate-spin'
                    viewBox='0 0 1792 1792'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path d='M526 1394q0 53-37.5 90.5t-90.5 37.5q-52 0-90-38t-38-90q0-53 37.5-90.5t90.5-37.5 90.5 37.5 37.5 90.5zm498 206q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-704-704q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm1202 498q0 52-38 90t-90 38q-53 0-90.5-37.5t-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-964-996q0 66-47 113t-113 47-113-47-47-113 47-113 113-47 113 47 47 113zm1170 498q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-640-704q0 80-56 136t-136 56-136-56-56-136 56-136 136-56 136 56 56 136zm530 206q0 93-66 158.5t-158 65.5q-93 0-158.5-65.5t-65.5-158.5q0-92 65.5-158t158.5-66q92 0 158 66t66 158z'></path>
                  </svg>
                </div>
              }
            >
              <div
                className='md:w-[536px] flex flex-wrap gap-x-[6px] gap-y-[6px]  '
                style={{ minHeight: "100vh" }}
              >
                {items.map((image: any, index: any) => (
                  <Link
                    key={index}
                    href={`/car/${gCarData?._id}/images/${index}`}
                    className='w-max h-max'
                  >
                    <div
                      className={`
                        ${index % 5 === 0 ? "w-[90vw]" : "w-[calc(45vw-3px)]"} 
                        ${index % 5 === 0 ? "md:w-[536px]" : "md:w-[265px]"} 
                        h-[212px] rounded-[11px] overflow-hidden
                      `}
                    >
                      <img
                        src={image}
                        className='w-full h-full object-cover'
                        alt='Car Image'
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </InfiniteScroll>
          </main>
        </>
      ) : (
        <>
          <div className='w-full h-max animate-pulse flex flex-col items-center'>
            <header className='w-full md:h-[90px] h-[121px] flex items-center justify-center border-b-[#626268] border-b fixed bg-[#000] top-0 md:shadow-none shadow-modalShadow '>
              <div className='md:w-[1120px] w-full md:h-max h-[70px] flex md:flex-row flex-col  md:items-center items-start justify-between pl-[27px]'>
                <div className='md:w-[1120px] w-full md:h-max h-[70px] flex md:flex-row flex-col  md:items-center items-start justify-between md:pl-[27px]'>
                  <div className='md:w-[26px] w-[41px] md:h-[30px] h-[32px] md:rounded-[13px] rounded-[6px] gradientGrey'></div>
                  <div className='md:w-[1000px] w-[90%] h-[35px] flex md:justify-center justify-start md:mt-0 mt-[21px]'>
                    <div className='md:w-[255px] w-[278px] md:h-[30px] h-[16px]  rounded-[50px] gradientGrey '></div>
                  </div>
                  <div className='w-[25px] h-[10px] md:block hidden ' />
                </div>
              </div>
            </header>
            <div className='md:w-[536px] w-[381px] h-max flex flex-col mt-[133px]'>
              <div className='md:w-[538px] w-[381px] h-[212px] rounded-[12px] gradientGrey'></div>
              <div className='w-full h-[212px] flex mt-[6px]'>
                <div className='w-[265px] h-[212px] rounded-[12px] gradientGrey'></div>
                <div className='w-[265px] h-[212px] rounded-[12px] ml-[6px] gradientGrey'></div>
              </div>
              <div className='w-full  h-[212px] flex mt-[6px]'>
                <div className='w-[265px] h-[212px] rounded-[12px] gradientGrey'></div>
                <div className='w-[265px] h-[212px] rounded-[12px] ml-[6px] gradientGrey'></div>
              </div>
              <div className='md:w-[538px] w-[381px] h-[212px] rounded-[12px] gradientGrey mt-[6px]'></div>
              <div className='w-full h-[212px] flex mt-[6px]'>
                <div className='w-[265px] h-[212px] rounded-[12px] gradientGrey'></div>
                <div className='w-[265px] h-[212px] rounded-[12px] ml-[6px] gradientGrey'></div>
              </div>
              <div className='w-full h-[212px] flex mt-[6px]'>
                <div className='w-[265px] h-[212px] rounded-[12px] gradientGrey'></div>
                <div className='w-[265px] h-[212px] rounded-[12px] ml-[6px] gradientGrey'></div>
              </div>
              <div className='md:w-[538px] w-[381px] h-[212px] rounded-[12px] gradientGrey mt-[6px]'></div>
              <div className='w-full h-[212px] flex mt-[6px]'>
                <div className='w-[265px] h-[212px] rounded-[12px] gradientGrey'></div>
                <div className='w-[265px] h-[212px] rounded-[12px] ml-[6px] gradientGrey'></div>
              </div>
              <div className='w-full h-[212px] flex mt-[6px]'>
                <div className='w-[265px] h-[212px] rounded-[12px] gradientGrey'></div>
                <div className='w-[265px] h-[212px] rounded-[12px] ml-[6px] gradientGrey'></div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CarImagesPage;
