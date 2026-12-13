import { useState } from 'react'
import { FiActivity, FiArrowLeft, FiArrowRight, FiCalendar, FiCheckCircle, FiClock, FiFileText, FiHeart, FiShield } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const slides = [
  {
    label: 'Care from trusted doctors',
    detail: 'Find the right specialist and feel confident about every step of your care.',
    top: 'Care team',
    bottom: 'Trusted specialists',
    icon: <FiHeart aria-hidden="true" />,
  },
  {
    label: 'Appointments made simple',
    detail: 'Choose a convenient time and book your next visit in just a few moments.',
    top: 'Easy scheduling',
    bottom: 'Your time matters',
    icon: <FiCalendar aria-hidden="true" />,
  },
  {
    label: 'Your records, together',
    detail: 'Keep visit details and uploaded reports close at hand whenever you need them.',
    top: 'One health space',
    bottom: 'Records at your fingertips',
    icon: <FiFileText aria-hidden="true" />,
  },
]

export default function Banner() {
  const [active, setActive] = useState(0)
  const slide = slides[active]
  const move = (offset) => setActive((current) => (current + offset + slides.length) % slides.length)

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><FiActivity aria-hidden="true" /> Care that moves with you</span>
            <h1>Better care starts with <span>a simpler way.</span></h1>
            <p>Meet compassionate clinicians, book appointments with ease, and keep your care details organized with CarePulse.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/book-appointment">Book an appointment <FiArrowRight aria-hidden="true" /></Link>
              <Link className="button button-outline" to="/services">Explore services</Link>
            </div>
            <div className="hero-points">
              <span className="hero-point"><FiCheckCircle aria-hidden="true" /> Trusted care team</span>
              <span className="hero-point"><FiCheckCircle aria-hidden="true" /> Simple online booking</span>
            </div>
          </div>
          <div className="carousel" aria-roledescription="carousel" aria-label="CarePulse highlights">
            <button type="button" className="carousel-control carousel-prev" onClick={() => move(-1)} aria-label="Previous slide">
              <FiArrowLeft />
            </button>
            <div className="carousel-art" aria-live="polite">
              <div className="float-card float-card-top"><FiShield aria-hidden="true" /> {slide.top}</div>
              <div className="doctor-illustration" aria-hidden="true">{slide.icon}</div>
              <div className="float-card float-card-bottom"><FiClock aria-hidden="true" /> {slide.bottom}</div>
              <div className="carousel-dots" aria-label="Choose a highlight">
                {slides.map((item, index) => (
                  <button
                    className={`carousel-dot${index === active ? ' active' : ''}`}
                    key={item.label}
                    type="button"
                    aria-label={`Show slide ${index + 1}: ${item.label}`}
                    aria-current={index === active ? 'true' : undefined}
                    onClick={() => setActive(index)}
                  />
                ))}
              </div>
            </div>
            <button type="button" className="carousel-control carousel-next" onClick={() => move(1)} aria-label="Next slide">
              <FiArrowRight />
            </button>
            <p className="sr-only">{slide.label}: {slide.detail}</p>
          </div>
        </div>
      </section>
      <div className="trust-strip">
        <div className="container trust-items">
          <span><FiCheckCircle aria-hidden="true" /> Patient-first support</span>
          <span><FiShield aria-hidden="true" /> Privacy-minded care</span>
          <span><FiClock aria-hidden="true" /> Convenient scheduling</span>
          <span><FiHeart aria-hidden="true" /> Specialists you can trust</span>
        </div>
      </div>
    </>
  )
}
