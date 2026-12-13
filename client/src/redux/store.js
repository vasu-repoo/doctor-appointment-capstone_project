import { applyMiddleware, combineReducers, createStore } from 'redux'
import { thunk } from 'redux-thunk'
import authReducer from './authReducer'
import appointmentReducer from './appointmentReducer'
import serviceReducer from './serviceReducer'

export const rootReducer = combineReducers({
  auth: authReducer,
  appointments: appointmentReducer,
  services: serviceReducer,
})

export function createAppStore(preloadedState) {
  return createStore(rootReducer, preloadedState, applyMiddleware(thunk))
}

const store = createAppStore()
export default store
