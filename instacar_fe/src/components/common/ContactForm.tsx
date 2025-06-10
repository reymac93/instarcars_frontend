"use client";

import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import ReCAPTCHA from "react-google-recaptcha";
import { submitForm } from "@/lib/api";

const ContactForm = ({ heading, description }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const reCaptcha: any = useRef();
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);

  const handleRecaptchaChange = (value: string | null) => {
    setRecaptchaToken(value); // Store the response token
  };

  const onSubmit = async (data: any) => {
    // if (!recaptchaToken) {
    //   return;
    // }

    const response = await submitForm({
      type: heading,
      form: JSON.stringify(data),
    });

    if (response.status === 400 || response.status === 422) {
      return;
    } else if (response) {
      reset();
      setRecaptchaToken(null);
    }
  };

  return (
    <form
      className='mt-[51px] details:mt-[90px]'
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className=' w-full'>
        <div className=''>
          <div className=''>
            <h1 className=' leading-[30px] text-[20px] lg:font-bold font-semibold'>
              {heading}
            </h1>
            <p className='lg:text-[15px] lg:font-semibold lg:pt-9 lg:mb-9 lg:leading-[22.5px] font-normal pt-4 mb-8  leading-[25px] whitespace-normal 2xl:whitespace-nowrap'>
              {description.split(". ").map((sentence, index) => (
                <React.Fragment key={index}>
                  {sentence}
                  <span className='lg:hidden'>. </span>
                  <br className='hidden lg:block' />
                </React.Fragment>
              ))}
            </p>
            <div className=' justify-center xl:flex grid grid-cols-2  xl:flex-row flex-col xl:w-[632px] w-full mb-6 xl:mt-0 gap-y-[18px] gap-x-[10px]'>
              <div className=''>
                <label className='mb-1 text-[15px] hidden lg:inline-block'>
                  Full Name
                </label>
                <input
                  type={"text"}
                  className='xl:w-[294px] w-full h-[58px]   rounded-[11px] px-[18px] border-[1.5px] border-[#B8CAD1] ring-none   outline-[#4599FE] placeholder-white bg-transparent lg:placeholder-opacity-0'
                  placeholder='Full Name'
                  {...register("fullName", {
                    required: "Full Name is required",
                  })}
                />
                {errors.fullName && (
                  <span>{errors.fullName.message as React.ReactNode}</span>
                )}
              </div>
              <div className=''>
                <label className='mb-1 text-[15px] hidden lg:inline-block '>
                  Company (optional)
                </label>
                <input
                  type={"text"}
                  className='xl:w-[294px] w-full h-[58px]   rounded-[11px] px-[18px] border-[1.5px] border-[#B8CAD1] ring-none   outline-[#4599FE] placeholder-white bg-transparent lg:placeholder-opacity-0'
                  placeholder='Company (optional) '
                  {...register("companyName")}
                />
              </div>
            </div>
            <div className=' justify-center xl:flex grid grid-cols-2   xl:flex-row flex-col xl:w-[632px] w-full mb-6 xl:mt-0 gap-y-[18px] gap-x-[10px]'>
              <div className='xl:w-[294px]'>
                <label className='mb-1 text-[15px] hidden lg:inline-block'>
                  Phone Number
                </label>
                <input
                  type='tel'
                  className='xl:w-[294px] w-full h-[58px]   rounded-[11px] px-[18px] border-[1.5px] border-[#B8CAD1] ring-none   outline-[#4599FE] placeholder-white bg-transparent lg:placeholder-opacity-0'
                  placeholder='Phone Number'
                  {...register("phoneNumber", {
                    required: "Phone Number is required",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Phone Number must be 10 digits",
                    },
                  })}
                />
                {errors.phoneNumber && (
                  <span>{errors.phoneNumber.message as React.ReactNode}</span>
                )}
              </div>
              <div className=''>
                <label className='mb-1 text-[15px] hidden lg:inline-block'>
                  Email Address
                </label>
                <input
                  type='email'
                  className='xl:w-[294px] w-full h-[58px]   rounded-[11px] px-[18px] border-[1.5px] border-[#B8CAD1] ring-none   outline-[#4599FE] placeholder-white bg-transparent lg:placeholder-opacity-0'
                  placeholder='Email Address'
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "Invalid email address",
                    },
                  })}
                />
                {errors.email && (
                  <span>{errors.email.message as React.ReactNode}</span>
                )}
              </div>
            </div>
            <div className='flex flex-col my-3 lg:my-0'>
              <label className='mb-1 text-[15px] lg:inline-block hidden'>
                How can we help you?
              </label>
              <textarea
                className='xl:w-[600px] w-full h-[250px]  rounded-[11px] px-[18px] mb-[12px] border-2 border-[#B8CAD1] ring-none   outline-[#4599FE]  py-4 bg-transparent resize-y placeholder-white lg:placeholder-opacity-0'
                placeholder='How can we help you?'
                {...register("message", { required: "Message is required" })}
              />
              {errors.message && (
                <span>{errors.message.message as React.ReactNode}</span>
              )}
            </div>
            <ReCAPTCHA
              ref={reCaptcha}
              sitekey='6LftLo8mAAAAAFDfqPM_fKibNvcjECrMZmYJRNcw'
              onChange={handleRecaptchaChange}
            />
            <button
              type='submit'
              className='bg-formButtonGradient text-white lg:w-[162px] w-full h-[60px] rounded-full details:rounded-[11px] font-semibold text-[15px] mt-4 lg:mt-3 lg:mb-0 mb-[96px] '
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
