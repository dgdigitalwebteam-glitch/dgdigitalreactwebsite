import "../style/whychoose.css";

function WhyChoose() {
  return (
    <section className="why" data-aos="fade-up">

      <h2>Why Choose DG Digital WebTeam?</h2>

      <p className="why-subtitle">
        We create modern, responsive and high-performance websites that help your business grow.
      </p>

      <div className="why-container">

        <div className="why-card">
          <div className="icon">🚀</div>
          <h3>Fast Delivery</h3>
          <p>
            We deliver quality websites on time without compromising performance.
          </p>
        </div>

        <div className="why-card">
          <div className="icon">💡</div>
          <h3>Creative Design</h3>
          <p>
            Modern UI/UX designs that build trust and increase conversions.
          </p>
        </div>

        <div className="why-card">
          <div className="icon">📈</div>
          <h3>SEO Friendly</h3>
          <p>
            Websites optimized for Google search and better online visibility.
          </p>
        </div>

        <div className="why-card">
          <div className="icon">📱</div>
          <h3>Responsive</h3>
          <p>
            Perfect experience on desktop, tablet and mobile devices.
          </p>
        </div>

      </div>

    </section>
  );
}

export default WhyChoose;