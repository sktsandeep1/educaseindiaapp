import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("SUBMIT WORKING");
    console.log(formData);

    localStorage.setItem("user", JSON.stringify(formData));

    alert("Signup success");
    navigate("/login");
  };
  return (
    <section className="signup">
      <div className="signup-row">
        <div className="signup-col card">
          <h2>Create your PopX account</h2>

          <form onSubmit={handleSubmit}>
            <div className="fullname-box">
              <label>
                Full Name<span>*</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter Full Name"
                onChange={handleChange}
                required
              />
            </div>

            <div className="phone-number-box">
              <label>
                Phone number<span>*</span>
              </label>
              <input
                type="text"
                name="phone"
                placeholder="Enter Phone Number"
                onChange={handleChange}
                required
              />
            </div>

            <div className="email-box">
              <label>
                Email address<span>*</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                onChange={handleChange}
                required
              />
            </div>

            <div className="pswd-box">
              <label>
                Password<span>*</span>
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                onChange={handleChange}
                required
              />
            </div>

            <div className="company-box">
              <label>Company name</label>
              <input
                type="text"
                name="company"
                placeholder="Enter Company Name"
                onChange={handleChange}
              />
            </div>

            <div className="agency">
              <p>
                Are you an Agency?<span>*</span>
              </p>

              <div className="radio-row">
                <label>
                  <input
                    type="radio"
                    name="agency"
                    value="Yes"
                    onChange={handleChange}
                  />
                  Yes
                </label>

                <label>
                  <input
                    type="radio"
                    name="agency"
                    value="No"
                    onChange={handleChange}
                  />
                  No
                </label>
              </div>
            </div>

            <button className="signup-page-btn">Create Account</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Signup;
