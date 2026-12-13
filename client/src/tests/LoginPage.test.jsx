import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import LoginPage from '../pages/LoginPage'
import { createAppStore } from '../redux/store'

function TestProfile() {
  const location = useLocation()
  return <div role="status">{location.state?.notice}</div>
}

function renderLogin() {
  const store = createAppStore({
    auth: { user: null, token: '', loading: false, error: null },
    appointments: { appointments: [], loading: false, error: null },
    services: { services: [], loading: false, error: null },
  })
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/profile" element={<TestProfile />} />
        </Routes>
      </MemoryRouter>
    </Provider>,
  )
}

describe('LoginPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('shows validation messages without making an API request', () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    renderLogin()

    fireEvent.submit(screen.getByRole('button', { name: /sign in/i }).closest('form'))

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()
    expect(screen.getByText('Enter your password.')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
    vi.unstubAllGlobals()
  })

  it('shows a success toast and navigates to the profile after sign-in', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      text: async () => JSON.stringify({
        token: 'test-token',
        user: { _id: 'patient-1', name: 'Taylor Patient', email: 'taylor@example.com' },
      }),
    }))
    renderLogin()

    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'taylor@example.com' } })
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'strong-password' } })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Welcome back! You are signed in.'))
    expect(localStorage.getItem('token')).toBe('test-token')
    vi.unstubAllGlobals()
  })
})
