import { useEffect, useRef } from "react";
import "../css/About.css";

export default function About() {
  const sectionRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    const inner = innerRef.current;
    if (!el || !inner) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) inner.classList.add("in-view");
          else inner.classList.remove("in-view");
        });
      },
      { threshold: 0.5 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="about">
      <div ref={innerRef} className="about-inner">
        <div className="about-photo-wrap">
          <img src="/images/image-2.png" alt="profile" className="about-photo" />
        </div>

        <div className="about-text">
          <h2>About Me</h2>
          <p>
            I am an <strong>Artificial Intelligence and Machine Learning Engineer</strong> and a recent graduate from
            <strong> BMS College of Engineering</strong>. I possess a strong foundation in machine learning, deep learning, and
            computer vision, along with hands-on experience in building and evaluating real-world AI solutions.

          </p>

          <p>
            I have worked on impactful projects such as <strong>Real-Time Age and Gender Detection</strong> and
            <strong> Heart Attack Risk Prediction Using Retinal Images</strong>, which strengthened my skills in data preprocessing,
            model development, and performance evaluation. I also have practical experience in image classification,
            semantic segmentation, and CNN-based architectures.
          </p>

          <p>
            I am highly motivated to learn emerging technologies, solve real-world problems, and continuously enhance my
            technical and analytical abilities. I am eager to contribute to innovative, AI-driven projects and grow as a
            professional in the field of Artificial Intelligence and Machine Learning.
          </p>
        </div>

      </div>
    </section>
  );
}
