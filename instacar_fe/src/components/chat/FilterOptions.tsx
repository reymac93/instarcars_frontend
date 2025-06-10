import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  DividerHorizontalIcon,
} from "@radix-ui/react-icons";
import React, { useEffect, useState } from "react";
import { Close } from "../ui/icons";

const categoryMapping = {
  year: "year",
  transmission: "transmission",
  fuel_type: "fuel_type",
  drivetrain: "drivetrain",
  bodyType: "body_type",
  sellerType: "seller_type",
  doors: "doors",
  exteriorColors: "exterior_color",
  condition: "condition",
  kilometers: "kilometers",
  // Add other mappings if necessary
};

const initialFilters = {
  year: { min: "Newest", max: "Newest" },
  kilometers: { from: "All", to: "All" },
  condition: { used: false, new: false, "Certified pre-owned": false },
  transmission: { automatic: false, manual: false },
  fuel_type: {
    gas: false,
    diesel: false,
    electric: false,
    hybrid: false,
    other: false,
  },
  drivetrain: {
    "Four-weel drive": false,
    "(AWD) all-wheel drive": false,
    "(FWD) front-wheel drive": false,
    "(RWD) rear-wheel drive": false,
    other: false,
  },
  bodyType: {
    sedan: false,
    suv: false,
    sportsCar: false,
    convertible: false,
    van: false,
    hatchback: false,
    pickupTruck: false,
    wagon: false,
    other: false,
  },
  sellerType: { dealer: false, private: false },
  doors: {
    "2/3 doors": false,
    "4/5 doors": false,
  },
  exteriorColors: [
    { item: "Black", isChecked: false, hex: "#000000" },
    { item: "Grey", isChecked: false, hex: "#919192" },
    { item: "Beige", isChecked: false, hex: "#B79A6F" },
    { item: "Brown", isChecked: false, hex: "#73531F" },
    { item: "Red", isChecked: false, hex: "#D43B3C" },
    { item: "Green", isChecked: false, hex: "#6D9D30" },
    { item: "Blue", isChecked: false, hex: "#3460B8" },
    { item: "Purple", isChecked: false, hex: "#7E56D5" },
    { item: "Gold", isChecked: false, hex: "#BB9314" },

    { item: "White", isChecked: false, hex: "#FFFFFF" },
    { item: "Orange", isChecked: false, hex: "#D46E25" },

    { item: "Silver", isChecked: false, hex: "#A4A4A5" },

    { item: "Yellow", isChecked: false, hex: "#CBB109" },
    {
      item: "Other",
      isChecked: false,
      hex: "linear-gradient(169.87deg, #031E49 16.08%, #0E3143 19.6%, #88FF00 48.12%, #EE0405 83.67%)",
    },
  ],
};

