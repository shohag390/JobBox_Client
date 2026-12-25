import React from "react";
import Hero from "./Hero";
import LatestJobs from "../Jobs/LatestJobs";
import Marketplace from "./Marketplace";

const HomePage = () => {
  return (
    <>
      <Hero />
      <Marketplace />
      <LatestJobs />
    </>
  );
};

export default HomePage;
