import { FiActivity, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="brand footer-brand" to="/">
              <span className="brand-mark"><FiActivity aria-hidden="true" /></span>
              CarePulse
            </Link>
            <p className="footer-copy">Thoughtful care, made easier. Find trusted specialists and manage your health journey in one place.</p>
          </div>
          <div>
            <h2 className="footer-heading">Quick links</h2>
            <nav className="footer-nav" aria-label="Footer navigation">
              <Link to="/book-appointment">Book an appointment</Link>
              <Link to="/appointments">My appointments</Link>
              <Link to="/services">Our services</Link>
              <Link to="/profile">Patient profile</Link>
            </nav>
          </div>
          <div>
            <h2 className="footer-heading">Get in touch</h2>
            <div className="footer-contact">
              <span><FiPhone aria-hidden="true" /> +1 (555) 010-2040</span>
              <span><FiMail aria-hidden="true" /> hello@carepulse.example</span>
              <span><FiMapPin aria-hidden="true" /> 24 Wellness Avenue, Care City</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} CarePulse Clinic. Your health comes first.</div>
      </div>
    </footer>
  )
}
