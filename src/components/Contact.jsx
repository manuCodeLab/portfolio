import "../css/Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <div className="contact-info">
        <p>
          <strong>Email:</strong>{' '}
          <a href="mailto:manugowda1290@gmail.com">manugowda1290@gmail.com</a>
        </p>
        <p>
          <strong>College Email:</strong>{' '}
          <a href="mailto:manumn.ai22@bmsce.ac.in">manumn.ai22@bmsce.ac.in</a>
        </p>
        <p>
          <strong>Mobile:</strong>{' '}
          <a href="tel:+919353430332">+91 93534 30332</a>
        </p>
      </div>
      
      <div className="socials contact-socials">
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
      <form>
        <input placeholder="Name" />
        <input placeholder="Email" />
        <textarea placeholder="Message"></textarea>
        <button className="btn btn-info">Send</button>
      </form>
    </section>
  );
}