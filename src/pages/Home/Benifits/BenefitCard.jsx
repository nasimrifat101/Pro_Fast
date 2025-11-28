import React from "react";

const BenefitCard = ({benefits}) => {
  return (
    <div className="flex flex-col gap-6 px-4">
      {benefits.map((item, i) => (
        <div
          key={i}
          className="card bg-base-200 shadow-md p-5 flex-row items-center"
        >
          {/* Left Image */}
          <img
            src={item.image}
            className="h-32 w-32 object-contain mr-4"
            alt={item.title}
          />

          {/* Vertical Divider */}
          <div className="border-l border-gray-400 h-16 mx-4 hidden md:block"></div>

          {/* Right text */}
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-1 urbanist mb-4">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BenefitCard;
