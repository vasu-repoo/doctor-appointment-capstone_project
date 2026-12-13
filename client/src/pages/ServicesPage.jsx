import { useEffect } from 'react'
import { FiActivity, FiCalendar, FiHeart, FiPlus, FiTool } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchServices } from '../redux/serviceActions'

const serviceIcons = [FiHeart, FiActivity, FiPlus, FiTool]

export default function ServicesPage() {
  const dispatch = useDispatch()
  const { services, loading, error } = useSelector((state) => state.services)

  useEffect(() => {
    dispatch(fetchServices()).catch(() => {})
  }, [dispatch])

  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading">
          <span className="eyebrow">Specialist care, close to home</span>
          <h1>Our services</h1>
          <p>Explore our hospital departments and find care that meets your needs.</p>
        </div>
        {error && <p className="inline-error" role="alert">{error}</p>}
        {loading && <p className="loading-state" role="status">Loading services…</p>}
        {!loading && (
          services.length ? (
            <div className="services-grid">
              {services.map((service, index) => {
                const Icon = serviceIcons[index % serviceIcons.length]
                return (
                  <article className="service-card" key={service._id || service.title}>
                    <span className="service-icon"><Icon aria-hidden="true" /></span>
                    <h3>{service.title}</h3>
                    <p className="service-department">{service.department}</p>
                    <p className="service-description">{service.description}</p>
                    <div className="service-details">
                      <span>Consultation<strong>${Number(service.consultationFee).toFixed(2)}</strong></span>
                      <span>Availability<strong>{service.availability || 'Mon - Sat'}</strong></span>
                    </div>
                    <Link className="button button-soft" to="/book-appointment"><FiCalendar aria-hidden="true" /> Book this service</Link>
                  </article>
                )
              })}
            </div>
          ) : !error && (
            <div className="empty-state">
              <FiActivity aria-hidden="true" />
              <h2>Services are being prepared</h2>
              <p>Please check back soon or contact our care team.</p>
            </div>
          )
        )}
      </div>
    </main>
  )
}
