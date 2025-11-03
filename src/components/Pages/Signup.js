import React, { useState } from "react";
import "../Styles/Signup.css";
import leftBg from "../../assets/leftPanel-Bg.jpg";
import pattern from "../../assets/bg-icon-1.png";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("buyer");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    countryCode: "IND +91",
    mobile: "",
    agreed: false,
  });

  function onChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form submitted:", { role, ...form });
    alert("Form submitted successfully (demo).");
  }

  return (
    <>
      <div className="top-header">
        <div className="left-section">
          <div className="logo-text">
            <h1 className="logo-title">PLACEOWNER</h1>
            <p className="logo-sub">by SWADAR</p>
          </div>
        </div>
      </div>
      <div className="mb-wrapper">
        <div
          className="mb-left"
          style={{
            backgroundImage: `linear-gradient(rgba(10,10,10,0.55), rgba(10,10,10,0.55)), url(${leftBg})`,
          }}
        >
          <div className="mb-left-inner">
            <h1>
              Things you Can Do with
              <br />
              Magicbricks Account
            </h1>
            <ul className="mb-features">
              <li>Post one Single Property for FREE</li>
              <li>Set property alerts for your requirement</li>
              <li>Get accessed by over 1 Lakh buyers</li>
              <li>Showcase your property as Rental, PG or for Sale</li>
              <li>Get instant queries over Phone, Email and SMS</li>
              <li>Performance in search & Track responses & views online</li>
              <li>
                Add detailed property information & multiple photos per listing
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mb-right"
          style={{ backgroundImage: `url(${pattern})` }}
        >
          <div className="signup-card" role="region" aria-label="Sign Up Form">
            {/* <button className="back-arrow" aria-label="back">
            ←
          </button> */}
            <h2 className="card-title">Sign Up</h2>

            <form className="signup-form" onSubmit={handleSubmit}>
              <div className="role-row" role="radiogroup" aria-label="I am">
                <label className="role">
                  <input
                    type="radio"
                    name="role"
                    value="buyer"
                    checked={role === "buyer"}
                    onChange={() => setRole("buyer")}
                  />
                  Buyer/Owner/Tenant
                </label>
                <label className="role">
                  <input
                    type="radio"
                    name="role"
                    value="agent"
                    checked={role === "agent"}
                    onChange={() => setRole("agent")}
                  />
                  Agent
                </label>
                <label className="role">
                  <input
                    type="radio"
                    name="role"
                    value="builder"
                    checked={role === "builder"}
                    onChange={() => setRole("builder")}
                  />
                  Builder
                </label>
              </div>

              <label className="field">
                <span className="label-text">Name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Enter your name"
                  required
                />
              </label>

              <label className="field">
                <span className="label-text">Email</span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="Enter your email"
                  required
                />
              </label>

              <label className="field password-field">
                <span className="label-text">Password</span>
                <div className="pw-row">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={onChange}
                    placeholder="Choose a password"
                    required
                  />
                  <button
                    type="button"
                    className="show-btn"
                    onClick={() => setShowPassword((s) => !s)}
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </label>

              <div className="mobile-row">
                <div className="country-code">{form.countryCode}</div>
                <label className="mobile field">
                  <input
                    name="mobile"
                    value={form.mobile}
                    onChange={onChange}
                    placeholder="Mobile Number"
                    required
                  />
                </label>
              </div>

              <label className="agree">
                <input
                  type="checkbox"
                  name="agreed"
                  checked={form.agreed}
                  onChange={onChange}
                  required
                />
                <span>
                  I agree to Magicbricks <a href="#">T&C</a>,{" "}
                  <a href="#">Privacy Policy</a>, &amp;{" "}
                  <a href="#">Cookie Policy</a>
                </span>
              </label>

              <div className="captcha-row">
                <div className="captcha-image">PXast</div>
                <input className="captcha-input" placeholder="Enter captcha" />
              </div>

              <button className="btn-primary" type="submit">
                Sign Up
              </button>

              <div className="login-line">
                Already registered? <a href="#">Login Now</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
