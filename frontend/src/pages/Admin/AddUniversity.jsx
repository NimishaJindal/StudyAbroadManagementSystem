import "./AddUniversity.css";

import { useState } from "react";

import axios from "axios";

import AdminSidebar
from "../../components/AdminSidebar/AdminSidebar";

function AddUniversity() {

  const adminUser = JSON.parse(
    localStorage.getItem("adminUser")
  );
  const getInitials = (name) => {

  if (!name) return "?";

  const words = name.trim().split(" ");

  if (words.length === 1) {

    return words[0][0].toUpperCase();

  }

  return (
    words[0][0] +
    words[words.length - 1][0]
  ).toUpperCase();

};

  const [formData, setFormData] =
    useState({

      country: "",

      universityName: "",

      city: "",

      budget: "",

    });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,

    });

  };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await axios.post(

          "http://localhost:5000/api/universities/add",

          formData

        );

        alert(
          "University Added Successfully"
        );

        setFormData({

          country: "",

          universityName: "",

          city: "",

          budget: "",

        });

      } catch (error) {

        console.log(error);

        alert(
          "Error Adding University"
        );

      }

    };

  return (

    <div className="add-university-page">

      <AdminSidebar />

      <div className="add-university-main">

        <div className="topbar">

          <div>

            <h1>
              Add University
            </h1>

            <p>
              Create and manage
              universities available
              on the platform.
            </p>

          </div>

          <div className="admin-profile">

              <div className="profile-avatar">

                {getInitials(adminUser?.name)}

              </div>

            <div>

              <h4>
                {adminUser?.name}
              </h4>

              <p>
                Administrator
              </p>

            </div>

          </div>

        </div>

        <div className="form-card">

          <form onSubmit={handleSubmit}>

            <div className="form-group">

              <label>
                Select Country
              </label>

              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
              >

                <option value="">
                  Choose Country
                </option>

                <option value="USA">
                  USA
                </option>

                <option value="UK">
                  UK
                </option>

                <option value="Canada">
                  Canada
                </option>

                <option value="Australia">
                  Australia
                </option>

              </select>

            </div>

            <div className="form-group">

              <label>
                University Name
              </label>

              <input
                type="text"
                name="universityName"
                placeholder="Enter University Name"
                value={
                  formData.universityName
                }
                onChange={handleChange}
                required
              />

            </div>

            <div className="form-group">

              <label>
                City
              </label>

              <input
                type="text"
                name="city"
                placeholder="Enter City"
                value={formData.city}
                onChange={handleChange}
                required
              />

            </div>

            <div className="form-group">

              <label>
                Budget (₹)
              </label>

              <input
                type="number"
                name="budget"
                placeholder="Enter Budget"
                value={formData.budget}
                onChange={handleChange}
                required
              />

            </div>

            <button type="submit">

              Add University

            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default AddUniversity;