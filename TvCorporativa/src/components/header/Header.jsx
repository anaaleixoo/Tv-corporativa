import React from "react";
import LogoVortek from "../../assets/img/LogoVortek.png";
import "./Header.css";

import { FaRegFileAlt, FaEye, FaPlus, FaSignOutAlt } from "react-icons/fa";

const Header = () => {
  return (
    <header className="header">
      <div className="logo-section">
        <img src={LogoVortek} alt="Logo Vortek" />
      </div>

      <div className="icons-section">
        <FaRegFileAlt className="icon" />
        <FaEye className="icon" />
        <FaPlus className="icon" />
        <FaSignOutAlt className="icon" />
      </div>
    </header>
  );
};

export default Header;