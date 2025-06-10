import ContactForm from "@/components/common/ContactForm";
import React from "react";

const ContactPage = () => {
  return (
    <div className='details:flex  items-center details:justify-between font-normal text-white  w-[348px] sm:w-[372.7px] md:w-[581px]'>
      <ContactForm
        heading={"We'd love to hear from you."}
        description={
          "Please submit your information below and a instacars representative will get in touch with you."
        }
      />
    </div>
  );
};

export default ContactPage;
