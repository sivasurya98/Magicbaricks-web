// File: src/components/Login.jsx
import React, { useEffect, useRef, useState } from "react";
import "../Styles/Login.css";
import bgIcons from "../../assets/bg-icon-1.png";
import leftBg from "../../assets/leftPanel-Bg.jpg";

function Login() {
  const [role, setRole] = useState("buyer");
  const [inputValue, setInputValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const [step, setStep] = useState("login"); // "login" | "verify" | "agentLogin"
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [sending, setSending] = useState(false);

  // Agent login specific
  const [agentPassword, setAgentPassword] = useState("");
  const [agentShowPassword, setAgentShowPassword] = useState(false);

  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => {
    if (inputValue === "") setIsFocused(false);
  };

  const isValidMobile = (val) => {
    const digits = val.replace(/\D/g, "");
    return digits.length === 10;
  };

  const maskedMobile = (m) => {
    const d = m.replace(/\D/g, "");
    if (!d) return "";
    if (d.length <= 3) return d;
    const last = d.slice(-3);
    return `${d.slice(0, d.length - 3).replace(/\d/g, "*")}${last}`;
  };

  const startTimer = (secs = 300) => {
    setSecondsLeft(secs);
  };

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [secondsLeft]);

  useEffect(() => {
    if (step === "verify") {
      setOtp(["", "", "", ""]);
      setTimeout(() => otpRefs[0].current && otpRefs[0].current.focus(), 50);
      startTimer(300);
    }
  }, [step]);

  const sendOtp = (mobileNumber) => {
    console.log("sendOtp to", mobileNumber);
    // call your API here
  };

  const resendOtp = () => {
    if (secondsLeft > 0) return;
    setSending(true);
    console.log("resendOtp to", mobile);
    // call your resend API here
    setTimeout(() => {
      setSending(false);
      startTimer(300);
    }, 800);
  };

  const verifyOtp = () => {
    const code = otp.join("");
    console.log("verifyOtp", mobile, code);
    alert("OTP verify called (demo). Code: " + code);
    // call your verify API here
  };

  // NOTE: Modified to handle agent flow: if role === buyer => OTP flow (unchanged).
  // If role !== buyer => open agentLogin UI (email/mobile + password).
  const handleNext = () => {
    if (role === "buyer") {
      if (!isValidMobile(inputValue)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
      }
      setMobile(inputValue.replace(/\D/g, ""));
      sendOtp(inputValue.replace(/\D/g, ""));
      setStep("verify");
      return;
    }
    setStep("agentLogin");
  };

  const handleOtpChange = (index, e) => {
    const v = e.target.value.replace(/\D/g, "").slice(0, 1);
    const newOtp = [...otp];
    newOtp[index] = v;
    setOtp(newOtp);
    if (v && index < 3) {
      otpRefs[index + 1].current.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (otp[index] === "" && index > 0) {
        otpRefs[index - 1].current.focus();
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
      }
    }
    if (e.key === "ArrowLeft" && index > 0) {
      otpRefs[index - 1].current.focus();
    }
    if (e.key === "ArrowRight" && index < 3) {
      otpRefs[index + 1].current.focus();
    }
  };

  const formatTimer = (s) => {
    const m = Math.floor(s / 60)
      .toString()
      .padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  // Agent login submit (UI-only). Replace with real login API call.
  const handleAgentLogin = () => {
    const identifier = inputValue.trim();
    const password = agentPassword;
    if (!identifier) {
      alert("Please enter Email ID or Mobile No.");
      return;
    }
    if (!password) {
      alert("Please enter password.");
      return;
    }
    console.log("AgentLogin:", { role, identifier, password });
    alert("Agent login called (demo). Check console.");
    // call your agent login API here
  };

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

      <div className="login-container">
        {/* LEFT PANEL */}
        <div
          className="login-left"
          style={{ backgroundImage: `url(${leftBg})` }}
        >
          <div className="login-left-content">
            <h1>Things you Can Do with Magicbricks Account</h1>
            <ul>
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

        {/* RIGHT PANEL */}
        <div
          className="login-right"
          style={{ backgroundImage: `url(${bgIcons})` }}
        >
          <div className="login-card">
            {/* LOGIN STEP */}
            {step === "login" && (
              <>
                <h2>Login</h2>

                <div className="role-buttons">
                  <button
                    className={`role-btn ${role === "buyer" ? "active" : ""}`}
                    onClick={() => setRole("buyer")}
                    type="button"
                  >
                    Buyer/Owner
                  </button>
                  <button
                    className={`role-btn ${role === "agent" ? "active" : ""}`}
                    onClick={() => setRole("agent")}
                    type="button"
                  >
                    Agent/Builder
                  </button>
                </div>

                <div
                  className={`input-group ${
                    isFocused || inputValue ? "focused" : ""
                  }`}
                >
                  <label>
                    {role === "buyer"
                      ? "Enter Mobile No."
                      : "Enter Email ID or Mobile No."}
                  </label>
                  <input
                    type="text"
                    value={inputValue}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={role === "buyer" ? "e.g. 9876543210" : ""}
                  />
                </div>

                <div className="captcha-section">
                  <div className="captcha-row">
                    <div className="captcha-image">PXast</div>
                    <input
                      className="captcha-input"
                      placeholder="Enter captcha"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter Captcha"
                    className="captcha-input"
                  />
                </div>

                <button className="next-btn" onClick={handleNext} type="button">
                  Next
                </button>

                <div className="help-section">Need help?</div>
                <div className="divider">
                  <span>Or login using</span>
                </div>

                <button className="google-btn" type="button">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
                    alt="Google"
                    className="google-icon"
                  />
                  Google
                </button>

                <p className="signup-text">
                  New to Magicbricks? <a href="#">Sign Up</a>
                </p>
              </>
            )}

            {/* VERIFY STEP */}
            {step === "verify" && (
              <>
                <h2 style={{ marginBottom: 10 }}>Verify</h2>
                <p style={{ color: "#666666", lineHeight: 1.4, fontSize: 14 }}>
                  You’ll receive a 4-digit verification code on{" "}
                  <strong style={{ color: "#222222" }}>
                    {maskedMobile(mobile)}
                  </strong>
                  , if you are registered with us
                </p>

                <div className="otp-inputs" style={{ marginTop: 20 }}>
                  {otp.map((val, idx) => (
                    <input
                      key={idx}
                      ref={otpRefs[idx]}
                      className="otp-box"
                      value={val}
                      onChange={(e) => handleOtpChange(idx, e)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                    />
                  ))}
                </div>

                <button
                  className="continue-btn"
                  onClick={verifyOtp}
                  type="button"
                >
                  Continue
                </button>

                <p style={{ color: "#888888", fontSize: 13, marginTop: 10 }}>
                  You will receive OTP within{" "}
                  <span style={{ color: "#d71f26", fontWeight: 700 }}>
                    {formatTimer(secondsLeft)}
                  </span>{" "}
                  min
                </p>

                <div className="verify-actions">
                  <button
                    className="link-btn"
                    onClick={resendOtp}
                    disabled={secondsLeft > 0 || sending}
                  >
                    ⟳ Resend Code
                  </button>

                  <span className="separator" />

                  <button
                    className="link-btn"
                    onClick={() => alert("Verify on Call (demo)")}
                    type="button"
                  >
                    ☎ Verify on Call
                  </button>
                </div>

                <div style={{ marginTop: 12 }}>
                  <button
                    className="link-plain"
                    onClick={() => {
                      setStep("login");
                      setInputValue(mobile);
                    }}
                    type="button"
                  >
                    Edit mobile number
                  </button>
                </div>
              </>
            )}

            {/* AGENT / BUILDER LOGIN STEP */}
            {step === "agentLogin" && (
              <>
                <button
                  className="back-arrow"
                  onClick={() => {
                    setStep("login");
                    // keep inputValue as-is so user can edit
                  }}
                  type="button"
                  aria-label="back"
                  style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    color: "#666666",
                    fontSize: 18,
                    marginBottom: 8,
                  }}
                >
                  ←
                </button>

                <h2 style={{ marginTop: 4, marginBottom: 12 }}>Login</h2>

                <div
                  className={`input-group ${
                    isFocused || inputValue ? "focused" : ""
                  }`}
                >
                  <label>Email ID or Mobile No.</label>
                  <input
                    type="text"
                    value={inputValue}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onChange={(e) => setInputValue(e.target.value)}
                    disabled
                  />
                </div>

                <div className="field password-field" style={{ marginTop: 18 }}>
                  <span className="label-text">Password</span>
                  <div className="pw-row" style={{ position: "relative" }}>
                    <input
                      type={agentShowPassword ? "text" : "password"}
                      value={agentPassword}
                      onChange={(e) => setAgentPassword(e.target.value)}
                      placeholder="Enter your password"
                      style={{
                        width: "100%",
                        padding: "12px 12px",
                        borderRadius: "2px",
                        border: "1px solid #e6e6e6",
                        outline: "none",
                        fontSize: "14px",
                      }}
                    />
                    <button
                      type="button"
                      className="show-btn"
                      onClick={() => setAgentShowPassword((s) => !s)}
                      style={{
                        position: "absolute",
                        right: 10,
                        top: 10,
                        border: "none",
                        background: "transparent",
                        color: "#d71f26",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      {agentShowPassword ? "HIDE" : "SHOW"}
                    </button>
                  </div>
                </div>

                <button
                  className="continue-btn"
                  onClick={handleAgentLogin}
                  type="button"
                  style={{ marginTop: 18 }}
                >
                  Login
                </button>

                <div
                  style={{ marginTop: 12, textAlign: "right", color: "#888" }}
                >
                  Need help?
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
