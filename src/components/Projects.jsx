import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { createPortal } from "react-dom";
import "../css/Project.css";

const projects = [
  {
    title: "Real-Time Age and Gender Detection",
    tech: ["Python", "OpenCV", "CNN", "TensorFlow", "Keras"],
    desc: [
      "Developed a computer vision system to detect human faces and predict age and gender in real time.",
      "Used Convolutional Neural Networks (CNNs) for feature extraction and classification.",
      "Integrated OpenCV for face detection and live camera input, achieving reliable predictions under varied conditions."
    ]
    ,
    images: [
      "/images/projects/age-gender-png.jpg",
      "/images/projects/age-gender-2.gif",
      "/images/projects/gender-age-05.webp",
      "/images/projects/age-gender-03.webp"
    ],
    
    github: "https://github.com/manuMN402/age-gender-detection",
    demo: ""
  },
  {
    title: "Heart Attack Risk Prediction Using Retina Images",
    tech: ["Python", "Deep Learning", "CNN", "Image Processing"],
    desc: [
      "Built a deep learning model to analyze retinal images for predicting potential heart attack risks.",
      "Applied image preprocessing and feature learning techniques with CNNs focused on medical AI applications.",
      "Emphasized early disease risk identification and healthcare innovation."
    ]
    ,
    images: [
      "/images/projects/Heart image.gif",
      "/images/projects/Heart-Attack-Prediction-Using-Machine-Learning.webp"
    ],
    github: "https://github.com/manuMN402/Heart-Attack-Analysis-Prediction",
    demo: "https://heart-attack-analysis-prediction.streamlit.app/"
  },
  {
    title: "E-commerce Chatbot with Product Recommendation",
    tech: ["Python", "NLP", "Flask", "Recommendation Systems"],
    desc: [
      "Built an e-commerce chatbot that answers customer queries and recommends products based on user intent.",
      "Implemented intent classification and entity extraction for natural conversations using lightweight NLP models.",
      "Connected the chatbot to a product database to provide personalized recommendations and quick lookup."
    ],
    images: ["/images/projects/chatbot.jpg"],
    github: "https://github.com/manuMN402/ecommerce-chatbot",
    demo: ""
  },
  
  {
    title: "Movie Booking Web Application",
    tech: ["React", "JavaScript", "REST APIs"],
    desc: [
      "Developed a front-end movie booking interface using React.",
      "Implemented seat selection, booking summary, and dynamic UI updates.",
      "Practiced component-based architecture and API integration."
    ]
    ,
    /* add additional slots for thumbnails (re-using same image if extras not available) */
    images: [
      "/images/projects/movi-1.png",
      "/images/projects/movi-2.png",
      "/images/projects/movi-3.png",
      "/images/projects/movi-4.png",
      "/images/projects/movi-5.png"
    ],
    github: "https://github.com/manuMN402/movie-booking",
    demo: ""
  }
];
 
