import "../style/services.css";

import web from "../assets/images/web.jpg";
import seo from "../assets/images/seo.jpg";
import marketing from "../assets/images/marketing.jpg";

function Services() {
  return (
    <section className="services">

      <h2>Our Services</h2>

      <p className="service-subtitle">
        We help businesses grow with modern digital solutions.
      </p>

      <div className="services-container">

        <div className="service-card">
          <img src={web} alt="Web Development" />

          <h3>Web Development</h3>

          <p>
            Responsive and fast websites built with modern technologies.
          </p>

          <button className="service-btn">Learn More</button>
        </div>

        <div className="service-card">
          <img src={seo} alt="SEO Optimization" />

          <h3>SEO Optimization</h3>

          <p>
            Improve your Google rankings and attract more customers.
          </p>

          <button className="service-btn">Learn More</button>
        </div>

        <div className="service-card">
          <img src={marketing} alt="Digital Marketing" />

          <h3>Digital Marketing</h3>

          <p>
            Social media and online marketing strategies that grow your brand.
          </p>

          <button className="service-btn">Learn More</button>
        </div>

      </div>

    </section>
  );
}

export default Services;