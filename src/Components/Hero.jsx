function Hero() {
  return (
    <section className="hero">

      <h1 className="hero-name">
        Manojkumar B
      </h1>

      <h2 className="hero-role">
        Python Developer | Full Stack Developer
      </h2>

      <p className="hero-text">
        Passionate about building scalable web applications,
        backend systems and AI-powered solutions.
       
      </p>

      <div className="hero-buttons">

        <a href="/resume.pdf" download>
          <button className="btn-primary">
            Download Resume
          </button>
        </a>

        <a href="#projects">
          <button className="btn-secondary">
            View Projects
          </button>
        </a>

      </div>

    </section>
  );
}

export default Hero;
