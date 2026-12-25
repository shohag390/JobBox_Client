import React from "react";
import SectionHeader from "../../components/SectionHeader";

const LatestJobs = () => {
  return (
    <div className="px-5 md:px-12 lg:px-37 2xl:px-50 py-10 md:py-14 lg:py-20">
      <SectionHeader
        title={"Latest Jobs Post"}
        description={
          "Explore the different types of available jobs to apply discover which is right for you."
        }
      />

      <div className="h-10 w-full bg-amber-200"></div>
    </div>
  );
};

export default LatestJobs;
