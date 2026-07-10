import "../style/faq.css";

function FAQ() {
  return (
    <section className="faq" data-aos="fade-up">

      <h2>Frequently Asked Questions</h2>

      <div className="faq-container">

        <div className="faq-item">
          <h3>How long does it take to build a website?</h3>
          <p>
            Most business websites are completed within 1–2 weeks depending on the project requirements.
          </p>
        </div>

        <div className="faq-item">
          <h3>Do you provide SEO services?</h3>
          <p>
            Yes. We provide on-page SEO, technical SEO, and optimization to help improve your Google rankings.
          </p>
        </div>

        <div className="faq-item">
          <h3>Will my website work on mobile devices?</h3>
          <p>
            Absolutely! Every website we build is fully responsive and works on mobile, tablet, and desktop.
          </p>
        </div>

      </div>

    </section>
  );
}

export default FAQ;