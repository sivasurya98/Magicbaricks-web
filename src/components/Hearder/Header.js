import React from "react";
import "../Styles/Header.css";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const onclicklogin = () => {
    navigate("/login");
  };
  return (
    <header>
      {/* Top Red Header */}
      <div className="top-header">
        <div className="top-header">
          <div className="left-section">
            <div className="logo-text">
              <h1 className="logo-title">PLACEOWNER</h1>
              <p className="logo-sub">by SWADAR</p>
            </div>
            <div className="location">
            <span>Bangalore</span>
            <span className="down-arrow">▼</span>
          </div>
          </div>
        </div>

        <div className="right-section">
          {/* Login Dropdown */}
          <div className="nav-item login-dropdown">
            <span>Login ▾</span>
            <div className="login-menu">
              <div className="login-section">
                <h4>My Activity</h4>
                <a href="#">
                  Requested Properties <span className="badge yellow">NEW</span>
                </a>
                <a href="#">
                  MagicDiary <span className="badge yellow">NEW</span>
                </a>
                <a href="#">Contacted Properties</a>
                <a href="#">Viewed Properties</a>
                <a href="#">Shortlisted Properties</a>
                <a href="#">Searches</a>
              </div>

              <div className="login-section">
                <h4>Recommendations</h4>
                <a href="#">My Profile</a>
              </div>

              <div className="login-actions">
                <button onClick={onclicklogin} className="login-btn-full">
                  Login
                </button>
                <p>
                  New to PLACEOWNER BY SWADAR?{" "}
                  <a href="#" className="signup-link">
                    Sign Up
                  </a>
                </p>
              </div>
            </div>
          </div>

          <button className="post-btn">Post Property FREE</button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        {/* BUY */}
        <div className="nav-item">
          <span>Buy ▾</span>
          <div className="dropdown">
            <div className="dropdown-column">
              <h4>Popular Choices</h4>
              <a href="#">Ready to Move</a>
              <a href="#">Owner Properties</a>
              <a href="#">Budget Homes</a>
              <a href="#">Premium Homes</a>
              <a href="#">
                New Projects <span className="badge">magicHomes</span>
              </a>
            </div>
            <div className="dropdown-column">
              <h4>Property Types</h4>
              <a href="#">Flats in Bangalore</a>
              <a href="#">House for Sale</a>
              <a href="#">Villa in Bangalore</a>
              <a href="#">Plots in Bangalore</a>
              <a href="#">Commercial Space</a>
            </div>
            <div className="dropdown-column">
              <h4>Budget</h4>
              <a href="#">Under ₹50 Lac</a>
              <a href="#">₹50 Lac - ₹1 Cr</a>
              <a href="#">₹1 Cr - ₹1.5 Cr</a>
              <a href="#">Above ₹1.5 Cr</a>
            </div>
            <div className="dropdown-column">
              <h4>Explore</h4>
              <a href="#">Localities in Bangalore</a>
              <a href="#">Projects in Bangalore</a>
              <a href="#">Investment Hotspot</a>
              <a href="#">Find an Agent</a>
            </div>
            <div className="dropdown-column">
              <h4>Buying Tools</h4>
              <a href="#">PropWorth</a>
              <a href="#">Rates & Trends</a>
              <a href="#">Buy vs Rent</a>
              <a href="#">Tips and Guides</a>
            </div>
          </div>
        </div>

        {/* RENT */}
        <div className="nav-item">
          <span>Rent ▾</span>
          <div className="dropdown">
            <div className="dropdown-column">
              <h4>Popular Choices</h4>
              <a href="#">Owner Properties</a>
              <a href="#">Verified Properties</a>
              <a href="#">Furnished Homes</a>
              <a href="#">Bachelor Friendly Homes</a>
              <a href="#">Immediately Available</a>
            </div>

            <div className="dropdown-column">
              <h4>Property Types</h4>
              <a href="#">Flat for rent in Bangalore</a>
              <a href="#">House for rent in Bangalore</a>
              <a href="#">Villa for rent in Bangalore</a>
              <a href="#">PG in Bangalore</a>
              <a href="#">Office Space in Bangalore</a>
              <a href="#">Commercial Space in Bangalore</a>
              <a href="#">Coworking Space in Bangalore</a>
              <a href="#">Coliving Space in Bangalore</a>
              <a href="#">Student Hostels in Bangalore</a>
              <a href="#">Luxury PG in Bangalore</a>
            </div>

            <div className="dropdown-column">
              <h4>Budget</h4>
              <a href="#">Under ₹10,000</a>
              <a href="#">₹10,000 - ₹15,000</a>
              <a href="#">₹15,000 - ₹25,000</a>
              <a href="#">Above ₹25,000</a>
            </div>

            <div className="dropdown-column">
              <h4>Explore</h4>
              <a href="#">Localities</a>
              <a href="#">Buy Vs Rent</a>
              <a href="#">Find an Agent</a>
              <a href="#">Share Requirement</a>
              <a href="#">Property Services</a>
              <a href="#">Rent Agreement</a>
            </div>
          </div>
        </div>

        {/* SELL */}
        <div className="nav-item">
          <span>Sell ▾</span>
          <div className="dropdown">
            <div className="dropdown-column">
              <h4>For Owner</h4>
              <a href="#">
                Post Property <span className="badge yellow">FREE</span>
              </a>
              <a href="#">My Dashboard</a>
              <a href="#">Sell / Rent Ad Packages</a>
              <a href="#">+91 9870 260 930 / Email Us</a>
            </div>
            <div className="dropdown-column">
              <h4>For Agent & Builder</h4>
              <a href="#">My Dashboard</a>
              <a href="#">Developer Lounge</a>
              <a href="#">Sales Enquiry</a>
              <a href="#">Ad Packages</a>
              <a href="#">0120-5135525</a>
            </div>
            <div className="dropdown-column">
              <h4>Selling Tools</h4>
              <a href="#">Property Valuation</a>
              <a href="#">Find an Agent</a>
              <a href="#">Rates & Trends</a>
              <a href="#">PropWorth</a>
              <a href="#">Digipin</a>
            </div>
          </div>
        </div>

        {/* HOME LOANS */}
        <div className="nav-item">
          <span>Home Loans ▾</span>
          <div className="dropdown large-dropdown">
            <div className="dropdown-column">
              <h4>Apply Now</h4>
              <a href="#">Home Loans</a>
              <a href="#">Balance Transfer</a>
              <a href="#">Loan Against Property</a>
            </div>

            <div className="dropdown-column">
              <h4>Partners</h4>
              <a href="#">SBI Home Loan</a>
              <a href="#">HDFC Home Loan</a>
              <a href="#">Axis Home Loan</a>
              <a href="#">Kotak Home Loan</a>
              <a href="#">LIC HF Home Loan</a>
              <a href="#">ICICI Home Loan</a>
              <a href="#">Canara Bank Home Loan</a>
              <a href="#">Bank of Baroda Home Loan</a>
              <a href="#">Punjab National Bank Home Loan</a>
            </div>

            <div className="dropdown-column">
              <h4>Explore</h4>
              <a href="#">Home Loan EMI Calculator</a>
              <a href="#">Home Loan Eligibility</a>
              <a href="#">
                Get Home Loan Offers <span className="badge yellow">NEW</span>
              </a>
              <a href="#">Check Credit Score</a>
              <a href="#">Home Loan Prepayment</a>
              <a href="#">Home Loan Interest Rate</a>
              <a href="#">Home Loan Balance Transfer</a>
              <a href="#">Home Loan Documentation</a>
            </div>

            <div className="dropdown-column">
              <h4>EMI Calculators</h4>
              <a href="#">SBI Home Loan EMI Calculator</a>
              <a href="#">HDFC Home Loan EMI Calculator</a>
              <a href="#">Axis Bank Home Loan EMI Calculator</a>
              <a href="#">Bajaj Home Loan EMI Calculator</a>
              <a href="#">Kotak Home Loan EMI Calculator</a>
              <a href="#">L&T Home Loan EMI Calculator</a>
            </div>

            <div className="dropdown-column">
              <h4>Interest Rates</h4>
              <a href="#">SBI Home Loan Interest Rate</a>
              <a href="#">HDFC Home Loan Interest Rate</a>
              <a href="#">Axis Bank Home Loan Interest Rate</a>
              <a href="#">Bajaj Home Loan Interest Rate</a>
              <a href="#">Kotak Bank Interest Rate</a>
              <a href="#">L&T Home Loan Interest Rate</a>
            </div>
          </div>
        </div>

        {/* MB ADVICE */}
        <div className="nav-item">
          <span>MB Advice ▾</span>
          <div className="dropdown">
            <div className="dropdown-column">
              <h4>MB Research</h4>
              <a href="#">Research & Insights</a>
              <a href="#">Prop Index</a>
              <a href="#">Find Pincode</a>
            </div>
            <div className="dropdown-column">
              <h4>Services & Tools</h4>
              <a href="#">Property Valuation</a>
              <a href="#">Rates & Trends</a>
              <a href="#">Area Converter</a>
              <a href="#">PropWorth</a>
              <a href="#">Buy v/s Rent</a>
            </div>
            <div className="dropdown-column">
              <h4>Localities & Projects</h4>
              <a href="#">Localities in Bangalore</a>
              <a href="#">Locality Review Videos</a>
              <a href="#">Compare Localities</a>
              <a href="#">New Projects in Bangalore</a>
              <a href="#">Project Review Videos</a>
              <a href="#">MBTV Videos</a>
            </div>
            <div className="dropdown-column">
              <h4>News & Blogs</h4>
              <a href="#">Latest Blogs</a>
              <a href="#">Lifestyle</a>
              <a href="#">Policies</a>
              <a href="#">Finance & Legal</a>
              <a href="#">City Blogs</a>
              <a href="#">Property News</a>
              <a href="#">Trending Web Stories</a>
            </div>
          </div>
        </div>

        {/* HELP */}
        <div className="nav-item">
          <span>Help ▾</span>
          <div className="dropdown">
            <div className="dropdown-column">
              <a href="#">Help Center</a>
              <a href="#">Sales Enquiry</a>
              <a href="#">Chat with Us</a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
