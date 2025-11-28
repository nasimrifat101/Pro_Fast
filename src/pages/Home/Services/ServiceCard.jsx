// src/pages/Home/Services/ServiceCard.jsx

import * as Icons from "react-icons/fa";

const ServiceCard = ({ title, description, icon }) => {
  const IconComponent = Icons[icon];

  return (
    <div className="card bg-base-100 shadow-md p-6 rounded-xl hover:shadow-xl transition">
      <div className="text-primary text-4xl mb-4">
        {IconComponent && <IconComponent />}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-primary">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
};

export default ServiceCard;
