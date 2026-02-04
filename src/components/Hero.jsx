import "../css/Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <h4>Hello, it's Me</h4>
        <h1>Manu M N</h1>
        <h3>And I'm a <span>MERN Stack Developer</span></h3>

        <p>
          crafting modern, scalable, and user-friendly web applications.
I enjoy turning complex problems into clean, elegant solutions using the power of JavaScript and modern frameworks.
        </p>

        <div className="socials">
          <a href="https://www.facebook.com/share/1Av1TFS8Ph/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <i className="fab fa-facebook-f" aria-hidden="true"></i>
          </a>

            <a href="https://www.instagram.com/gowda1_2__1_2?utm_source=qr&igsh=MWY1NGNtbDQ4eW5ocw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram" aria-hidden="true"></i>
            </a>

          <a href="https://github.com/manuMN402" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fab fa-github" aria-hidden="true"></i>
          </a>

          <a href="https://www.linkedin.com/in/manu-m-n-a59a99306?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="fab fa-linkedin-in" aria-hidden="true"></i>
          </a>
        </div>

        <a
          className="btn btn-info"
          href="/Manu%20Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download CV"
        >
          Download CV
        </a>
      </div>

      <div className="hero-right">
        <div className="hero-photo-wrap">
          <img src="/images/image.png" alt="profile" className="hero-photo" />
        </div>
      </div>
    </section>
  );
}
