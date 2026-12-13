import { useState } from 'react'
import { FiLogOut, FiMenu, FiUser, FiUpload, FiX } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { getAssetUrl } from '../redux/api'
import { logoutUser, updateProfile } from '../redux/authActions'

export default function Sidebar({ onShowPatient, isPatientVisible }) {
  const [open, setOpen] = useState(true)
  const [error, setError] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector((state) => state.auth.user)

  const onAvatarChange = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const formData = new FormData()
    formData.append('avatar', file)
    setError('')
    try {
      await dispatch(updateProfile(formData))
    } catch (requestError) {
      setError(requestError.message)
    }
    event.target.value = ''
  }

  const logout = () => {
    dispatch(logoutUser())
    navigate('/login', { replace: true })
  }

  return (
    <aside className={`profile-sidebar${open ? '' : ' closed'}`}>
      <div className="sidebar-top">
        <button className="sidebar-toggle" type="button" aria-label={open ? 'Collapse profile sidebar' : 'Expand profile sidebar'} onClick={() => setOpen((value) => !value)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
      {open && (
        <>
          <div className="sidebar-profile">
            <div className="avatar-wrap">
              {user?.avatar ? (
                <img className="avatar" src={getAssetUrl(user.avatar)} alt={`${user.name}'s profile`} />
              ) : (
                <div className="avatar-placeholder" aria-label="Profile picture placeholder"><FiUser /></div>
              )}
              <label className="avatar-upload" aria-label="Upload profile picture">
                <FiUpload aria-hidden="true" />
                <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={onAvatarChange} />
              </label>
            </div>
            <h2>{user?.name || 'Patient'}</h2>
            <p>{user?.email}</p>
          </div>
          {error && <p className="inline-error" role="alert">{error}</p>}
          <nav className="sidebar-options" aria-label="Profile navigation">
            <button className={`sidebar-option${isPatientVisible ? ' active' : ''}`} type="button" onClick={onShowPatient}>
              <FiUser aria-hidden="true" /> Patient
            </button>
            <button className="sidebar-option logout" type="button" onClick={logout}>
              <FiLogOut aria-hidden="true" /> Logout
            </button>
          </nav>
        </>
      )}
    </aside>
  )
}
