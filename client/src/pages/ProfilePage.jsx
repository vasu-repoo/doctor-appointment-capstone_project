import { useEffect, useRef, useState } from 'react'
import { FiSave } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import { getProfile, updateProfile } from '../redux/authActions'

const profileFields = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel' },
  { name: 'age', label: 'Age', type: 'number', min: '0' },
  { name: 'gender', label: 'Gender' },
  { name: 'bloodGroup', label: 'Blood group' },
  { name: 'address', label: 'Address' },
]

export default function ProfilePage() {
  const dispatch = useDispatch()
  const location = useLocation()
  const profileRef = useRef(null)
  const { user, loading } = useSelector((state) => state.auth)
  const [values, setValues] = useState({})
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(location.state?.notice || '')
  const [patientVisible, setPatientVisible] = useState(true)

  useEffect(() => {
    if (user) {
      setValues({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        age: user.age ?? '',
        gender: user.gender || '',
        bloodGroup: user.bloodGroup || '',
        address: user.address || '',
      })
    }
  }, [user])

  useEffect(() => {
    dispatch(getProfile()).catch((requestError) => setError(requestError.message))
  }, [dispatch])

  const showPatient = () => {
    setPatientVisible(true)
    profileRef.current?.focus()
    profileRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const save = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    const formData = new FormData()
    for (const [key, value] of Object.entries(values)) formData.append(key, value)
    try {
      await dispatch(updateProfile(formData))
      setSuccess('Your patient details have been updated.')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading">
          <span className="eyebrow">Your CarePulse space</span>
          <h1>Patient profile</h1>
          <p>Keep your contact details and health information up to date.</p>
        </div>
        {success && <p className="inline-success" role="status">{success}</p>}
        {error && <p className="inline-error" role="alert">{error}</p>}
        <div className="profile-layout">
          <Sidebar onShowPatient={showPatient} isPatientVisible={patientVisible} />
          <section className="content-card profile-panel" ref={profileRef} tabIndex={-1} aria-labelledby="patient-details-title">
            <h2 id="patient-details-title">Patient details</h2>
            <p>Information here helps us make each visit more personal.</p>
            {patientVisible && (
              <form onSubmit={save}>
                <div className="form-grid">
                  {profileFields.map((field) => (
                    <div className="form-field" key={field.name}>
                      <label htmlFor={`profile-${field.name}`}>{field.label}</label>
                      <input
                        id={`profile-${field.name}`}
                        type={field.type || 'text'}
                        min={field.min}
                        autoComplete={field.autoComplete}
                        value={values[field.name] ?? ''}
                        onChange={(event) => setValues((current) => ({ ...current, [field.name]: event.target.value }))}
                      />
                    </div>
                  ))}
                </div>
                <button className="button button-primary" type="submit" disabled={loading}>
                  <FiSave aria-hidden="true" /> {loading ? 'Saving…' : 'Save changes'}
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}
