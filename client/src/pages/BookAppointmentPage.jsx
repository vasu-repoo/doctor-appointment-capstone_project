import { useState } from 'react'
import { FiCalendar, FiCheckCircle } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { createAppointment } from '../redux/appointmentActions'

const doctorTypes = ['General Physician', 'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology']

function localDateString(date = new Date()) {
  const offset = date.getTimezoneOffset() * 60000
  return new Date(date.getTime() - offset).toISOString().slice(0, 10)
}

export default function BookAppointmentPage() {
  const [values, setValues] = useState({ doctorType: '', appointmentDate: '', appointmentTime: '', comments: '' })
  const [report, setReport] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const dispatch = useDispatch()
  const loading = useSelector((state) => state.appointments.loading)

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess(false)
    if (!values.doctorType || !values.appointmentDate || !values.appointmentTime) {
      setError('Choose a doctor type, appointment date, and appointment time.')
      return
    }
    if (values.appointmentDate < localDateString()) {
      setError('Choose today or a future date for your appointment.')
      return
    }
    if (report && report.size > 5 * 1024 * 1024) {
      setError('The report must be no larger than 5 MB.')
      return
    }

    const formData = new FormData()
    Object.entries(values).forEach(([key, value]) => formData.append(key, value))
    if (report) formData.append('report', report)
    try {
      await dispatch(createAppointment(formData))
      setSuccess(true)
      setValues({ doctorType: '', appointmentDate: '', appointmentTime: '', comments: '' })
      setReport(null)
      event.target.reset()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading">
          <span className="eyebrow"><FiCalendar aria-hidden="true" /> Let's plan your visit</span>
          <h1>Book an appointment</h1>
          <p>Choose your specialist and a time that works for you.</p>
        </div>
        <form className="form-card" onSubmit={submit}>
          <h1>Appointment details</h1>
          <p className="form-intro">Fields marked with * are required.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          {success && <p className="form-success" role="status">Your appointment request is confirmed. <Link to="/appointments">View my appointments</Link></p>}
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="doctor-type">Doctor type *</label>
              <select id="doctor-type" value={values.doctorType} onChange={(event) => setValues({ ...values, doctorType: event.target.value })}>
                <option value="">Select a specialist</option>
                {doctorTypes.map((doctor) => <option value={doctor} key={doctor}>{doctor}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="appointment-date">Appointment date *</label>
              <input id="appointment-date" type="date" min={localDateString()} value={values.appointmentDate} onChange={(event) => setValues({ ...values, appointmentDate: event.target.value })} />
            </div>
            <div className="form-field">
              <label htmlFor="appointment-time">Appointment time *</label>
              <input id="appointment-time" type="time" value={values.appointmentTime} onChange={(event) => setValues({ ...values, appointmentTime: event.target.value })} />
            </div>
            <div className="form-field">
              <label htmlFor="appointment-report">Medical report (optional)</label>
              <input
                id="appointment-report"
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.pdf"
                onChange={(event) => setReport(event.target.files?.[0] || null)}
              />
              <small>JPG, PNG, WEBP, or PDF · up to 5 MB</small>
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="appointment-comments">Comments</label>
            <textarea id="appointment-comments" value={values.comments} onChange={(event) => setValues({ ...values, comments: event.target.value })} placeholder="Share anything you'd like the care team to know." />
          </div>
          <button className="button button-primary" type="submit" disabled={loading}>
            <FiCheckCircle aria-hidden="true" /> {loading ? 'Booking…' : 'Confirm appointment'}
          </button>
        </form>
      </div>
    </main>
  )
}
