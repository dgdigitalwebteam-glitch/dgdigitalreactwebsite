import "../style/testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials" data-aos="fade-up">
      <h2>What Our Clients Say</h2>

      <p className="testimonial-subtitle">
        Trusted by businesses for delivering quality digital solutions.
      </p>

      <div className="testimonial-container">

        <div className="testimonial-card">
          <p>
            "Excellent service! Our website looks modern and loads very fast.
            Highly recommended."
          </p>

          <h3>Ali Khan</h3>
          <span>Business Owner</span>
        </div>

        <div className="testimonial-card">
          <p>
            "Professional team with creative ideas. They completed our project
            before the deadline."
          </p>

          <h3>Sarah Ahmed</h3>
          <span>Marketing Manager</span>
        </div>

        <div className="testimonial-card">
          <p>
            "Amazing experience! SEO results improved within a few months and
            our traffic increased."
          </p>

          <h3>Usman Malik</h3>
          <span>CEO</span>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;