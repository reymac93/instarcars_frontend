import React, { useRef, useState, useEffect } from "react";

const CalendarLoader = (props: any) => {
  const calendarDays: any = useRef();
  const [currDate, setCurrDate] = useState(new Date());
  const [dayIdSelect, setDayIdSelect] = useState<any[]>([
    currDate.getDate(),
    currDate.getMonth(),
    currDate.getFullYear(),
  ]);
  const [currYear, setCurrYear] = useState(currDate.getFullYear());
  const [currMonth, setCurrMonth] = useState(currDate.getMonth());
  const [first, setFirst] = useState(true);
  useEffect(() => {
    generateCalendar(currMonth, currYear);
  });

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
  function isLeapYear(year: number): boolean {
    return (
      (year % 4 === 0 && year % 100 !== 0 && year % 400 !== 0) ||
      (year % 100 === 0 && year % 400 === 0)
    );
  }

  function generateCalendar(month: number, year: number): any {
    let calendarCurrent = calendarDays.current;
    let days_of_month = [
      31,
      getFebDays(year),
      31,
      30,
      31,
      30,
      31,
      31,
      30,
      31,
      30,
      31,
    ];
    calendarCurrent.innerHTML = "";

    let first_day = new Date(year, month, 1);

    try {
      for (let i = 0; i <= days_of_month[month] + first_day.getDay() - 1; i++) {
        let day: any = document.createElement("button");
        if (i >= first_day.getDay()) {
          day.classList.add(
            "h-5",
            "w-5",
            "ml-[10px]",
            "mt-[10px]",
            "mb-[10px]",
            "center",
            "font-medium",
            "gradientGrey"
          );

          if (
            i - first_day.getDay() + 1 === dayIdSelect[0] &&
            month === dayIdSelect[1] &&
            year === dayIdSelect[2]
          ) {
            day.classList.add("h-10", "center", "font-medium");
            day.setAttribute("id", "daySelectedLoader");
            if (first == true) {
              setFirst(false);
            }
          } else if (
            (i - first_day.getDay() + 1 < currDate.getDate() &&
              currMonth == currDate.getMonth() &&
              currYear <= currDate.getFullYear()) ||
            (currMonth < currDate.getMonth() &&
              currDate.getFullYear() >= currYear) ||
            currYear < currDate.getFullYear()
          ) {
            day.classList.add("cursor-default");
          } else {
            day.onclick = function () {
              let dayId = document.getElementById("daySelectedLoader");
              dayId?.removeAttribute("id");
              day.setAttribute("id", "daySelectedLoader");
              setDayIdSelect([Number(day?.innerHTML), month, year]);
            };
          }
        }

        calendarCurrent.appendChild(day);
      }
    } catch (err) {
      // console.log(err);
    }
  }

  function rightDate(): any {
    if (currMonth == 11) {
      setCurrYear(currYear + 1);
      setCurrMonth(0);
    } else {
      setCurrMonth(currMonth + 1);
    }
  }

  function leftDate(): any {
    if (currMonth == 0) {
      setCurrYear(currYear - 1);
      setCurrMonth(11);
    } else {
      setCurrMonth(currMonth - 1);
    }
  }

  function getFebDays(year: number): number {
    return isLeapYear(year) ? 29 : 28;
  }

  function toMarketValue(marketValue: string) {
    try {
      let marketArr = marketValue.split(" ");
      let firstString = marketArr[1].toLocaleLowerCase();
      let secondString = marketArr[2].toLocaleLowerCase();
      marketValue =
        marketArr[0] +
        " " +
        firstString.charAt(0).toUpperCase() +
        firstString.slice(1) +
        " " +
        secondString.charAt(0).toUpperCase() +
        secondString.slice(1);
      return marketValue;
    } catch (err) { }
  }
  return (
    <div className='md:shadow-instaSearch h-max w-full flex-col rounded-[11px] border-[#FFFFFF] px-[16px] md:ml-[54px] md:flex md:w-[411px] md:border md:pt-[25px]'>
      <div className='hidden h-max w-full justify-between md:flex'>
        <div className='mb-[7.5px] mt-[7.5px] flex h-[22px] w-full items-center'>
          <div className='gradientGrey h-[22px] w-[89px] rounded-[4px]'></div>
          <div className='gradientGrey gradientGrey ml-[112px] h-[22px] w-[156px] rounded-[4px]'></div>
          <div className='gradientGrey ml-[4px] mt-[2px] h-[16px] w-[16px] rounded-full'></div>
        </div>
        <div className='flex items-center'></div>
      </div>
      <div className='mb-10 mt-[15px] hidden h-[1px] w-full bg-[#B8CAD1] md:block'></div>
      <div className='mb-[27px] flex h-6 w-full items-center'>
        <button onClick={leftDate} className='center h-6 w-5'>
          <div className=' gradientGrey h-4 w-4 rounded-full'></div>
        </button>
        <div className='flex w-full items-center justify-center'>
          <div className='gradientGrey -mt-[5px] h-[19px] w-[128px] rounded-[4px]'></div>
        </div>
        <button onClick={rightDate} className='center h-6 w-5'>
          <div className='gradientGrey h-4 w-4 rounded-full'></div>
        </button>
      </div>
      <div className='flex h-max w-full'>
        <div className='gradientGrey h-[19px] w-[31px] rounded-[4px] '></div>
        <div className='gradientGrey ml-[26px] h-[19px] w-[31px] rounded-[4px] '></div>
        <div className='gradientGrey ml-[26px] h-[19px] w-[31px] rounded-[4px] '></div>
        <div className='gradientGrey ml-[26px] h-[19px] w-[31px] rounded-[4px] '></div>
        <div className='gradientGrey ml-[26px] h-[19px] w-[31px] rounded-[4px] '></div>
        <div className='gradientGrey ml-[26px] h-[19px] w-[31px] rounded-[4px] '></div>
        <div className='gradientGrey ml-[26px] h-[19px] w-[31px] rounded-[4px] '></div>
      </div>
      <div
        className='g mt-[10px] grid h-max w-full  grid-cols-7 justify-center gap-x-[10px] gap-y-[14px] text-center md:gap-x-[16px] md:gap-y-[18px] '
        ref={calendarDays}
      ></div>

      <button className='gradientGrey mt-[27px] h-[70px] w-full  rounded-[36px] md:mb-[30px] '></button>
    </div>
  );
};

export default CalendarLoader;
