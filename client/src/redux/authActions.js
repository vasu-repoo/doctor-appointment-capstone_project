import { apiRequest } from './api'
import {
  AUTH_FAILURE,
  AUTH_LOGOUT,
  AUTH_PROFILE,
  AUTH_REQUEST,
  AUTH_SUCCESS,
} from './authReducer'

function persistAuth(data) {
  localStorage.setItem('token', data.token)
  localStorage.setItem('user', JSON.stringify(data.user))
}

function authRequest(path, body, method = 'POST') {
  return async (dispatch) => {
    dispatch({ type: AUTH_REQUEST })
    try {
      const data = await apiRequest(path, { body, method })
      persistAuth(data)
      dispatch({ type: AUTH_SUCCESS, payload: data })
      return data
    } catch (error) {
      dispatch({ type: AUTH_FAILURE, payload: error.message })
      throw error
    }
  }
}

export const signupUser = (details) => authRequest('/auth/signup', details)
export const signupWithGoogle = (details) => authRequest('/auth/signup', { ...details, password: undefined, googleAuth: true })
export const loginUser = (credentials) => authRequest('/auth/login', credentials)

export const getProfile = () => async (dispatch, getState) => {
  const { token } = getState().auth
  dispatch({ type: AUTH_REQUEST })
  try {
    const data = await apiRequest('/auth/profile', { token })
    localStorage.setItem('user', JSON.stringify(data.user))
    dispatch({ type: AUTH_PROFILE, payload: data.user })
    return data.user
  } catch (error) {
    dispatch({ type: AUTH_FAILURE, payload: error.message })
    throw error
  }
}

export const updateProfile = (formData) => async (dispatch, getState) => {
  const { token } = getState().auth
  dispatch({ type: AUTH_REQUEST })
  try {
    const data = await apiRequest('/auth/profile', { token, body: formData, method: 'PUT' })
    const user = data.user
    localStorage.setItem('user', JSON.stringify(user))
    dispatch({ type: AUTH_PROFILE, payload: user })
    return user
  } catch (error) {
    dispatch({ type: AUTH_FAILURE, payload: error.message })
    throw error
  }
}

export const logoutUser = () => (dispatch) => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  dispatch({ type: AUTH_LOGOUT })
}
