import ContactForm from "@/components/common/ContactForm";
import React from "react";

const InvestorsPage = () => {
  return (
    <div className='details:flex  items-center details:justify-between font-normal text-white  w-[348px] sm:w-[372.7px] md:w-[581px]   '>
      {/* lg:w-[708px] xl:w-[964px] 2xl:w-[1220px] 3xl:w-[1458px] */}
      <ContactForm
        heading={"Investors"}
        description={
          "We're always looking to expand our relations with potential investors. Fill the form below and representative will get in touch with you."
        }
      />
    </div>
  );
};

export default InvestorsPage;
