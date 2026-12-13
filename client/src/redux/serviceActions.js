import { apiRequest } from './api'
import { SERVICES_FAILURE, SERVICES_REQUEST, SERVICES_SUCCESS } from './serviceReducer'

export const fetchServices = () => async (dispatch) => {
  dispatch({ type: SERVICES_REQUEST })
  try {
    const data = await apiRequest('/services')
    dispatch({ type: SERVICES_SUCCESS, payload: data.services })
    return data.services
  } catch (error) {
    dispatch({ type: SERVICES_FAILURE, payload: error.message })
    throw error
  }
}
