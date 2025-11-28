// src/pages/Home/Services/Services.jsx

import ServiceCard from "./ServiceCard";
import { servicesData } from "./ServiceData";

const Services = () => {
  return (
    <section className="py-16 max-w-7xl mx-auto px-4">
      {/* Section Heading */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Our Services</h2>
        <p className="text-gray-600">
          Enjoy fast and reliable parcel delivery with real-time tracking and
          world-class logistics support across Bangladesh.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {servicesData.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </section>
  );
};

export default Services;
