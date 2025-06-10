/* eslint-disable @typescript-eslint/no-explicit-any */
import { ChevronLeftIcon, ChevronRightIcon } from "@radix-ui/react-icons";
import React, { useState } from "react";
const isValidPhoneNumber = (phone: any) => {
  const phonePattern = /^(\+1\s?)?(\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}$/;
  return phonePattern.test(phone);
};
const Calendar = ({ onBookAppointment }: any) => {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    contact: "",
    appointment_date: "",
  });
  const [touched, setTouched] = useState({
    full_name: false,
    email: false,
    phone: false,
  });

  const handleDayClick = (day: number) => {
    setSelectedDay(day);
  };
  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
    setSelectedDay(null);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
    setTouched({ ...touched, [name]: true });
  };
  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();
  const monthName = currentDate.toLocaleString("default", { month: "long" });

  const year = currentDate.getFullYear();
  const today = new Date();
  const isCurrentMonth =
    currentDate.getMonth() === today.getMonth() &&
    currentDate.getFullYear() === today.getFullYear();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (!isValidPhoneNumber(formData.phone)) {
      return;
    }
    if (selectedDay) {
      formData.appointment_date = new Date(
        Date.UTC(year, currentDate.getMonth(), selectedDay)
      ).toISOString();
    }

    onBookAppointment(formData);
  };
  return (
    <div
      className={"w-full h-full p-4 flex flex-col rounded-xl"}
      style={{ marginBottom: "28px" }}
    >
      <div className={"flex justify-between items-center"}>
        <button className={"w-2 h-4"} onClick={handlePrevMonth}>
          <ChevronLeftIcon />
        </button>

        <div className={"flex flex-col items-center font-medium"}>
          <p>{monthName}</p>
          <p>{year}</p>
        </div>
        <button className={"w-2 h-4"} onClick={handleNextMonth}>
          <ChevronRightIcon />
        </button>
      </div>
      <div
        className={
          "grid grid-cols-[repeat(7,1fr)] text-sm font-semibold text-center"
        }
      >
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, index) => (
          <div key={index} className={""}>
            {day}
          </div>
        ))}
      </div>
      <div className={"grid grid-cols-[repeat(7,1fr)] gap-2 mt-2"}>
        {[...Array(daysInMonth)].map((_, day) => {
          const date = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            day + 1
          );
          const isPastDate = date < today && !isCurrentMonth;
          return (
            <button
              key={day + 1}
              className={`${"h-100 flex justify-center items-center font-medium opacity-100 cursor-pointer rounded-full  border-none bg-white text-black w-fit p-3 disabled:opacity-40 disabled:cursor-not-allowed"} ${
                selectedDay === day + 1
                  ? "bg-blue-500 text-white rounded-full w-10"
                  : ""
              }`}
              onClick={() => handleDayClick(day + 1)}
              disabled={
                isPastDate || (isCurrentMonth && day + 1 < today.getDate())
              }
            >
              {day + 1}
            </button>
          );
        })}
      </div>
      <button
        onClick={() => selectedDay && setIsFormVisible(prev => !prev)}
        className={
          "mt-5 h-12 bg-blue-400 text-white border-none rounded-[30px] font-semibold cursor-pointer flex-shrink-0"
        }
      >
        Book an appointment
      </button>
      {isFormVisible && selectedDay && (
        <form className={"flex flex-col gap-3 mt-3"} onSubmit={handleSubmit}>
          <p>
            Book an appointment for {monthName} {selectedDay}, {year}
          </p>
          <input
            type='text'
            name='full_name'
            placeholder='Full name'
            value={formData.full_name}
            onChange={handleInputChange}
            required
            className={`${
              touched.full_name && formData.full_name === ""
                ? "!border-red-500"
                : ""
            } p-4 border border-[#b8cad1] rounded-lg w-full outline-none`}
          />
          <input
            type='email'
            name='email'
            placeholder='Email address'
            value={formData.email}
            onChange={handleInputChange}
            required
            className={`${
              touched.email &&
              !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
                ? "!border-red-500"
                : ""
            } p-4 border border-[#b8cad1] rounded-lg w-full outline-none`}
          />
          <input
            type='tel'
            name='phone'
            placeholder='Phone'
            value={formData.phone}
            onChange={handleInputChange}
            onInput={e => {
              const target = e.target as HTMLInputElement;
              target.value = target.value.replace(/[^0-9+\-()\s]/g, "");
            }}
            required
            className={`${
              touched.phone && !isValidPhoneNumber(formData.phone)
                ? "!border-red-500"
                : ""
            } p-4 border border-[#b8cad1] rounded-lg w-full outline-none`}
          />
          {/* <select
            name="contact"
            value={formData.contact}
            onChange={handleInputChange}
          >
            <option value="">Contact me over?</option>
            <option value="Email">Email</option>
            <option value="Phone">Phone</option>
          </select> */}
          <button
            type='submit'
            className={
              "mt-5 h-12 bg-blue-400 text-white border-none rounded-[30px] font-semibold cursor-pointer flex-shrink-0"
            }
          >
            Send
          </button>
        </form>
      )}
    </div>
  );
};

export default Calendar;
