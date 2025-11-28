import React from "react";
import trackingImg from "../../../assets/location-merchant.png";

const BeMarchant = () => {
  return (
    <div className="bg-[url('assets/be-a-merchant-bg.png')] bg-no-repeat p-20 bg-[#03373d] rounded-4xl my-20 text-white">
      <div className="hero-content flex-col lg:flex-row-reverse ">
        <img src={trackingImg} className="max-w-sm" />
        <div>
          <h1 className="text-5xl font-bold">
            Merchant and Customer Satisfaction is Our First Priority
          </h1>
          <p className="py-6">
            We offer the lowest delivery charge with the highest value along
            with 100% safety of your product. Pathao courier delivers your
            parcels in every corner of Bangladesh right on time.
          </p>
          <div className="flex gap-4">
            <button className="btn bg-[#CAEB66] rounded-full border-none">Become a Merchant</button>
          <button className="btn text-[#CAEB66] btn-outline rounded-full hover:bg-blue-300 duration-700">Become a Merchant</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeMarchant;
