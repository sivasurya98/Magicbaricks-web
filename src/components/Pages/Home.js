import React, { useRef } from "react";
import "../Styles/Home.css";
import SearchResults from "./SearchResults";

function Home() {
  const containerRef = useRef(null);
  const sampleProjects = [
    {
      id: 1,
      title: "Mathapathi Grand Field",
      builder: "Mathapathi Construction Pvt Ltd",
      location: "Gunjur, Bangalore",
      types: "2, 3 BHK Flats",
      price: "₹ 1.07 Cr onwards",
      offerText: "You own the home. We'll pay your EMIs.",
      img: "https://picsum.photos/id/1018/1200/500",
      logo: "https://picsum.photos/id/1005/80/80",
    },
    {
      id: 2,
      title: "Amrutha Platinum Towers",
      builder: "Amrutha Rama Constructions Pvt Ltd",
      location: "Whitefield, Bangalore",
      types: "2, 3 BHK Flats",
      price: "₹ 1.15 Cr onwards",
      offerText: null,
      img: "https://picsum.photos/id/1015/1200/500",
      logo: "https://picsum.photos/id/1011/80/80",
    },
    {
      id: 3,
      title: "Ramky Lumina",
      builder: "Ramky Estates",
      location: "Hosa Road, Bangalore",
      types: "1, 2, 3 BHK Flats",
      price: "₹ 79 Lac onwards",
      offerText: "Limited time cashback on booking.",
      img: "https://picsum.photos/id/1003/1200/500",
      logo: "https://picsum.photos/id/1006/80/80",
    },
    {
      id: 4,
      title: "Sunrise Residency",
      builder: "Sunrise Builders",
      location: "Electronic City, Bangalore",
      types: "2, 3 BHK Flats",
      price: "₹ 95 Lac onwards",
      offerText: null,
      img: "https://picsum.photos/id/1020/1200/500",
      logo: "https://picsum.photos/id/1025/80/80",
    },
    {
      id: 5,
      title: "Green Meadows",
      builder: "Green Homes Pvt Ltd",
      location: "Yelahanka, Bangalore",
      types: "3 BHK Flats",
      price: "₹ 1.30 Cr onwards",
      offerText: "Zero stamp duty for first 50 buyers.",
      img: "https://picsum.photos/id/1027/1200/500",
      logo: "https://picsum.photos/id/1031/80/80",
    },
  ];
  const scrollBy = (dir = "right") => {
    const el = containerRef.current;
    if (!el) return;
    const card = el.querySelector(".fp-card");
    const amount = (card ? card.clientWidth : el.clientWidth) + 24;
    el.scrollBy({
      left: dir === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };
  return (
    <>
      <main className="home-layout">
        {/* Left Side: Search Section */}
        <section className="left-side">
          <h2 className="home-title">
            Start your <span className="highlight">#PataBadloLifeBadlo</span>{" "}
            Journey
          </h2>

          <div className="tabs">
            <span className="active-tab">Buy</span>
            <span>Rent</span>
            <span>PG</span>
            <span>Plot</span>
            <span>Commercial</span>
            <span>Post Free Property Ad</span>
          </div>

          <div className="search-bar">
            <div className="search-item">
              <span role="img" aria-label="location">
                📍
              </span>
              <input type="text" placeholder="Bangalore" />
            </div>
            <div className="search-item">Flat +1</div>
            <div className="search-item">Budget</div>
            <button className="search-btn">🔍 Search</button>
          </div>
        </section>

        {/* Right Side: Advertisement */}
        <aside className="right-ad">
          <div className="ad-card">
            <h3>
              Share your story and <b>WIN</b> vouchers worth ₹5000
            </h3>
            <p className="ad-tag">#PataBadloLifeBadlo</p>
            <button className="ad-btn">Click Here</button>
          </div>
        </aside>
      </main>
      <SearchResults />
      <div className="fp-section">
        <div className="fp-header">
          <h2>Featured Projects</h2>
          <a className="fp-seeall" href="#all">
            See all Projects →
          </a>
        </div>

        <div className="fp-carousel">
          <button
            className="fp-arrow left"
            onClick={() => scrollBy("left")}
            aria-label="scroll left"
          >
            ‹
          </button>

          <div className="fp-container" ref={containerRef}>
            {sampleProjects.map((p) => (
              <article key={p.id} className="fp-card">
                <div className="fp-image-wrap">
                  <img src={p.img} alt={p.title} className="fp-image" />
                  {p.offerText && <div className="fp-pill">OFFER</div>}
                  <div className="fp-hover">
                    {p.offerText && (
                      <div className="fp-hover-content">
                        <div className="fp-hover-text">
                          <strong>OFFER</strong> {p.offerText}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="fp-body">
                  <div className="fp-left">
                    <div className="fp-logo-inline">
                      <img src={p.logo} alt={`${p.title} logo`} />
                    </div>
                    <div className="fp-meta">
                      <h3 className="fp-title">{p.title}</h3>
                      <p className="fp-by">by {p.builder}</p>
                      <p className="fp-loc">{p.location}</p>
                      <p className="fp-marketed">Marketed by {p.builder}</p>
                    </div>
                  </div>
                  <div className="fp-right">
                    <div className="fp-types">{p.types}</div>
                    <div className="fp-price">{p.price}</div>
                  </div>
                </div>
                <div className="fp-button-wrap">
                  <button className="fp-view hover-btn">View Details</button>
                </div>
              </article>
            ))}
          </div>

          <button
            className="fp-arrow right"
            onClick={() => scrollBy("right")}
            aria-label="scroll right"
          >
            ›
          </button>
        </div>
      </div>
    </>
  );
}

export default Home;
