import React from "react";
import Banner from "../Banner/Banner";
import Services from "../Services/Services";
import BrandSlider from "../Brands/BrandSlider";
import Benefits from "../Benifits/Benefits";



const Home = () => {
  return (
    <div>
      <Banner />
      <Services />
      <BrandSlider/>
      <Benefits/>
    </div>
  );
};

export default Home;
