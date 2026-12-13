import { useState } from 'react'
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { signupUser, signupWithGoogle } from '../redux/authActions'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function SignupPage() {
  const [values, setValues] = useState({ name: '', email: '', phone: '', password: '' })
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector((state) => state.auth.loading)

  const validate = (withPassword) => {
    const errors = {}
    if (!values.name.trim()) errors.name = 'Enter your name.'
    if (!emailPattern.test(values.email.trim())) errors.email = 'Enter a valid email address.'
    if (!values.phone.trim()) errors.phone = 'Enter your phone number.'
    if (withPassword && values.password.length < 8) errors.password = 'Use at least 8 characters for your password.'
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const submit = async (event, google = false) => {
    event.preventDefault()
    setError('')
    if (!validate(!google)) return
    try {
      if (google) {
        await dispatch(signupWithGoogle({ name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim() }))
      } else {
        await dispatch(signupUser({ ...values, name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim() }))
      }
      navigate('/profile', { replace: true, state: { notice: 'Your CarePulse account is ready.' } })
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const setField = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
    setFieldErrors((current) => ({ ...current, [field]: '' }))
  }

  return (
    <main className="page-shell">
      <div className="container">
        <form className="form-card" onSubmit={(event) => submit(event)} noValidate>
          <span className="eyebrow"><FiCheckCircle aria-hidden="true" /> Your care, connected</span>
          <h1>Create your account</h1>
          <p className="form-intro">Join CarePulse to book visits and keep your health details close.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-field">
            <label htmlFor="signup-name">Full name</label>
            <input id="signup-name" autoComplete="name" value={values.name} onChange={setField('name')} aria-invalid={Boolean(fieldErrors.name)} />
            {fieldErrors.name && <span className="form-error">{fieldErrors.name}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="signup-email">Email address</label>
            <input id="signup-email" type="email" autoComplete="email" value={values.email} onChange={setField('email')} aria-invalid={Boolean(fieldErrors.email)} />
            {fieldErrors.email && <span className="form-error">{fieldErrors.email}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="signup-phone">Phone number</label>
            <input id="signup-phone" type="tel" autoComplete="tel" value={values.phone} onChange={setField('phone')} aria-invalid={Boolean(fieldErrors.phone)} />
            {fieldErrors.phone && <span className="form-error">{fieldErrors.phone}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="signup-password">Password</label>
            <input id="signup-password" type="password" autoComplete="new-password" value={values.password} onChange={setField('password')} aria-invalid={Boolean(fieldErrors.password)} />
            {fieldErrors.password && <span className="form-error">{fieldErrors.password}</span>}
          </div>
          <button className="button button-primary" type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Create account'} <FiArrowRight aria-hidden="true" />
          </button>
          <div className="form-divider">or</div>
          <button className="button button-outline google-button" type="button" disabled={loading} onClick={(event) => submit(event, true)}>
            Continue with Google
          </button>
          <p className="form-footnote">Already registered? <Link to="/login">Sign in</Link></p>
        </form>
      </div>
    </main>
  )
}
