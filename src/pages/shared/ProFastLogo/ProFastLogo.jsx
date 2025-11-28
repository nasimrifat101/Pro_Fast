import React from "react";
import logo from "../../../assets/logo.png";

const ProFastLogo = () => {
  return (
    <div className="flex items-baseline">
      <img className="mb-2" src={logo} alt="ProFast Logo" />
      <p className="text-3xl -ms-4 font-extrabold">Profast</p>
    </div>
  );
};

export default ProFastLogo;
