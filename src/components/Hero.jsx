
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">THE NEW ERA OF BEAUTY</p>

        <h1>
          Beauty,
          <br />
          <span>redefined.</span>
        </h1>

        <p className="hero-description">
          Discover your signature look with beauty that
          understands your individuality.
        </p>

        <div className="hero-buttons">
          <a href="#shop" className="hero-primary">
            EXPLORE COLLECTION
          </a>

          <a href="#shade-finder" className="hero-secondary">
            FIND YOUR SHADE
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <img
          src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797782224/9016.png"
          alt="OVX beauty campaign"
        />
      </div>

      <div className="hero-index">01 / 04</div>
    </section>
  );
}

export default Hero;
