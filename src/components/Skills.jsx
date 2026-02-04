import React, { useRef, useState, useEffect } from "react";
import "../css/Skills.css";

export default function Skills() {
  const rowRef = useRef(null);

  const categories = [
    { title: "Programming Languages", items: ["Python",  "JavaScript", "SQL"] },
    { title: "AI & Machine Learning", items: ["Machine Learning Algorithms", "Deep Learning", "Computer Vision", "CNNs (Image Classification, Age & Gender Detection)", "Semantic Segmentation", "Model Explainability (Basic understanding)"] },
    { title: "AI & Data Tools", items: ["NumPy", "Pandas", "Matplotlib", "OpenCV", "Scikit-learn", "TensorFlow", "Keras"] },
    { title: "Web Development", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Components & Props", "Hooks", "Conditional Rendering", "Lists & Keys", "Event Handling", "REST APIs"] },
    { title: "Backend & Databases", items: ["Spring Boot (Basics)", "FastAPI (Basics)", "PostgreSQL", "MySQL"] },
    { title: "Software & Tools", items: ["Object-Oriented Programming (OOP)", "MVC Architecture", "Git & GitHub", "API Integration", "Debugging & Testing (Basics)", "VS Code", "Jupyter Notebook", "Postman", "Docker (Basic understanding)", "Presentation & Documentation", "Continuous Learning"] }
  ];

  const [visibleCount, setVisibleCount] = useState(3);
  const [animate, setAnimate] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);

  const toggleShow = () => {
    const prev = visibleCount;
    if (!showAll) {
      // show remaining cards
      setVisibleCount(categories.length);
      setShowAll(true);
      // restart animation: toggle animate off then on
      setAnimate(false);
      setTimeout(() => setAnimate(true), 50);
      // scroll to first newly revealed card after render
      setTimeout(() => {
        const container = rowRef.current;
        if (!container) return;
        const firstNew = container.querySelector(`.skill-card[data-idx="${prev}"]`);
        if (firstNew) firstNew.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300);
    } else {
      // hide back to 3
      setVisibleCount(3);
      setShowAll(false);
      // restart animation for the first 3
      setAnimate(false);
      setTimeout(() => setAnimate(true), 50);
      // scroll back to top of skills section
      setTimeout(() => {
        const container = rowRef.current;
        if (container) container.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    }
  };

  // Start animations when the section enters the viewport
  useEffect(() => {
    const node = sectionRef.current || rowRef.current;
    if (!node) return;

    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      });
    }, { threshold: 0.18 });

    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className="skills py-5" ref={sectionRef}>
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="display-6">My Skills</h2>
          <p className="text-muted">A concise overview of my technical and professional skills</p>
        </div>

        <div className="row g-3" ref={rowRef}>
          {categories.slice(0, visibleCount).map((cat, idx) => (
            <div key={cat.title} className="col-12 col-md-6 col-lg-4">
              <div className={`card h-100 shadow-sm skill-card ${animate ? 'animate' : ''}`} data-idx={idx} style={{ '--delay': `${idx * 140}ms` }}>
                <div className="card-body">
                  <h5 className="card-title">{cat.title}</h5>
                  <ul className="list-unstyled small mb-0">
                    {cat.items.map((item, j) => (
                      <li key={item} className="mb-1 d-flex align-items-start" style={{ '--item-delay': `${j * 45}ms` }}>
                        <span className="me-2 text-info">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <button className="btn btn-info px-4" onClick={toggleShow}>
            {showAll ? 'Return' : 'Add one more'}
          </button>
        </div>
      </div>
    </section>
  );
}
