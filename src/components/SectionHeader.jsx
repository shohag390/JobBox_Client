import React from "react";

const SectionHeader = ({ title, description }) => {
  return (
    <div className="pb-6 md:pb-8 lg:pb-10 2xl:pb-12">
      <h2 className="text-[20px] md:text-[25px] lg:text-[30px] 2xl:text-[35px] font-medium md:font-semibold lg:font-bold text-[#05264e]">
        {title}
      </h2>
      <p className="text-[14px] md:text-[16px] lg:text-[18px] text-[#4f5e64]">
        {description}
      </p>
    </div>
  );
};

export default SectionHeader;
