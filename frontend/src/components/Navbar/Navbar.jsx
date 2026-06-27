import "./Navbar.css";

import { FaHome } from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate =
    useNavigate();

  return (

    <nav className="navbar">

      <div className="logo-section">

        <div className="logo-circle">
          S
        </div>

        <h2 className="company-name">
          StudyNova
        </h2>

      </div>

      <div
        className="home-icon-navbar"
        title="Return to Home"
        onClick={() =>
          navigate("/")
        }
      >

        <FaHome />

      </div>

    </nav>

  );

}

export default Navbar;