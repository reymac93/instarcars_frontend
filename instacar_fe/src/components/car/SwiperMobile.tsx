import { Swiper, SwiperSlide } from "swiper/react";

import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "@/styles/common/swiper.css";
import Link from "next/link";
import NoImageIcon from "@/assets/icons/listingPage/noImageIcon.svg";

export default (props: any) => {

  return (
    <>
      {props.car.media?.images.length > 0 ? (
        <Swiper
          key={props.car?._id}
          pagination={{
            type: "fraction",
          }}
          navigation={true}
          modules={[Pagination]}
          className='mySwiper'
        >
          {props.car?.media?.images.map((image: any, i: any) => {
            return (
              <SwiperSlide key={i}>
                <Link
                  href={`/car/${props.car?._id}/images`}
                  className='w-full h-full'
                >
                  <img src={image} alt='Car Image'></img>
                </Link>
              </SwiperSlide>
            );
          })}
        </Swiper>
      ) : (
        <div className='w-full h-full bg-[#223135] flex flex-col items-center'>
          <div className='-ml-[28px] w-full h-max flex mt-[151px] mb-[21px]'>
            <NoImageIcon />
          </div>
          <span className='text-[14px] font-medium'>No image</span>
        </div>
      )}
    </>
  );
};
