import React from "react";

const SectionHeader = ({ title, description }) => {
  return (
    <div>
      <h2 className="text-[25px] md:text-[30px] lg:text-[35px] font-medium md:font-semibold lg:font-bold text-[#05264e]">
        {title}
      </h2>
      <p className="text-[14px] md:text-[16px] lg:text-[18px] text-[#4f5e64]">
        {description}
      </p>
    </div>
  );
};

export default SectionHeader;
