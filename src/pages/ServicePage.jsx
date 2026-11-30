import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import CtaBand from "../components/CtaBand.jsx";
import PageHero from "../components/PageHero.jsx";
import { serviceBySlug } from "../data.js";
import { serviceImages } from "../data/serviceImages.js";

function ServiceImageGallery({ title, images }) {
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const visibleImages = expanded ? images : images.slice(0, 6);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") setActiveIndex((index) => (index - 1 + images.length) % images.length);
      if (event.key === "ArrowRight") setActiveIndex((index) => (index + 1) % images.length);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [activeIndex, images.length]);

  const previousImage = () => setActiveIndex((index) => (index - 1 + images.length) % images.length);
  const nextImage = () => setActiveIndex((index) => (index + 1) % images.length);

  return (
    <div className="service-image-gallery">
      <div className="info-block-images" aria-label={`${title} image gallery`}>
        {visibleImages.map((image, index) => (
          <button key={image} type="button" className="service-image-button" onClick={() => setActiveIndex(images.indexOf(image))}>
            <img src={image} alt={`${title} reference ${index + 1}`} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      {images.length > 6 && (
        <button
          type="button"
          className="gallery-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((isExpanded) => !isExpanded)}
        >
          {expanded ? "Show less" : `View all ${images.length} images`}
        </button>
      )}
      {activeIndex !== null && (
        <div className="service-lightbox" role="dialog" aria-modal="true" aria-label={`${title} enlarged image`} onClick={() => setActiveIndex(null)}>
          <button type="button" className="service-lightbox-close" aria-label="Close enlarged image" onClick={() => setActiveIndex(null)}>×</button>
          <button type="button" className="service-lightbox-nav service-lightbox-prev" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); previousImage(); }}>‹</button>
          <img src={images[activeIndex]} alt={`${title} enlarged reference ${activeIndex + 1}`} onClick={(event) => event.stopPropagation()} />
          <button type="button" className="service-lightbox-nav service-lightbox-next" aria-label="Next image" onClick={(event) => { event.stopPropagation(); nextImage(); }}>›</button>
          <span className="service-lightbox-count">{activeIndex + 1} / {images.length}</span>
        </div>
      )}
    </div>
  );
}

export default function ServicePage() {
  const { slug } = useParams();
  const service = serviceBySlug(slug);

  if (!service) return <Navigate to="/" replace />;

  return (
    <>
      <PageHero title={service.title} crumb={service.nav} image={service.image} />
      <section className="service-page">
        <div className="container service-layout">
          <article>
            <div className="section-kicker">{service.nav}</div>
            <h2>{service.title}</h2>
            <p className="lede">{service.lead}</p>
            {service.extra && <p>{service.extra}</p>}
            {service.note && <p className="note">{service.note}</p>}
            <div className="block-grid">
              {service.blocks.map((block) => {
                const images = serviceImages[service.slug]?.[block.title] ?? [];

                return (
                  <article key={block.title} className="info-block">
                    <h3>{block.title}</h3>
                    {images.length > 0 && <ServiceImageGallery title={block.title} images={images} />}
                    {block.text && <p>{block.text}</p>}
                    {block.points && (
                      <ul>
                        {block.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    )}
                  </article>
                );
              })}
            </div>
            {service.materials && (
              <>
                <h3 className="materials-title">Roofing Material Selection</h3>
                <ul className="material-pills">
                  {service.materials.map((material) => (
                    <li key={material}>{material}</li>
                  ))}
                </ul>
              </>
            )}
            <Link to="/get-a-quote" className="btn-gold">
              Get a Quote
            </Link>
          </article>
          <aside className="service-aside">
            <img src={service.image} alt="" />
            <div>
              <h3>Start This Project</h3>
              <p>{service.summary}</p>
              <Link to="/contact">Talk to Us</Link>
            </div>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
