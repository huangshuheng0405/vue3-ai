export const getToken = () => localStorage.getItem('token')

export const getUserInfo = () => {
  const raw = localStorage.getItem('userInfo') ?? localStorage.getItem('userinfo')
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export const getUserType = () => getUserInfo()?.userType

export const clearAuth = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('userInfo')
  localStorage.removeItem('userinfo')
}

export const hasRole = (roles) => {
  if (!roles) return true
  const allowed = Array.isArray(roles) ? roles : [roles]
  if (allowed.length === 0) return true
  const userType = getUserType()
  return allowed.includes(userType)
}
