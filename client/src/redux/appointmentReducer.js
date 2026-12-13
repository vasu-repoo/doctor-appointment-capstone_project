const APPOINTMENTS_REQUEST = 'appointments/request'
const APPOINTMENTS_SUCCESS = 'appointments/success'
const APPOINTMENTS_FAILURE = 'appointments/failure'
const APPOINTMENT_CREATED = 'appointments/created'

const initialState = { appointments: [], loading: false, error: null }

export default function appointmentReducer(state = initialState, action) {
  switch (action.type) {
    case APPOINTMENTS_REQUEST:
      return { ...state, loading: true, error: null }
    case APPOINTMENTS_SUCCESS:
      return { ...state, loading: false, appointments: action.payload, error: null }
    case APPOINTMENT_CREATED:
      return { ...state, loading: false, appointments: [action.payload, ...state.appointments], error: null }
    case APPOINTMENTS_FAILURE:
      return { ...state, loading: false, error: action.payload }
    default:
      return state
  }
}

export { APPOINTMENTS_FAILURE, APPOINTMENTS_REQUEST, APPOINTMENTS_SUCCESS, APPOINTMENT_CREATED }
