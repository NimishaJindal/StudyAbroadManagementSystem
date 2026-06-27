import "./Home.css";

import { useNavigate } from "react-router-dom";

import {
  FaUniversity,
  FaGraduationCap,
  FaFileAlt,
  FaGlobe,
  FaUserGraduate,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

function Home() {

  const navigate =
    useNavigate();

  return (

    <div className="home-page">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">

          StudyAbroad

        </div>

        <div className="nav-links">

          <a href="#about">
            About
          </a>

          <a href="#services">
            Services
          </a>

          <a href="#contact">
            Contact
          </a>

          <button
            onClick={() =>
              navigate("/login")
            }
          >
            Login
          </button>

<button
  className="signup-btn"
  onClick={() =>
    navigate("/register")
  }
>
  Sign Up
</button>

        </div>

      </nav>

      {/* HERO */}

      <section className="hero">

        <div className="hero-content">

          <h1>

            Study Abroad
            Made Easy

          </h1>

          <p>

            Apply to universities,
            upload documents,
            track applications,
            and accept offers
            from one platform.

          </p>

<button
  onClick={() =>
    navigate("/register")
  }
>
  Get Started
</button>

        </div>

      </section>

      {/* STATS */}

      <section className="stats">

        <div className="stat">

          <h2>100+</h2>

          <p>
            Universities
          </p>

        </div>

        <div className="stat">

          <h2>500+</h2>

          <p>
            Programs
          </p>

        </div>

        <div className="stat">

          <h2>1000+</h2>

          <p>
            Students
          </p>

        </div>

        <div className="stat">

          <h2>50+</h2>

          <p>
            Countries
          </p>

        </div>

      </section>

      {/* SERVICES */}

      <section
        className="services"
        id="services"
      >

        <h2>
          What We Offer
        </h2>

        <div className="service-grid">

          <div className="service-card">

            <FaUniversity />

            <h3>
              Universities
            </h3>

            <p>
              Explore top
              universities
              worldwide.
            </p>

          </div>

          <div className="service-card">

            <FaGraduationCap />

            <h3>
              Programs
            </h3>

            <p>
              Find suitable
              courses and
              admissions.
            </p>

          </div>

          <div className="service-card">

            <FaFileAlt />

            <h3>
              Applications
            </h3>

            <p>
              Apply directly
              through our
              platform.
            </p>

          </div>

          <div className="service-card">

            <FaGlobe />

            <h3>
              Global Access
            </h3>

            <p>
              Opportunities
              across multiple
              countries.
            </p>

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="steps">

        <h2>
          How It Works
        </h2>

        <div className="steps-grid">

          <div>

            <span>1</span>

            Create Profile

          </div>

          <div>

            <span>2</span>

            Upload Documents

          </div>

          <div>

            <span>3</span>

            Apply Online

          </div>

          <div>

            <span>4</span>

            Accept Offer

          </div>

        </div>

      </section>

      {/* ABOUT */}

      <section
        className="about"
        id="about"
      >

        <h2>
          About Us
        </h2>

        <p>

          StudyAbroad is a
          complete admission
          management platform
          helping students
          discover universities,
          apply online,
          manage documents,
          and track offers.

        </p>

      </section>

      {/* TESTIMONIALS */}

      <section className="testimonials">

        <h2>
          Success Stories
        </h2>

        <div className="testimonial-grid">

          <div className="testimonial-card">

            <FaUserGraduate />

            <h3>
              Sania Gupta
            </h3>

            <p>

              Accepted into
              University of
              Toronto.

            </p>

          </div>

          <div className="testimonial-card">

            <FaUserGraduate />

            <h3>
              Ram Yadav
            </h3>

            <p>

              Received offer
              from Harvard
              University.

            </p>

          </div>

        </div>

      </section>

      {/* CONTACT */}

      <section
        className="contact"
        id="contact"
      >

        <h2>
          Contact Us
        </h2>

        <div className="contact-box">

          <p>

            <FaEnvelope />

            info@studyabroad.com

          </p>

          <p>

            <FaPhone />

            +91 8888126334

          </p>

        </div>

      </section>

      {/* FOOTER */}

      <footer>

        © 2025 StudyAbroad.
        All Rights Reserved.

      </footer>

    </div>

  );

}

export default Home;