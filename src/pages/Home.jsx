import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CtaBand from "../components/CtaBand.jsx";
import { FeatureIcon, IconShield } from "../components/Icons.jsx";
import {
  designBenefits,
  gallery,
  heroSlides,
  materialStandards,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
  processSteps,
  services,
  visionCards,
} from "../data.js";

export default function Home() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const featured = services.slice(0, 3);

  return (
    <>
      <section className="hero" aria-roledescription="carousel">
        {heroSlides.map((item, index) => (
          <div
            key={item.title}
            className={`hero-slide ${index === slide ? "is-active" : ""}`}
            style={{ backgroundImage: `url(${item.image})` }}
            aria-hidden={index !== slide}
          >
            <div className="container hero-copy">
              <div className="hero-copy-full">
                <h1>{item.title}</h1>
                <p>{item.text}</p>
              </div>
              <div className="hero-copy-mobile">
                <h1>{item.mobileTitle ?? item.title}</h1>
                <p>{item.mobileText ?? item.text}</p>
              </div>
            </div>
          </div>
        ))}
        <div className="hero-dots">
          {heroSlides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              className={index === slide ? "is-active" : ""}
              aria-label={`Show slide ${index + 1}`}
              onClick={() => setSlide(index)}
            />
          ))}
        </div>
      </section>

      <section className="dark-block intro-block">
        <div className="container narrow">
          <h2>Premium Pergolas. Built to Last.</h2>
          <p>
            Custom pergolas and outdoor structures designed with durable materials, careful
            craftsmanship, and attention to detail.
          </p>
          <p>
            From pergolas and lattice to CNC designs and landscape structures, we create practical
            outdoor spaces tailored to your home.
          </p>
        </div>
      </section>

      <section className="dark-block story-block">
        <div className="container">
          <h2>Crafting Exceptional Outdoor Spaces</h2>
          <p>
            We design and build customized pergolas, lattice structures, CNC works, and landscape
            enhancements that make outdoor spaces more comfortable, functional, and beautiful.
          </p>
          <p>
            Our architect and structural engineer work together to balance aesthetics, strength, and
            long-term safety—from the first design through installation.
          </p>
        </div>
      </section>

      <section className="dark-block">
        <div className="container">
          <div className="section-kicker">How we work</div>
          <h2 className="light-title">From the first sketch to installation.</h2>
          <div className="steps">
            {processSteps.map((step, index) => (
              <article key={step.title} className="step-card">
                <span>0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-block vision-block">
        <div className="container">
          <h2 className="center-title">Our Vision</h2>
          <div className="vision-grid">
            {visionCards.map((card) => (
              <article key={card.title} className="vision-card">
                <FeatureIcon name={card.icon} />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gold-block">
        <div className="container">
          <h2>Our Material Standards</h2>
          <ul className="bullets">
            {materialStandards.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="gold-block gold-soft">
        <div className="container">
          <h2>A Clear Design Before We Fabricate</h2>
          <ul className="checks">
            {designBenefits.map((item) => (
              <li key={item.title}>
                <span aria-hidden="true">✓</span>
                <p>
                  <strong>{item.title}</strong> – {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="services-band">
        <div className="container">
          <div className="band-head">
            <h2>What We Fabricate</h2>
            <Link to="/gallery" className="view-more">
              VIEW MORE <span aria-hidden="true">›</span>
            </Link>
          </div>
          <div className="service-grid">
            {featured.map((service) => (
              <article key={service.slug} className="service-card">
                <img src={service.image} alt="" />
                <div className="service-body">
                  <span className="gold-badge" aria-hidden="true">
                    <IconShield />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <Link to={`/${service.slug}`} className="read-more">
                    Read More
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <ul className="service-list">
            {services.slice(3).map((service) => (
              <li key={service.slug}>
                <Link to={`/${service.slug}`}>
                  <strong>{service.nav}</strong>
                  <span>{service.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="call-strip">
        <div className="container">
          <p>Call for Services</p>
          <div>
            <a href="tel:+918971738777">{PHONE_PRIMARY}</a>
            <a href="tel:+917676408187">{PHONE_SECONDARY}</a>
          </div>
        </div>
      </section>

      <section className="gallery-teaser">
        <div className="container">
          <div className="section-kicker light">PERGOLA MASTERS.IN</div>
          <h2>Our Gallery</h2>
          <p>
            Pergolas, lattice, CNC screens, gates, and landscape fabrication: a look at the outdoor
            work we design and build.
          </p>
          <div className="teaser-grid">
            {gallery.slice(0, 6).map((item) => (
              <img key={item.src} src={item.src} alt={item.alt} />
            ))}
          </div>
          <Link to="/gallery" className="btn-gold">
            View Gallery
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