export default function Projects() {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const animate = true;

  // reveal-on-scroll: add 'in-view' class to project cards when they enter viewport
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const node = ref.current;
    if (!node) return;
    const cards = node.querySelectorAll('.project-card');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          // if you want one-time reveal, unobserve
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    cards.forEach(c => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  // animate current project card on index change
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const card = node.querySelector('.project-card');
    if (!card) return;
    card.classList.remove('animate');
    // small delay to allow reflow then animate
    const t = setTimeout(() => card.classList.add('animate'), 30);
    return () => clearTimeout(t);
  }, [index]);

  const next = () => {
    if (index < projects.length - 1) setIndex(index + 1);
    else setIndex(0);
    // smooth scroll to card
    setTimeout(() => {
      const node = ref.current;
      if (!node) return;
      const el = node.querySelector('.project-card');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 220);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
    else setIndex(projects.length - 1);
    setTimeout(() => {
      const node = ref.current;
      if (!node) return;
      const el = node.querySelector('.project-card');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 220);
  };

  const [selected, setSelected] = useState(null);

  function openDetail(i) {
    setSelected(i);
    // small timeout to ensure modal styles animate
    setTimeout(() => {
      const m = document.querySelector('.project-modal');
      if (m) m.classList.add('open');
    }, 10);
  }

  function closeDetail() {
    const m = document.querySelector('.project-modal');
    if (m) m.classList.remove('open');
    setTimeout(() => setSelected(null), 200);
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  }

  return (
    <section id="project" className="projects" ref={ref} tabIndex={0} onKeyDown={onKeyDown}>
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="display-6">Projects</h2>
   
       </div>

        <div className="project-single-wrapper">
          <div className="project-single" ref={ref}>
            <article className={`card project-card h-100 ${animate ? 'animate' : ''}`} style={{ '--delay': `0ms` }}>
              <div className="row g-0">
                <div className="col-12 col-lg-6">
                  <div className="project-image-wrap">
                    {projects[index].images && projects[index].images.length ? (
                      <img src={projects[index].images[0]} alt={projects[index].title} />
                    ) : (
                      <div className="no-image">No image</div>
                    )}
                  </div>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="card-body">
                    <h5 className="card-title">{projects[index].title}</h5>
                    <div className="tech mb-2">
                      {projects[index].tech.map(t => (
                        <span key={t} className="badge bg-info text-dark me-1 mb-1">{t}</span>
                      ))}
                    </div>
                    <ul className="project-desc">
                      {projects[index].desc.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                    <div className="mt-3 d-flex gap-2">
                      <button className="btn btn-outline-light" onClick={() => openDetail(index)}>View details</button>
                      {projects[index].github && (
                        <a className="btn btn-outline-info" href={projects[index].github} target="_blank" rel="noopener noreferrer">GitHub</a>
                      )}
                      {projects[index].demo && (
                        <a className="btn btn-outline-info" href={projects[index].demo} target="_blank" rel="noopener noreferrer">Live Demo</a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

          <div className="project-controls d-flex justify-content-center gap-3 mt-4">
            <button className="btn btn-outline-light px-4" onClick={prev}>Previous</button>
            <button className="btn btn-info px-4" onClick={next}>{index < projects.length - 1 ? 'Next project' : 'Start over'}</button>
          </div>
      </div>
      {selected !== null && (
        <ProjectDetail project={projects[selected]} onClose={closeDetail} />
      )}
    </section>
  );
}

  // Detail modal appended after component export (rendered in same file)
  export function ProjectDetail({ project, onClose }) {
      const [imgIndex, setImgIndex] = useState(0);

      // derive images safely and memoize so callbacks deps are stable
      const images = useMemo(() => (project && project.images) || [], [project]);
      const nextImg = useCallback(() => {
        if (!images.length) return;
        setImgIndex(i => (i + 1) % images.length);
      }, [images]);
      const prevImg = useCallback(() => {
        if (!images.length) return;
        setImgIndex(i => (i - 1 + images.length) % images.length);
      }, [images]);

      useEffect(() => {
        // reset image index when project changes
        setImgIndex(0);
        // lock background scroll while modal is open
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        function handler(e) {
          if (e.key === 'Escape') onClose();
          if (e.key === 'ArrowLeft') prevImg();
          if (e.key === 'ArrowRight') nextImg();
        }
        window.addEventListener('keydown', handler);
        return () => {
          window.removeEventListener('keydown', handler);
          document.body.style.overflow = prev;
        };
      }, [project, onClose, prevImg, nextImg]);

      if (!project) return null;

      const modal = (
        <div className="project-modal" onClick={onClose} role="dialog">
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
            <h3 className="mb-2">{project.title}</h3>
            <div className="tech mb-2">
              {project.tech.map(t => <span key={t} className="badge bg-info text-dark me-1 mb-1">{t}</span>)}
            </div>

            <div className="modal-carousel mb-3">
              <button className="carousel-arrow left" onClick={(e) => { e.stopPropagation(); prevImg(); }} aria-label="Previous image">‹</button>
              <div className="carousel-image-wrap">
                {images.length ? (
                  <img className="carousel-image" src={images[imgIndex]} alt={`${project.title} ${imgIndex + 1}`} />
                ) : (
                  <div className="no-image">No images available</div>
                )}
              </div>
              <button className="carousel-arrow right" onClick={(e) => { e.stopPropagation(); nextImg(); }} aria-label="Next image">›</button>
            </div>

            {images.length > 1 && (
              <div className="carousel-thumbs mb-3">
                {images.map((src, i) => (
                  <button key={i} className={`thumb-btn ${i === imgIndex ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setImgIndex(i); }}>
                    <img src={src} alt={`thumb-${i}`} />
                  </button>
                ))}
              </div>
            )}

            <ul className="project-desc">
              {project.desc.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </div>
        </div>
      );

      return createPortal(modal, document.body);
  }

