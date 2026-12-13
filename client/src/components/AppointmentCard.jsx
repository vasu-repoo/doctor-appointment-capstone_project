import { FiCalendar, FiClock, FiFileText } from 'react-icons/fi'
import { getAssetUrl } from '../redux/api'

export default function AppointmentCard({ appointment }) {
  const date = new Date(appointment.appointmentDate)
  const formattedDate = Number.isNaN(date.getTime())
    ? appointment.appointmentDate
    : date.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <article className="appointment-card">
      <div className="appointment-card-top">
        <h3>{appointment.doctorType}</h3>
        <span className="year-badge">{appointment.year}</span>
      </div>
      <span className="status-badge">{appointment.status || 'Scheduled'}</span>
      <div className="appointment-meta">
        <span><FiCalendar aria-hidden="true" /> {formattedDate}</span>
        <span><FiClock aria-hidden="true" /> {appointment.appointmentTime}</span>
      </div>
      {appointment.comments && <p className="appointment-comments">{appointment.comments}</p>}
      {appointment.reportUrl && (
        <a className="report-link" href={getAssetUrl(appointment.reportUrl)} target="_blank" rel="noreferrer">
          <FiFileText aria-hidden="true" /> {appointment.reportName || 'View attached report'}
        </a>
      )}
    </article>
  )
}
