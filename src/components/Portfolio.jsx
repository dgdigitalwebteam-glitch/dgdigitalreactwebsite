import "../style/portfolio.css";

import project1 from "../assets/images/web.jpg";
import project2 from "../assets/images/seo.jpg";
import project3 from "../assets/images/marketing.jpg";

function Portfolio() {
  return (
    <section className="portfolio" data-aos="fade-up">

      <h2>Our Portfolio</h2>

      <p className="portfolio-subtitle">
        Explore some of our recent projects and success stories.
      </p>

      <div className="portfolio-container">

        <div className="portfolio-card">
          <img src={project1} alt="Business Website" />

          <div className="portfolio-content">
            <h3>Business Website</h3>

            <p>
              Responsive website built with React for a growing business.
            </p>

            <button className="portfolio-btn">
              View Project
            </button>
          </div>
        </div>

        <div className="portfolio-card">
          <img src={project2} alt="SEO Campaign" />

          <div className="portfolio-content">
            <h3>SEO Campaign</h3>

            <p>
              Increased organic traffic and improved Google rankings.
            </p>

            <button className="portfolio-btn">
              View Project
            </button>
          </div>
        </div>

        <div className="portfolio-card">
          <img src={project3} alt="Marketing Project" />

          <div className="portfolio-content">
            <h3>Digital Marketing</h3>

            <p>
              Social media strategy that boosted brand awareness.
            </p>

            <button className="portfolio-btn">
              View Project
            </button>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Portfolio;