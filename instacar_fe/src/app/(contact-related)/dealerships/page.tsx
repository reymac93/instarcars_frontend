import ContactForm from "@/components/common/ContactForm";
import React from "react";

const DealershipsPage = () => {
  return (
    <div className='details:flex  items-center details:justify-between font-normal text-white  w-[348px] sm:w-[372.7px] md:w-[581px] '>
      <ContactForm
        heading={"Dealerships"}
        description={
          "We're always looking to partner with dealerships. Fill the form below and representative will get in touch with you."
        }
      />
    </div>
  );
};

export default DealershipsPage;
