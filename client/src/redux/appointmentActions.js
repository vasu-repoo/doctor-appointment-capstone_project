import { apiRequest } from './api'
import {
  APPOINTMENTS_FAILURE,
  APPOINTMENTS_REQUEST,
  APPOINTMENTS_SUCCESS,
  APPOINTMENT_CREATED,
} from './appointmentReducer'

export const createAppointment = (formData) => async (dispatch, getState) => {
  const { token } = getState().auth
  dispatch({ type: APPOINTMENTS_REQUEST })
  try {
    const data = await apiRequest('/appointments', { token, body: formData, method: 'POST' })
    dispatch({ type: APPOINTMENT_CREATED, payload: data.appointment })
    return data.appointment
  } catch (error) {
    dispatch({ type: APPOINTMENTS_FAILURE, payload: error.message })
    throw error
  }
}

export const fetchAppointments = (year) => async (dispatch, getState) => {
  const { token } = getState().auth
  const query = year ? `?year=${encodeURIComponent(year)}` : ''
  dispatch({ type: APPOINTMENTS_REQUEST })
  try {
    const data = await apiRequest(`/appointments${query}`, { token })
    dispatch({ type: APPOINTMENTS_SUCCESS, payload: data.appointments })
    return data.appointments
  } catch (error) {
    dispatch({ type: APPOINTMENTS_FAILURE, payload: error.message })
    throw error
  }
}
