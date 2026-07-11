import "../style/hero.css";
import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Grow your business with digital solutions</h1>
        <p>
          We create responsive websites, smart marketing, and SEO strategies that help brands thrive online.
        </p>
        <button>Get Started</button>
      </div>

      <div className="hero-image">
        <img src={heroImage} alt="Digital marketing illustration" />
      </div>
    </section>
  );
}

export default Hero;
