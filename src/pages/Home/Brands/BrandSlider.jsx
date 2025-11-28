import Marquee from "react-fast-marquee";

import logo1 from "../../../assets/brands/amazon.png";
import logo2 from "../../../assets/brands/start_people.png";
import logo3 from "../../../assets/brands/amazon_vector.png";
import logo4 from "../../../assets/brands/casio.png";
import logo5 from "../../../assets/brands/moonstar.png";
import logo6 from "../../../assets/brands/randstad.png";
import logo7 from "../../../assets/brands/star.png";

const brands = [logo1, logo2, logo3, logo4, logo5, logo6, logo7];

const BrandSlider = () => {
  return (
    <div className="py-10 bg-base-200">
        <p className="text-3xl font-bold text-primary text-center mb-12">Trusted By Leading Brands</p>
      <Marquee
        speed={40} // sliding speed
        pauseOnHover={true}
        gradient={false} // disable fade gradient (optional)
      >
        {brands.map((logo, idx) => (
          <div key={idx} className="mx-10">
            <img
              src={logo}
              className="h-24 w-32 gap-36 object-contain"
              alt="brand logo"
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default BrandSlider;
