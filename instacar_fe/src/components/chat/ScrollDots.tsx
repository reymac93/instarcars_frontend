import React, { useEffect, useRef } from 'react';

const DotWidth = 20;
const GAP = 4;

interface ScrollDotsProps {
  count: number;
  activeIndex: number;
  className?: string;
  onDotClick: (index: number) => void;
}

const ScrollDots: React.FC<ScrollDotsProps> = ({ count, activeIndex, className, onDotClick }) => {
  const [fromDot, setFromDot] = React.useState<number>(0);
  const [toDot, setToDot] = React.useState<number>(4);
  const [steps, setSteps] = React.useState<number[]>([]);

  const rootContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSteps(Array.from({ length: count }, (_, i) => i * (DotWidth + GAP)));
  }, [count]);

  useEffect(() => {
    if (activeIndex > 0 && activeIndex === fromDot) {
      setFromDot(fromDot - 1);
      setToDot(toDot - 1);
    } else if (activeIndex < (count - 1) && activeIndex === toDot) {
      setFromDot(fromDot + 1);
      setToDot(toDot + 1);
    } else if (activeIndex >= 0 && activeIndex < 5) {
      setFromDot(0);
      setToDot(4);
    } else {
      setFromDot(count - 5);
      setToDot(count - 1);
    }
  }, [activeIndex]);

  useEffect(() => {
    if (rootContainerRef.current) {
      rootContainerRef.current.scrollTo({ left: steps[fromDot], behavior: 'smooth' });
    }
  }, [fromDot]);

  return (
    <div ref={rootContainerRef} className={`overflow-x-auto max-w-[116px] mx-auto overflow-hidden scrollbar-none pointer-events-none ${className || ""}`}>
      <div className='flex justify-center items-center gap-[4px]' style={{width: count >= 5 ? 'fit-content' : '100%'}}>
        {
          Array.from({ length: count }, (_, i) => (
            <div
              key={i}
              className={`
                rounded-full cursor-pointer w-[20px] h-[20px] flex justify-center items-center pointer-events-auto 
              `}
              onClick={() => onDotClick(i)}
            >
              <div 
                className={`
                  rounded-full bg-[#fff] transition-all duration-500
                  ${i === activeIndex ? 'opacity-100 w-[11px] h-[11px]' : 'opacity-25 w-[6px] h-[6px]'}
                `}
              />
            </div>
          ))
        }
      </div>
    </div>
  );
};

export default ScrollDots;
