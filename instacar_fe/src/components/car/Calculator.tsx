import React, { useState, useRef, useEffect } from "react";
import LandingArrow from "@/assets/icons/landingPage/landingArrow.svg";

const Calculator = (props: any) => {
  useEffect(() => {
    setCarPrice(props.car?.price);
  }, [props.car?.price]);

  const [interest, setInterest] = useState<number>(5.99);
  const [lengthOfTerm, setLengthOfTerm] = useState<number>(60);
  const [carPrice, setCarPrice] = useState(1);
  const [downPayment, setDownPayment] = useState(0);
  const [carTrade, setCarTrade] = useState(0);
  const showCalculatorBoolean = window.innerWidth > 600 ? true : false;
  const [showCalculator, setShowCalculator] = useState(showCalculatorBoolean);
  const loan: number = carPrice - downPayment - carTrade;
  const monthlyPayment: number =
    ((carPrice - downPayment - carTrade) *
      (interest / 100 / 12) *
      Math.pow(1 + interest / 100 / 12, lengthOfTerm)) /
    (Math.pow(1 + interest / 100 / 12, lengthOfTerm) - 1);
  2;
  const totalInterest: number =
    monthlyPayment * lengthOfTerm - (carPrice - downPayment - carTrade);
  const interestButton: any = useRef();
  const tradeValueButton: any = useRef();
  function menuDropdownSetter(refProp: any) {
    const trackNode: any = refProp.current;
    trackNode.classList.toggle("menuDropdown");
  }
  function onClickCalculator() {
    setShowCalculator(showCalculator ? false : true);
  }

  useEffect(() => {
    const dropdown: any = document.getElementById("dropdown");

    dropdown.addEventListener("click", function () {
      try {
        if (showCalculator == false) {
          setTimeout(() => {
            window.scrollTo(0, document.body.scrollHeight);
          }, 1);
        }
      } catch (err) {}
    });
  });

  function setCarPriceFunction(text: string) {
    text = text.replaceAll("$", "");
    var number: number = Number(text.replaceAll(",", ""));
    if (isNaN(Number(number)) == false) {
      setCarPrice(number);
    }
  }
  function setDownPaymentFunction(text: string) {
    text = text.replaceAll("$", "");
    var number: number = Number(text.replaceAll(",", ""));
    if (isNaN(Number(number)) == false) {
      setDownPayment(number);
    }
  }
  function setCarTradeFunction(text: string) {
    text = text.replaceAll("$", "");
    var number: number = Number(text.replaceAll(",", ""));
    if (isNaN(Number(number)) == false) {
      setCarTrade(number);
    }
  }

  return (
    <div className='w-full h-max'>
      <h3 className='font-medium text-[22px] mb-[28px] '>Payment calculator</h3>
      <div className='w-full h-max details:flex-row flex flex-col mb-4'>
        <div className='details:w-[256px] w-full h-max mr-6 flex flex-col'>
          <div className='w-full h-[72px] rounded-[11px] border-2 border-white flex flex-col pt-[15px] pl-4 mb-[14px] '>
            <span className='font-medium text-[14px] '>CAR PRICE</span>
            <input
              className='font-semibold text-[16px] outline-none bg-transparent'
              value={`$${Number(carPrice).toLocaleString()}`}
              onChange={e => setCarPriceFunction(e.target.value)}
            ></input>
          </div>
          <div className='w-full h-[72px] rounded-[11px] border-2 border-white flex flex-col pt-[15px] pl-4 mb-[14px] '>
            <span className='font-medium text-[14px] '>
              DOWN PAYMENT (OPTIONAL)
            </span>
            <input
              className='font-semibold text-[16px] outline-none bg-transparent'
              value={`$${Number(downPayment).toLocaleString()}`}
              onChange={e => setDownPaymentFunction(e.target.value)}
            ></input>
          </div>
          <div className='w-full h-[72px] rounded-[11px] border-2 border-white flex flex-col pt-[15px] pl-4 mb-[14px] '>
            <span className='font-medium text-[14px] '>
              TRADE-IN VALUE (OPTIONAL)
            </span>
            <input
              className='font-semibold text-[16px] outline-none bg-transparent'
              value={`$${Number(carTrade).toLocaleString()}`}
              onChange={e => setCarTradeFunction(e.target.value)}
            ></input>
          </div>
          <div className='w-full relative overflow-visible h-[72px] mb-[12px] z-30'>
            <div
              ref={interestButton}
              className='rounded-[11px] w-full  flex flex-col   border-2 border-white overflow-hidden z-50 bg-[#121317]'
              onClick={() => menuDropdownSetter(interestButton)}
            >
              <div className='w-full h-10  flex  flex-col my-[14px] px-4 z-40 '>
                <div className='flex flex-row h-full items-center '>
                  <div className='flex flex-col w-full '>
                    <span className='font-medium text-[14px] text-left'>
                      INTEREST RATE
                    </span>
                    <span className='font-semibold text-[16px] text-left'>
                      {interest}%
                    </span>
                  </div>
                  <LandingArrow className='w-4 h-2' />
                </div>
              </div>

              <button
                className=' menuDropdownItem '
                onClick={() => setInterest(4.99)}
              >
                4.99%
              </button>

              <button
                className=' menuDropdownItem '
                onClick={() => setInterest(5.99)}
              >
                5.99%
              </button>
              <button
                className=' menuDropdownItem '
                onClick={() => setInterest(6.99)}
              >
                6.99%
              </button>
            </div>
          </div>
          <div className='w-full relative overflow-visible h-[72px] mb-[14px] z-20'>
            <div
              ref={tradeValueButton}
              className='rounded-[11px] w-full  flex flex-col   border-2 border-white overflow-hidden bg-[#121317]'
              onClick={() => menuDropdownSetter(tradeValueButton)}
            >
              <div className='w-full h-10  flex  flex-col my-[14px] px-4 '>
                <div className='flex flex-row h-full items-center '>
                  <div className='flex flex-col w-full'>
                    <span className='font-medium text-[14px] text-left'>
                      LENGTH OF TERM
                    </span>
                    <span className='font-semibold text-[16px] text-left'>
                      {lengthOfTerm} Months
                    </span>
                  </div>
                  <LandingArrow className='w-4 h-2' />
                </div>
              </div>

              <button
                className=' menuDropdownItem '
                onClick={() => setLengthOfTerm(60)}
              >
                60 Months
              </button>

              <button
                className=' menuDropdownItem '
                onClick={() => setLengthOfTerm(90)}
              >
                90 Months
              </button>
              <button
                className=' menuDropdownItem '
                onClick={() => setLengthOfTerm(120)}
              >
                120 Months
              </button>
            </div>
          </div>
        </div>
        <div className='w-[374px] details:h-[512px] h-full rounded-[11px] border-2 border-white flex flex-col items-center py-[14px] overflow-hidden w-full  '>
          <h1 className='text-[22px] text-[#4599FE]  tracking-normal font-bold'>
            $
            {Number((totalInterest + loan) / lengthOfTerm).toLocaleString(
              undefined,
              {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }
            )}
            /month
          </h1>
          <span className='w-full text-[14px] text-center'>
            Estimated payment for {lengthOfTerm} months at {interest}% APR*
          </span>
          {showCalculator ? (
            <div className='w-full h-full px-[19px] flex flex-col gap-y-[15px] mt-[18px] '>
              <div className='w-full h-max flex justify-between'>
                <span className='text-[16px]'>Car price</span>
                <span className='font-semibold'>
                  ${Number(carPrice).toLocaleString()}
                </span>
              </div>
              <div className='w-full h-max flex justify-between'>
                <span className='text-[16px]'>Down payment</span>
                <span className='font-semibold'>
                  ${downPayment.toLocaleString()}
                </span>
              </div>
              <div className='w-full h-max flex justify-between'>
                <span className='text-[16px]'>Trade-in value</span>
                <span className='font-semibold'>
                  ${carTrade.toLocaleString()}
                </span>
              </div>
              <div className='w-full h-max flex flex-col'>
                <div className='w-full h-max flex justify-between'>
                  <span className='text-[16px]'>Estimated sales tax</span>
                  <span className='font-semibold'>Calculated by</span>
                </div>
                <div className='w-full h-max flex justify-between'>
                  <span className='text-[16px]'>
                    {/* ({props.car?.salesTax.toFixed(2).toLocaleString()}%) */}
                    (0.00$)
                  </span>
                  <span className='font-semibold'>dealer/car owner</span>
                </div>
              </div>
              <div className='w-full h-max flex justify-between'>
                <span className='text-[16px]'>Other fees*</span>
                <span className='font-semibold'>
                  {/* {props.car?.otherFees
                    ? "$" + props.car?.otherFees
                    : "Not included"} */}
                  Not included
                </span>
              </div>
              <div className='w-full h-[1px] bg-[#B8CAD1] '></div>
              <div className='w-full h-max flex justify-between'>
                <span className='text-[16px]'>Total loan amount</span>
                <span className='font-semibold'>${loan.toLocaleString()}</span>
              </div>
              <div className='w-full h-max flex justify-between'>
                <span className='text-[16px]'>Total interest paid</span>
                <span className='font-semibold'>
                  $
                  {totalInterest.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className='w-full h-max flex flex-col'>
                <div className='w-full h-max flex justify-between'>
                  <span className='text-[16px]'>Total loan & interest</span>
                  <span className='font-semibold'>
                    $
                    {(monthlyPayment * lengthOfTerm).toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className='w-full h-max flex justify-between'>
                  <span className='text-[16px]'>paid</span>
                </div>
              </div>
              <div className='w-full h-max flex justify-between'>
                <span className='text-[16px]'>Monthly payment</span>
                <span className='font-semibold'>
                  $
                  {monthlyPayment.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
          ) : (
            <div></div>
          )}
          <button
            id='dropdown'
            className='w-max h-[20px] font-medium mt-1 mb-[20px] details:hidden flex flex-row items-center'
            onClick={() => onClickCalculator()}
          >
            {showCalculator ? (
              <span className='mr-1'>Hide</span>
            ) : (
              <span className='mr-1'>Show</span>
            )}{" "}
            price breakdown{" "}
            {showCalculator ? (
              <LandingArrow className='ml-1 rotate-180' />
            ) : (
              <LandingArrow className='ml-1' />
            )}
          </button>
        </div>
      </div>
      <p className='font-normal text-[12px] w-full details:mb-0 details:h-[50px] h-[80px] whitespace-normal mb-[88px] tracking-normal leading-[15px]'>
        *Title and other fees and incentives are not included in this
        calculation, which is an estimate only. Monthly payment estimates are
        for informational purpose and do not represent a financing offer from
        the seller of this vehicle. Other taxes may apply.
      </p>
    </div>
  );
};

export default Calculator;
