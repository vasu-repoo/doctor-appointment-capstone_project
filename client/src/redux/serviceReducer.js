const SERVICES_REQUEST = 'services/request'
const SERVICES_SUCCESS = 'services/success'
const SERVICES_FAILURE = 'services/failure'

const initialState = { services: [], loading: false, error: null }

export default function serviceReducer(state = initialState, action) {
  switch (action.type) {
    case SERVICES_REQUEST:
      return { ...state, loading: true, error: null }
    case SERVICES_SUCCESS:
      return { ...state, loading: false, services: action.payload, error: null }
    case SERVICES_FAILURE:
      return { ...state, loading: false, error: action.payload }
    default:
      return state
  }
}

export { SERVICES_FAILURE, SERVICES_REQUEST, SERVICES_SUCCESS }
