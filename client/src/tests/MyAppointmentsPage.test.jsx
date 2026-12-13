import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import MyAppointmentsPage from '../pages/MyAppointmentsPage'
import { createAppStore } from '../redux/store'

describe('MyAppointmentsPage', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('requests appointments for the selected year', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => JSON.stringify({ appointments: [] }),
    })
    vi.stubGlobal('fetch', fetchMock)
    const store = createAppStore({
      auth: { user: { _id: 'patient-1' }, token: 'test-token', loading: false, error: null },
      appointments: { appointments: [], loading: false, error: null },
      services: { services: [], loading: false, error: null },
    })

    render(
      <Provider store={store}>
        <MemoryRouter>
          <MyAppointmentsPage />
        </MemoryRouter>
      </Provider>,
    )

    const yearFilter = screen.getByRole('combobox', { name: /filter by year/i })
    await waitFor(() => expect(fetchMock).toHaveBeenCalled())
    fireEvent.change(yearFilter, { target: { value: '2025' } })

    await waitFor(() => {
      expect(fetchMock.mock.calls.at(-1)[0]).toMatch(/\/appointments\?year=2025$/)
    })
  })
})
