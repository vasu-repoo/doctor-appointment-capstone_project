export const AUTH_REQUEST = 'auth/request'
export const AUTH_SUCCESS = 'auth/success'
export const AUTH_FAILURE = 'auth/failure'
export const AUTH_PROFILE = 'auth/profile'
export const AUTH_LOGOUT = 'auth/logout'

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null')
  } catch {
    localStorage.removeItem('user')
    return null
  }
}

const initialState = {
  user: getStoredUser(),
  token: localStorage.getItem('token') || '',
  loading: false,
  error: null,
}

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case AUTH_REQUEST:
      return { ...state, loading: true, error: null }
    case AUTH_SUCCESS:
      return { ...state, loading: false, error: null, user: action.payload.user, token: action.payload.token }
    case AUTH_PROFILE:
      return { ...state, loading: false, error: null, user: action.payload }
    case AUTH_FAILURE:
      return { ...state, loading: false, error: action.payload }
    case AUTH_LOGOUT:
      return { ...state, user: null, token: '', loading: false, error: null }
    default:
      return state
  }
}
