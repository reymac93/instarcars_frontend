import { socialIcons } from "@/assets/data";
import { COPYRIGHT } from "@/lib/consts";
import Link from "next/link";
import React from "react";

const Footer = ({
  hideLayout = false,
  pathname = "",
}: {
  hideLayout: any;
  pathname: any;
}) => {
  return (
    <footer
      className={` text-gray-400 pb-7  w-full  border-t border-border-footer ${hideLayout ? "hidden" : "details:block"
        }  ${pathname.startsWith("/car") ? "mt-0" : "mt-16"}  relative`}
    >
      <div className='sm:w-[372.7px] md:w-[581px] lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1458px] mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 py-8'>
        <div className={`flex  ${hideLayout ? "hidden space-x-4" : "space-x-1"
          }`}>
          <Link
            target='_blank'
            href='https://substack.com/@instacars'
            className='hover:text-white text-[12px] md:text-[16px]'
          >
            Join our newsletter
          </Link>

          <div
            style={{ backgroundColor: "#29292E" }}
            className='rounded-full w-[9px] h-[9px] my-auto'
          />

          <Link
            target='_blank'
            href='https://join.slack.com/t/outboundershq/shared_invite/zt-25npahm6v-pq0dqxSMRoBBChpoIZJktw'
            className='hover:text-white text-[12px] md:text-[16px]'
          >
            Join our community
          </Link>
        </div>

        <div className='flex space-x-4 items-center'>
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

      <div className='border-t border-border-footer w-full'>
        <div className='sm:w-[372.7px] md:w-[581px] lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1458px] mx-auto  flex flex-col md:flex-row justify-between items-center text-sm pt-7'>
          <p className='text-gray-500'>
            {COPYRIGHT}
          </p>
          <div className='flex space-x-4 text-gray-500'>
            <Link href='/terms-of-use' className='hover:text-white'>
              Terms of use
            </Link>
            <Link href='/privacy-policy' className='hover:text-white'>
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
