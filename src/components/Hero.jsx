import "../style/hero.css";
import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section className="hero" data-aos="fade-up">

      <div className="hero-content">
        <h1>Grow Your Business Digitally</h1>

        <p>
          We build modern websites, SEO strategies and digital marketing.
        </p>

        <button>Get Free Quote</button>
      </div>

      <div className="hero-image">
        <img src={heroImage} alt="Digital Agency" />
      </div>

    </section>
  );
}

export default Hero;