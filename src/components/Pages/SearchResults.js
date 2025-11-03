import React from "react";
import "../Styles/SearchResults.css";

function SearchResults() {
  return (
    <section className="search-results">
      <h2 className="search-title">Because you searched Bangalore</h2>

      <div className="search-top-cards">
        <div className="search-card highlight-card">
          <h3>
            <span className="highlight-number">890+</span> Properties listed for
            you
          </h3>
          <p className="continue-text">Continue last search →</p>
        </div>

        <div className="search-card image-card">
          <img
            src="https://cdn.magicbricks.com/bricks-static/_next/static/images/pataBadlo-banner.jpg"
            alt="Ad Banner"
          />
        </div>

        <div className="search-card">
          <h3>Top Handpicked Projects for you</h3>
          <p className="see-all">See all →</p>
        </div>

        <div className="search-card">
          <h3>Top Exclusive Owner Properties</h3>
          <p className="see-all">See all →</p>
        </div>
      </div>

      <div className="property-list">
        <div className="property-card">
          <div className="property-img">
            <span className="sponsored">SPONSORED</span>
            <img
              src="https://www.tatacarnatica.ind.in/project/employment-hubs-near-devanahalli.webp"
              alt="Assetz Trees and Tandem"
            />
          </div>
          <div className="property-info">
            <h3>Assetz Trees and Tandem</h3>
            <p className="location">Sarjapur Road, Bangalore</p>
            <p className="details">3 BHK Flats</p>
            <p className="price">₹ 2.02 Cr onwards</p>
            <p className="marketed">Marketed by Assetz Property Group</p>
          </div>
        </div>

        <div className="property-card">
          <div className="property-img">
            <span className="sponsored">SPONSORED</span>
            <img
              src="https://www.tatacarnatica.ind.in/project/real-estate-market-in-bangalore-2022.webp"
              alt="Assetz Meru and Meadow"
            />
          </div>
          <div className="property-info">
            <h3>Assetz Meru and Meadow</h3>
            <p className="search-location">Kanakapura Road, Bangalore</p>
            <p className="details">3 BHK Flats</p>
            <p className="price">₹ 2.65 Cr onwards</p>
            <p className="marketed">Marketed by Assetz Property Group</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SearchResults;
