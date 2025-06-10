import React from "react";
import styles from "@/styles/common/TopBanner.module.css";
import Link from "next/link";
const CommunitySection = () => (
  <section
    className={`flex ${styles.marquee} w-[206px] h-[23px] flex-row justify-center items-center`}
  >
    <div className='flex w-[170px] h-[47px] justify-center items-center'>
      <Link
        target='_blank'
        href='https://join.slack.com/t/outboundershq/shared_invite/zt-25npahm6v-pq0dqxSMRoBBChpoIZJktw'
        className='flex justify-center items-center text-[15px] w-[170px] h-[23px] text-center'
      >
        Join Our Community
      </Link>
    </div>
    <div className='flex w-[45px] items-center justify-center'>
      <div
        style={{ backgroundColor: "#29292E" }}
        className='rounded-full w-[9px] h-[9px]'
      />
    </div>
  </section>
);
const TopBanner = () => {
  return (
    <div className='w-full flex items-center h-[40px] mt-1 sm:mt-0 sm:h-[47px] md:h-[70px]'>
      <CommunitySection />
      <CommunitySection />
      <CommunitySection />
      <CommunitySection />
      <CommunitySection />
      <CommunitySection />
      <CommunitySection />
      <CommunitySection />
      <CommunitySection />
      <CommunitySection />
      <CommunitySection />
      <CommunitySection />
      <CommunitySection />
      <CommunitySection />
    </div>
  );
};

export default TopBanner;
