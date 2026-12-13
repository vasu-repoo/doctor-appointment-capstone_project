import { useEffect, useMemo, useState } from 'react'
import { FiCalendar, FiPlus } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import AppointmentCard from '../components/AppointmentCard'
import { fetchAppointments } from '../redux/appointmentActions'

export default function MyAppointmentsPage() {
  const [year, setYear] = useState('')
  const dispatch = useDispatch()
  const { appointments, loading, error } = useSelector((state) => state.appointments)

  useEffect(() => {
    dispatch(fetchAppointments(year || undefined)).catch(() => {})
  }, [dispatch, year])

  const years = useMemo(() => {
    const currentYear = new Date().getFullYear()
    const values = new Set(Array.from({ length: 7 }, (_, index) => String(currentYear - index)))
    appointments.forEach((appointment) => {
      if (appointment.year) values.add(String(appointment.year))
    })
    return [...values].sort((a, b) => Number(b) - Number(a))
  }, [appointments])

  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading">
          <span className="eyebrow"><FiCalendar aria-hidden="true" /> Your care history</span>
          <h1>My appointments</h1>
          <p>Review upcoming visits and your appointment history.</p>
        </div>
        <div className="filter-bar">
          <p>{appointments.length} {appointments.length === 1 ? 'appointment' : 'appointments'}</p>
          <div className="filter-group">
            <label htmlFor="appointment-year">Filter by year</label>
            <select className="filter-select" id="appointment-year" value={year} onChange={(event) => setYear(event.target.value)}>
              <option value="">All Years</option>
              {years.map((optionYear) => <option value={optionYear} key={optionYear}>{optionYear}</option>)}
            </select>
          </div>
        </div>
        {error && <p className="inline-error" role="alert">{error}</p>}
        {loading ? (
          <p className="loading-state" role="status">Loading your appointments…</p>
        ) : appointments.length ? (
          <div className="appointments-grid">
            {appointments.map((appointment) => <AppointmentCard appointment={appointment} key={appointment._id} />)}
          </div>
        ) : (
          <div className="empty-state">
            <FiCalendar aria-hidden="true" />
            <h2>No appointments found</h2>
            <p>{year ? `There are no appointments for ${year}.` : 'Your appointments will appear here after you book a visit.'}</p>
            <Link className="button button-primary" to="/book-appointment"><FiPlus aria-hidden="true" /> Book a visit</Link>
          </div>
        )}
      </div>
    </main>
  )
}
