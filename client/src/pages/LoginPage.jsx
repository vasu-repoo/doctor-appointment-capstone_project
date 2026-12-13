import { useState } from 'react'
import { FiArrowRight, FiLock } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../redux/authActions'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginPage() {
  const [values, setValues] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector((state) => state.auth.loading)

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    const errors = {}
    if (!emailPattern.test(values.email.trim())) errors.email = 'Enter a valid email address.'
    if (!values.password) errors.password = 'Enter your password.'
    setFieldErrors(errors)
    if (Object.keys(errors).length) return

    try {
      await dispatch(loginUser({ email: values.email.trim(), password: values.password }))
      navigate('/profile', { replace: true, state: { notice: 'Welcome back! You are signed in.' } })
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
        <form className="form-card" onSubmit={submit} noValidate>
          <span className="eyebrow"><FiLock aria-hidden="true" /> Welcome back</span>
          <h1>Sign in to CarePulse</h1>
          <p className="form-intro">Access your appointments and patient profile.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-field">
            <label htmlFor="login-email">Email address</label>
            <input id="login-email" type="email" autoComplete="email" value={values.email} onChange={setField('email')} aria-invalid={Boolean(fieldErrors.email)} />
            {fieldErrors.email && <span className="form-error">{fieldErrors.email}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="login-password">Password</label>
            <input id="login-password" type="password" autoComplete="current-password" value={values.password} onChange={setField('password')} aria-invalid={Boolean(fieldErrors.password)} />
            {fieldErrors.password && <span className="form-error">{fieldErrors.password}</span>}
          </div>
          <button className="button button-primary" type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'} <FiArrowRight aria-hidden="true" />
          </button>
          <p className="form-footnote">New to CarePulse? <Link to="/signup">Create an account</Link></p>
        </form>
      </div>
    </main>
  )
}