const CustomSelect = ({ label, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  return (
    <div className='relative flex-1 w-full h-[82px] md:w-[177px]'>
      <div
        onClick={toggleDropdown}
        className={`p-4 w-full border-[1.5px] border-white rounded-lg cursor-pointer text-white `}
      >
        <span className='block text-sm font-medium leading-[21px] '>
          {label}
        </span>
        <span className='block font-semibold'>{value || options[0]}</span>
        <span className='absolute right-3 top-1/2 transform -translate-y-1/2 text-white'>
          {isOpen ? (
            <ChevronUpIcon width={21} height={21} />
          ) : (
            <ChevronDownIcon width={21} height={21} />
          )}
        </span>
      </div>
      {isOpen && (
        <div className='absolute top-full left-0 w-full bg-black text-white mt-1  shadow-lg z-10 border rounded-lg  '>
          {options.map(
            (
              option: unknown,
              i: number
            ) => (
              <div
                key={i}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className='p-3 hover:bg-gray-700 -lg  cursor-pointer '
                style={{
                  borderBottom:
                    i === options.length - 1 ? "none" : "1px solid #4B5563",
                  borderRadius:
                    i === 0 || i === options.length - 1
                      ? "8px 8px 8px 8px"
                      : "",
                }}
              >
                {option as React.ReactNode}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

const CustomCheckbox = ({ label, checked, onChange }) => {
  return (
    <label
      onClick={onChange}
      className='flex items-center w-full flex-row-reverse details:flex-row details:space-x-[10px] cursor-pointer details:w-fit  select-none justify-between details:justify-normal'
    >
      <div
        className={`w-[23px] h-[23px] flex justify-center items-center rounded-md border-2 ${
          checked
            ? "bg-white text-black border-white"
            : "bg-transparent border-white"
        }`}
      >
        {checked && (
          <span className='font-bold text-xs text-black'>
            <CheckIcon width={23} height={23} />
          </span>
        )}
      </div>
      <span className='font-medium leading-[24px] '>{label}</span>
    </label>
  );
};

const ExteriorColorCheckbox = ({ color, checked, onChange, colorName }) => {
  return (
    <label
      onClick={onChange}
      className='flex items-center space-x-[10px] cursor-pointer w-fit  select-none whitespace-nowrap'
    >
      <div
        className={`w-[23px] h-[23px] flex justify-center items-center rounded-md border-2 ${
          checked
            ? "bg-white text-black border-white"
            : "bg-transparent border-white"
        }`}
      >
        {checked && (
          <span className='font-bold text-xs text-black'>
            <CheckIcon width={23} height={23} />
          </span>
        )}
      </div>
      <span className='font-medium leading-[24px]'>{colorName}</span>
      <div
        style={{
          background: color,
        }}
        className={`border rounded-full w-[23px] h-[23px] border-white`}
      />
    </label>
  );
};

const Divider = () => {
  return (
    <DividerHorizontalIcon
      viewBox=''
      className='w-full h-[1px] bg-divider mb-[25px]'
    />
  );
};

const mapFiltersToOutput = input => {
  const getSelectedKey = filterObj => {
    const selectedKey = Object.keys(filterObj).find(key => {
      return filterObj[key] === true;
    });
    return selectedKey ? selectedKey : null;
  };

  const getColor = colors => {
    const selectedColor = colors.find(color => color.isChecked);
    return selectedColor ? selectedColor.item : null;
  };

  return {
    // car_type: getSelectedKey(input.car_type) || null,
    max_price: null,
    min_price: null,
    make: null,
    model: null,
    year_range: "2005-2025",
    mileage: null,
    transmission: getSelectedKey(input.transmission) || null,
    fuel_type: getSelectedKey(input.fuel_type) || null,
    drivetrain: getSelectedKey(input.drivetrain) || null,
    body_type: getSelectedKey(input.bodyType) || null,
    doors: getSelectedKey(input.doors) || null,
    color: getColor(input.exteriorColors) || null,
    seller_type: null,
  };
};

const FilterOptions = ({
  setShowFilterOptions,
  sendMessage,
  setMessages,
  setIsLoading,
  facetCounts,
  totalFacets,
  setTotalFacets,
  selectedFilters,
  setSelectedFilters
}: {
  setShowFilterOptions: (showFilterOptions: boolean) => void;
  sendMessage: (message: string) => void;
  setMessages: (messages: any) => void;
  setIsLoading: (isLoading: boolean) => void;
  facetCounts: any;
  totalFacets: any;
  setTotalFacets: any;
  selectedFilters: any;
  setSelectedFilters: any;
}) => {
  const [showExteriorColor, setShowExteriorColor] = useState(false);
  const [filters, setFilters] = useState<any>({...initialFilters});

  useEffect(()=>{
    Object.keys(selectedFilters).length ? setFilters(selectedFilters) : setFilters({...initialFilters})
  }, [selectedFilters])

  const calculateTotalSelectedCount = () => {
    let total = 0;
    for (const category in filters) {
      const apiCategory = categoryMapping[category];
      if (facetCounts && facetCounts[apiCategory]) {
        if (category === "year") {
          const minYear = filters.year.min;
          const maxYear = filters.year.max;

          facetCounts[apiCategory].forEach(
            (year: { item: string; count: number }) => {
              const start = parseInt(minYear);
              const end = parseInt(maxYear);

              if (
                (!start && end && parseInt(year.item) <= end) || 
                (start && !end && parseInt(year.item) >= start) || 
                (parseInt(year.item) >= start && parseInt(year.item) <= end)
              ) {
                total += year.count;
              }
              // if (
              //   parseInt(year.item) >= parseInt(minYear) &&
              //   parseInt(year.item) <= parseInt(maxYear)
              // ) {
              //   if (!minYear || !maxYear) return (total += year.count);
              //   total += year.count;
              // }
            }
          );
        } else if (category === "exteriorColors") {
          filters.exteriorColors.forEach(color => {
            if (color.isChecked) {
              const facet = facetCounts[apiCategory].find(
                (item: { item: string }) =>
                  item.item.toLowerCase() === color.item.toLowerCase()
              );
              if (facet) {
                total += facet.count;
              }
            }
          });
        } else if (category === "kilometers") {
          const fromStr = filters.kilometers.from;
          const toStr = filters.kilometers.to;

          facetCounts[apiCategory].forEach((km: { item: string; count: number }) => {
            const start = parseInt(fromStr);
            const end = parseInt(toStr);

            if (
              (!start && !end) ||
              (!start && end && parseInt(km.item) <= end) || 
              (start && !end && parseInt(km.item) >= start) || 
              (parseInt(km.item) >= start && parseInt(km.item) <= end)
            ) {
              total += km.count;
            }
          });
        } else {
          for (const filter in filters[category]) {
            if (filters[category][filter]) {
              const facet = facetCounts[apiCategory].find(
                (item: { item: string }) =>
                  item.item.toLowerCase() === filter.toLowerCase()
              );
              if (facet) {
                total += facet.count;
              }
            }
          }
        }
      }
    }
    setTotalFacets(total);
  };

  useEffect(() => {
    calculateTotalSelectedCount();
  }, [filters, facetCounts]);

  const handleCheckboxChange = (category: string, filter: string | number) => () => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [category]: {
        ...prevFilters[category],
        [filter]: !prevFilters[category][filter],
      },
    }));
  };

  const handleSelectChange = (category: string, key: string, value: any) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [category]: {
        ...prevFilters[category],
        [key]: value,
      },
    }));
  };

  const handleFilterSubmit = async () => {
    setIsLoading(true);
    setSelectedFilters(filters)
    sendMessage(
      JSON.stringify({
        type: "message",
        text: "Based on the filters, find me cars",
        filter: mapFiltersToOutput(filters),
        metadata: null,
      })
    );
    setMessages(prevMessages => [
      ...prevMessages,
      {
        role: "assistant",

        text: {
          content: `Based on your filter options, I'll find your
          results. And remember, feel free to change
          your filter options at any time!`,
        },
      },
    ]);
    setShowFilterOptions(false);
  };

  return (
    <div
      className='
        fixed details:fixed overflow-y-auto flex flex-col details:block overflow-auto !z-50 text-white 
        top-0 left-0 details:left-1/2 details:-translate-x-1/2 details:rounded-[25px] details:border-2 
        w-screen details:w-[900px] details:max-w-[953px] h-full details:h-[calc(80vh)] details:mt-[10vh] 
        bg-primary details:bg-black details:shadow-[0px_0px_55px_10px_rgba(0,0,0,.55)] details:border-transparent 
        filter-border scrollbar-none
      '
    >
      <div className='details:block details:sticky details:bg-black details:z-50 details:top-0 details:left-0 hidden mb-[30px] px-[20px] pt-6 pr-[28px]'>
        <div className='flex justify-between items-center'>
          <ArrowLeftIcon
            width={30}
            height={25}
            onClick={() => {
              showExteriorColor && setShowExteriorColor(false);
              !showExteriorColor && setShowFilterOptions(false);
            }}
            className='cursor-pointer'
          />
          <h6 className='font-bold text-[30px] leading-[30px] h-[30px] text-white'>
            Filter options
          </h6>
          <div
            className='cursor-pointer'
            onClick={() => {
              setShowFilterOptions(false);
            }}
          >
            <Close width={21} height={21} className='p-[10px]' />
          </div>
        </div>
      </div>
      <div className='block details:hidden border-b border-divider py-3 mt-4 mb-4'>
        <div className='px-[24px] flex items-center'>
          {showExteriorColor ? (
            <div
              className='cursor-pointer'
              onClick={() => setShowExteriorColor(false)}
            >
              <ArrowLeftIcon width={21} height={21} />
            </div>
          ) : (
            <div
              className='cursor-pointer'
              onClick={() => setShowFilterOptions(false)}
            >
              <Close width={21} height={21} />
            </div>
          )}
          <h6 className='font-bold text-[20px] leading-[30px] h-[30px] text-white ml-5'>
            Filters
          </h6>
        </div>
      </div>
      {/* Main content */}
      {/* Year */}
      {!showExteriorColor && (
        <div className='details:!pt-0 px-[24px] details:p-6 details:pr-[28px] overflow-auto h-[calc(100%-166px)]'>
          <div className=''>
            <p className='details:font-bold mb-3 font-semibold details:mb-4'>
              Year
            </p>

            <div className='grid grid-cols-2 w-full md:w-fit gap-1 md:gap-2 details:gap-x-[15px] mb-[25px] border-white rounded-[11px]  '>
              <CustomSelect
                label='Min. year'
                options={[
                  ...(facetCounts?.year
                    ? facetCounts.year.map((year: { item: any }) => year.item)
                    : []),
                ]}
                value={filters.year.min}
                onChange={(min: any) =>
                  handleSelectChange("year", "min", min)
                }
              />

              <CustomSelect
                label='Max. year'
                options={[
                  ...(facetCounts?.year
                    ? facetCounts.year.map((year: { item: any }) => year.item)
                    : []),
                ]}
                value={filters.year.max}
                onChange={(max: any) =>
                  handleSelectChange("year", "max", max)
                }
              />
            </div>
            <Divider />
          </div>

          {/* Km */}
          <div className=''>
            <p className='font-bold mb-4'>Kilometres</p>

            <div className='grid grid-cols-2 w-full md:w-fit gap-1 md:gap-2 details:gap-x-[15px] mb-[25px] border-white rounded-[11px]'>
              <CustomSelect
                label='From'
                options={[
                  ...(facetCounts?.kilometers
                    ? facetCounts.kilometers.map(
                        (km: { item: any }) => km.item
                      )
                    : []),
                ]} // options={["All", "10,000", "20,000"]}
                value={filters.kilometers.from}
                onChange={from =>
                  handleSelectChange("kilometers", "from", from)
                }
              />

              <CustomSelect
                label='To'
                options={[
                  ...(facetCounts?.kilometers
                    ? facetCounts.kilometers.map(
                        (km: { item: any }) => km.item
                      )
                    : []),
                ]}
                value={filters.kilometers.to}
                onChange={to => handleSelectChange("kilometers", "to", to)}
              />
            </div>
            <Divider />
          </div>

          {/* Condition */}
          <div className=''>
            <p className='font-semibold mb-5'>Condition</p>
            <div className='flex flex-col gap-y-4 details:flex-row details:flex-wrap details:gap-12 details:w-fit mb-[25px]'>
              {facetCounts?.condition &&
                facetCounts.condition.map(
                  (condition: { item: string; count: any }, i: React.Key) => {
                    const conditionKey = condition.item.toLowerCase();
                    return (
                      <CustomCheckbox
                        key={i}
                        label={`${condition.item} (${
                          condition.count >= 1000
                            ? condition.count
                                .toString()
                                .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                            : condition.count || "0"
                        })`}
                        checked={filters.condition[conditionKey]}
                        onChange={handleCheckboxChange(
                          "condition",
                          conditionKey
                        )}
                      />
                    );
                  }
                )}
            </div>
            <Divider />
          </div>
          <div className=''>
            <p className='font-semibold details:mb-5 mb-3'>Transmission</p>
            <div className='flex flex-col gap-y-4 details:flex-row details:flex-wrap details:gap-12  details:w-fit mb-[25px]'>
              {facetCounts?.transmission &&
                facetCounts.transmission.map(
                  (
                    transmission: { item: string; count: any },
                    i: React.Key
                  ) => {
                    const transmissionKey = transmission.item.toLowerCase();
                    return (
                      <CustomCheckbox
                        key={i}
                        label={`${transmission.item} (${
                          transmission.count >= 1000
                            ? transmission.count
                                .toString()
                                .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                            : transmission.count || "0"
                        })`}
                        checked={filters.transmission[transmissionKey]}
                        onChange={handleCheckboxChange(
                          "transmission",
                          transmissionKey
                        )}
                      />
                    );
                  }
                )}
            </div>
            <Divider />
          </div>

          {/* Fuel type */}
          <div className=''>
            <p className='font-semibold details:mb-5 mb-3'>Fuel Type</p>

            <div className='flex flex-col gap-y-4 details:flex-row details:flex-wrap details:gap-12 details:w-fit mb-[25px]'>
              {facetCounts?.fuel_type &&
                facetCounts.fuel_type.map(
                  (fuel_type: { item: string; count: any }, i: React.Key) => {
                    const fuelKey = fuel_type.item.toLowerCase();
                    return (
                      <CustomCheckbox
                        key={i}
                        label={`${fuel_type.item} (${
                          fuel_type.count >= 1000
                            ? fuel_type.count
                                .toString()
                                .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                            : fuel_type.count || "0"
                        })`}
                        checked={filters.fuel_type[fuelKey]}
                        onChange={handleCheckboxChange("fuel_type", fuelKey)}
                      />
                    );
                  }
                )}
            </div>
            <Divider />
          </div>
          <div className=''>
            <p className='font-semibold mb-3 details:mb-5'>Drivetrain</p>
            <div className='flex flex-col gap-y-4 details:flex-row details:flex-wrap details:gap-12 details:w-fit mb-[25px]'>
              {facetCounts?.drivetrain &&
                facetCounts.drivetrain.map(
                  (dt: { item: string; count: any }, i: React.Key) => {
                    const dtKey = dt.item.toLowerCase();
                    return (
                      <CustomCheckbox
                        key={i}
                        label={`${dt.item} (${dt.count || "0"})`}
                        checked={filters.drivetrain[dtKey]}
                        onChange={handleCheckboxChange("drivetrain", dtKey)}
                      />
                    );
                  }
                )}
            </div>
            <Divider />
          </div>
          {/* Body Type */}
          <div className=''>
            <p className='font-semibold mb-3 details:mb-5'>Body Type</p>
            <div className='flex flex-col gap-y-4 details:grid details:flex-wrap details:gap-12 details:grid-cols-3 details:w-fit mb-[25px]'>
              {facetCounts?.body_type &&
                facetCounts.body_type.map(
                  (bodyType: { item: string; count: any }, i: React.Key) => {
                    const bodyKey = bodyType.item.toLowerCase();
                    return (
                      <CustomCheckbox
                        key={i}
                        label={`${bodyType.item} (${bodyType.count || "0"})`}
                        checked={filters.bodyType[bodyKey]}
                        onChange={handleCheckboxChange("bodyType", bodyKey)}
                      />
                    );
                  }
                )}
            </div>
            <Divider />
          </div>
          {/* Seller Type */}
          <div className=''>
            <p className='font-semibold mb-5'>Seller Type</p>
            <div className='flex flex-col gap-y-4 details:flex-row details:flex-wrap details:gap-12 details:w-fit mb-[25px]'>
              {facetCounts?.seller_type &&
                facetCounts.seller_type.map(
                  (
                    sellerType: { item: string; count: any },
                    i: React.Key
                  ) => {
                    const sellerKey = sellerType.item.toLowerCase();
                    return (
                      <CustomCheckbox
                        key={i}
                        label={`${sellerType.item} (${
                          sellerType.count >= 1000
                            ? sellerType.count
                                .toString()
                                .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                            : sellerType.count || "0"
                        })`}
                        checked={filters.sellerType[sellerKey]}
                        onChange={handleCheckboxChange(
                          "sellerType",
                          sellerKey
                        )}
                      />
                    );
                  }
                )}
            </div>
            <Divider />
          </div>

          {/* Doors */}
          <div className=''>
            <p className='font-semibold mb-3 details:mb-5'>Doors</p>
            <div className='flex flex-col gap-y-4 details:flex-row details:flex-wrap details:gap-12 details:w-fit mb-[25px]'>
              {facetCounts?.doors &&
                facetCounts.doors.map(
                  (door: { item: string; count: any }, i: React.Key) => {
                    const doorKey = door.item.toLowerCase();
                    return (
                      <CustomCheckbox
                        key={i}
                        label={`${door.item} (${
                          door.count >= 1000
                            ? door.count
                                .toString()
                                .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                            : door.count || "0"
                        })`}
                        checked={filters.doors[doorKey]}
                        onChange={handleCheckboxChange("doors", doorKey)}
                      />
                    );
                  }
                )}
            </div>
            <Divider />
          </div>
          
          <div
            onClick={() => {
              setShowExteriorColor(true);
            }}
            className='flex items-center w-full details:gap-[10px] cursor-pointer xs:mb-[25px] md:mb-0'
          >
            <span className='font-semibold leading-[24px] flex-1 details:flex-grow-0 details:text-nowrap'>
              Exterior color
            </span>
            <ArrowRightIcon
              width={21}
              height={21}
              className='font-semibold'
            />
          </div>
        </div>
      )}

      {showExteriorColor && (
        <div className='p-8 pt-0 pr-[35px] mb-20 details:mb-0 '>
          <p className='font-bold leading-[24px] mb-5'>Exterior color</p>
          <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3  gap-6 details:gap-12 !w-fit'>
            {facetCounts?.exterior_color &&
              filters.exteriorColors?.map((color, i) => (
                <ExteriorColorCheckbox
                  key={i}
                  color={color.hex}
                  colorName={color.item}
                  checked={color.isChecked}
                  onChange={() => {
                    setFilters(prevFilters => ({
                      ...prevFilters,
                      exteriorColors: prevFilters.exteriorColors.map(
                        (c, index) =>
                          index === i ? { ...c, isChecked: !c.isChecked } : c
                      ),
                    }));
                  }}
                />
              ))}
          </div>
        </div>
      )}
      {/* Footer */}
      <div
        className={`flex mt- details:mt-0  items-center justify-between px-6  py-3 details:bg-[#121317] w-full filter-footer
          ${showExteriorColor ? "fixed  bottom-0 z-50" : "static"}
          `}
      >
        <p
          onClick={() => {
            setFilters({ ...initialFilters });
          }}
          className='details:text-white/80 text-white text-base leading-[24px] font-normal cursor-pointer'
        >
          Clear all
        </p>
        <button
          onClick={handleFilterSubmit}
          className='text-white rounded-[30px] py-[15px] px-[55px] details:text-base text-sm font-semibold leading-[24px] bg-buttonGradient'
        >
          Show {totalFacets || 0} cars
        </button>
      </div>
    </div>
  );
};

export default FilterOptions;
