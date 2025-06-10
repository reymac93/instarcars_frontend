import React, { useRef, useState, useEffect } from "react";
import ToolTip from "../ui/toolTip";
import LeftArrow from "@/assets/icons/detailPage/calendar-left.svg";
import RightArrow from "@/assets/icons/detailPage/calendar-left.svg";

const Calendar = (props: any) => {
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
          day.innerHTML = i - first_day.getDay() + 1;
          day.classList.add("h-10", "center", "font-medium");

          if (
            i - first_day.getDay() + 1 === dayIdSelect[0] &&
            month === dayIdSelect[1] &&
            year === dayIdSelect[2]
          ) {
            day.classList.add("h-10", "center", "font-medium");
            day.setAttribute("id", "daySelected");
            if (first == true) {
              try {
                props.setDateSelected([Number(day?.innerHTML), month, year]);
              } catch (err) { }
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
            day.classList.add("opacity-40");
            day.classList.add("cursor-default");
          } else {
            day.onclick = function () {
              let dayId = document.getElementById("daySelected");
              dayId?.removeAttribute("id");
              day.setAttribute("id", "daySelected");
              setDayIdSelect([Number(day?.innerHTML), month, year]);
              props.setDateSelected([Number(day?.innerHTML), month, year]);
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

  function onDateSelect() {
    props.setStateOfModal({
      state: true,
      modalType: "modalBook",
    });
  }

  const car: any = props.car;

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
    <div className={`
      ${props.className ? props.className : "details:shadow-[0px_6px_25px_rgba(0,0,0,.16)] details:border border-detailed-stroke"}
      details:w-[411px] w-full h-max rounded-[11px] 
      details:pt-[25px] details:px-[16px] 
      flex flex-col
    `}>
      <div className='w-full h-max flex justify-between'>
        <span className='font-medium text-[22px]'>
          ${Number(car?.price || car?.sellingPrice).toLocaleString()}
        </span>
        <div className='flex items-center'>
          <h3 className='text-[16px]'>
            {
              car?.badge?.marketValue ?
                toMarketValue(car?.badge?.marketValue) :
                (car?.marketPrice && car?.sellingPrice) ?
                  "$" + Number(car?.marketPrice - car?.sellingPrice).toLocaleString() + " Below market" : ""
            }
          </h3>
          {car?.badge?.marketValue || (car?.marketPrice && car?.sellingPrice) ? (
            <ToolTip priceDesc={String(car?.badge?.badgeType).toUpperCase()} />
          ) : (
            <></>
          )}
        </div>
      </div>
      <div className='w-full h-[1px] bg-divider mt-[15px] mb-10 block'></div>
      <div className='flex w-full h-6 items-center mb-[27px]'>
        <button onClick={leftDate} className='w-5 h-6 center'>
          <LeftArrow className='h-4 w-2' />
        </button>
        <div className='w-full flex justify-center items-center'>
          <div className='w-max h-max flex gap-x-[4px]'>
            <p className='font-medium text-[16px]'>{monthNames[currMonth]}</p>
            <p className='font-medium text-[16px]'>{currYear}</p>
          </div>
        </div>
        <button onClick={rightDate} className='w-5 h-6 center'>
          <RightArrow className='rotate-180 h-4 w-2' />
        </button>
      </div>
      <div className='grid grid-cols-7 w-full h-max'>
        <div className='font-semibold text-[14px] text-center'>Sun</div>
        <div className='font-semibold text-[14px] text-center '>Mon</div>
        <div className='font-semibold text-[14px] text-center'>Tue</div>
        <div className='font-semibold text-[14px] text-center'>Wed</div>
        <div className='font-semibold text-[14px] text-center'>Thu</div>
        <div className='font-semibold text-[14px] text-center'>Fri</div>
        <div className='font-semibold text-[14px] text-center'>Sat</div>
      </div>
      <div
        className='grid g grid-cols-7 w-full h-max  justify-center details:gap-x-[16px] gap-x-[10px] details:gap-y-[18px] gap-y-[14px] text-center mt-[10px] '
        ref={calendarDays}
      ></div>

      <button
        className='w-full rounded-[36px] h-[70px] gradient text-white font-semibold text-[16px] mt-[27px] details:mb-[30px] bg-formButtonGradient '
        onClick={onDateSelect}
      >
        Book an appointment
      </button>
    </div>
  );
};

export default Calendar;
