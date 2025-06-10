import React, { useEffect, useState, useRef } from "react";

import Close from "@/assets/icons/landingPage/close.svg";
import LandingArrow from "@/assets/icons/landingPage/landingArrow.svg";
import { bookAppointment } from "@/lib/api";
import { CheckIcon } from "@radix-ui/react-icons";

const BookingModal = ({ setStateOfModal, id, dateSelected, className, isPhone }: any) => {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", contact: "", message: "" });
  const [trade, setTrade] = useState<boolean>(false);
  const [getPriceAlert, setGetPriceAlert] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState("Test Drive Today");
  const [validEmail, setValidEmail] = useState(false);
  const [validPhone, setValidPhone] = useState(false);

  useEffect(() => {
    document.body.style.overflowY = "hidden"; // Disable body scroll
    document.getElementById("calModal").style.overflowY = "auto"; // Enable modal scroll
    return () => {
      document.body.style.overflowY = "auto"; // Re-enable body scroll on unmount
    };
  }, []);

  useEffect(() => {
    if (Object.values(formData).some(value => value) && buttonText === "Thank You!") {
      setButtonText("Send");
    }
  }, [formData, buttonText]);

  useEffect(() => {
    setValidEmail(ValidateEmail(formData.email));
  }, [formData.email]);

  useEffect(() => {
    setValidPhone(ValidatePhone(formData.phone));
  }, [formData.phone]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const [contactOver, setContactOver] = useState<string>("Contact me over?");

  let contactDropDown: any = useRef();

  function menuDropdownSetter(refProp: any) {
    const trackNode: any = refProp.current;
    trackNode.classList.toggle("menuDropdown");
  }

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  function ValidateEmail(mail: any) {
    if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(mail)) {
      return true;
    }
    return false;
  }

  function ValidatePhone(phone: any) {
    if (
      /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im.test(phone)
    ) {
      return true;
    }
    return false;
  }

  const submit = async () => {
    if (!validEmail || !validPhone || !formData.contact || !contactOver || !formData.message)
      return;
    const response = await bookAppointment(id, {
      full_name: formData.name,
      email: formData.email,
      phone: formData.email,
      appointment_date: new Date(
        Date.UTC(dateSelected[2], dateSelected[1], dateSelected[0])
      ).toISOString(),
    });
    if (response.status === 400) {
      // somethign went wrong
      setButtonText("Try Again");
      return;
    } else if (response) {
      setFormData({ name: "", phone: "", email: "", contact: "", message: "" });
      setContactOver("Contact me over?");
      setTrade(false);
      setButtonText("Thank You!");
      setGetPriceAlert(false);
    }
  };

  const CloseButton = () => {
    if (isPhone) return;
    
    return (
      <button
        onClick={() => {
          setStateOfModal({
            modalType: "",
            state: false,
          });
        }}
        className='w-4 h-4  '
      >
        <Close className='details:w-3  w-4' />
      </button>
    );
  }

  const BoldLine = () => {
    if (!isPhone) return;
    return (
      <div className="absolute top-[10px] left-0 right-0 flex justify-center">
        <button 
          className="w-[101px] h-[5px] bg-[#27272B] rounded-full" 
          onClick={() => setStateOfModal({ modalType: "", state: false, })}
        />
      </div>
    )
  }

  return (
    <>
      <div
        id='calModal'
        className={`
          ${className ? className : ""} 
          details:w-[383px] w-full details:h-max h-full bg-primary details:rounded-[11px] z-50 pt-[24px] 
          details:overflow-hidden px-[24.5px] shadow-[0px_6px_25px_0px_rgba(0,0,0,.16)] border border-[#29292E]
        `}
      >
        <CloseButton />
        <BoldLine />
        <h3 className='my-[18px] text-[22px] w-[290px] font-medium'>
          Book an appointment {monthNames[dateSelected[1]]}, {dateSelected[0]},{" "}
          {dateSelected[2]}
        </h3>

        <div className='flex justify-center flex-col  w-full '>
          <input
            type={"text"}
            name="name"
            placeholder='Full name'
            className=' w-full h-[60px]  rounded-[11px] px-[23px] bg-transparent text-white border border-white ring-none   outline-[#4599FE] placeholder-white mr-[10px] font-medium'
            onChange={handleInputChange}
            value={formData.name}
          />

          <input
            type={"text"}
            name="email"
            placeholder='Email address'
            className=' w-full h-[60px]  rounded-[11px] px-[23px]  ring-none  bg-transparent text-white border border-white placeholder-white   outline-[#4599FE]  font-medium mt-[16px]'
            onChange={handleInputChange}
            value={formData.email}
          />

          <input
            type={"text"} 
            name="phone" 
            placeholder='Phone' 
            className=' w-full h-[60px]  rounded-[11px] px-[23px]  bg-transparent text-white border border-white placeholder-white ring-none   outline-[#4599FE]  font-medium mt-[16px]'
            onChange={handleInputChange}
            value={formData.phone}
          />
          <div className='w-full relative overflow-visible h-[72px] z-30 mt-[16px]'>
            <div
              ref={contactDropDown}
              className='rounded-[11px] cursor-pointer w-full h-max flex flex-col  bg-primary text-white border border-white placeholder-white overflow-hidden'
              onClick={() => menuDropdownSetter(contactDropDown)}
            >
              <div className='w-full h-10  flex  flex-col my-3 pl-4  pr-4 justify-center'>
                <div className='flex flex-row items-center'>
                  <div className='flex flex-col w-full'>
                    <span className='font-medium text-[16px] text-left'>
                      {contactOver}
                    </span>
                  </div>
                  <LandingArrow className='w-4 h-2 mt-1' />
                </div>
              </div>
              <button
                className=' menuDropdownItem'
                onClick={() => {
                  setContactOver("Phone");
                  setFormData({...formData, contact: "phone"});
                }}
              >
                Phone
              </button>
              <button
                className=' menuDropdownItem '
                onClick={() => {
                  setContactOver("WhatsApp");
                  setFormData({...formData, contact: "WhatsApp"});
                }}
              >
                WhatsApp
              </button>
              <button
                className=' menuDropdownItem '
                onClick={() => {
                  setContactOver("E-Mail");
                  setFormData({...formData, contact: "E-Mail"});
                }}
              >
                E-Mail
              </button>
            </div>
          </div>
        </div>
        <textarea
          name="message"
          className=' w-full h-[162px]  rounded-[11px] px-[16px] my-[16px] bg-transparent text-white border border-white placeholder-white ring-none   outline-[#4599FE]  py-4 font-medium'
          onChange={handleInputChange}
          value={formData.message}
          placeholder='Message'
        />
        <div className='flex flex-col gap-3 '>
          <div className='flex w-full h-max items-center '>
            <label
              onClick={() => setTrade(prev => !prev)}
              className='flex items-center space-x-[10px] cursor-pointer w-fit  select-none'
            >
              <div
                className={`w-[17px] h-[17px] flex justify-center items-center rounded-details border-2 ${
                  trade
                    ? "bg-white text-black border-white"
                    : "bg-transparent border-white"
                }`}
              >
                {trade && (
                  <span className='font-bold text-xs text-black'>
                    <CheckIcon width={17} height={17} />
                  </span>
                )}
              </div>
              <span className='font-medium leading-[24px]'>
                I would like to trade
              </span>
            </label>
          </div>
          <div className='flex w-full h-max items-center'>
            <label
              onClick={() => setGetPriceAlert(prev => !prev)}
              className='flex items-center space-x-[10px] cursor-pointer w-fit  select-none'
            >
              <div
                className={`w-[17px] h-[17px] flex justify-center items-center rounded-details border-2 ${
                  getPriceAlert
                    ? "bg-white text-black border-white"
                    : "bg-transparent border-white"
                }`}
              >
                {getPriceAlert && (
                  <span className='font-bold text-xs text-black'>
                    <CheckIcon width={17} height={17} />
                  </span>
                )}
              </div>
              <span className='font-medium leading-[24px]'>
                Get price alerts
              </span>
            </label>
          </div>
        </div>
        {(formData.name && formData.email && formData.phone && formData.contact && validEmail && validPhone) ||
        buttonText == "Thank You!" ? (
          <button
            className='bg-buttonGradient text-white  w-full h-[70px] rounded-[36px] font-semibold text-[15px]   mt-[15px] mb-[20px]'
            onClick={() => {
              submit();
            }}
          >
            {buttonText}
          </button>
        ) : (
          <button
            onClick={() => {
              submit();
            }}
            className='bg-buttonGradient cursor-pointer  text-white  w-full h-[70px] rounded-[36px] font-semibold text-[15px]   mt-[15px] mb-[20px]'
          >
            {buttonText}
          </button>
        )}
      </div>
      <div
        onClick={() => {
          setStateOfModal({
            modalType: "",
            state: false,
          });
        }}
        className='w-full h-[105vh] absolute bg-instaGray opacity-60  flex justify-center z-10 '
      ></div>
    </>
  );
};

export default BookingModal;
