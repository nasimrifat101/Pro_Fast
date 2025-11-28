// src/pages/Home/Services/ServiceCard.jsx

import * as Icons from "react-icons/fa";

const ServiceCard = ({ title, description, icon }) => {
  const IconComponent = Icons[icon];

  return (
    <div className="card text-center bg-base-100 hover:bg-green-400 duration-700 ease-in-out shadow-md p-6 rounded-xl hover:shadow-xl transition">
      <div className="text-primary text-4xl mb-4 flex justify-center">
        {IconComponent && <IconComponent />}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-primary">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
};

export default ServiceCard;
