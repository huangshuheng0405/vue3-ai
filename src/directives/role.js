import { getUserType } from '@/utils/auth'

const normalizeRoles = (value) => {
  if (value == null) return null
  return Array.isArray(value) ? value : [value]
}

const applyVisibility = (el, binding) => {
  const roles = normalizeRoles(binding.value)
  if (!roles || roles.length === 0) {
    el.style.display = el.dataset.__roleDisplay ?? ''
    return
  }

  const userType = getUserType()
  const allowed = roles.includes(userType)

  if (el.dataset.__roleDisplay == null) {
    el.dataset.__roleDisplay = el.style.display ?? ''
  }

  el.style.display = allowed ? el.dataset.__roleDisplay : 'none'
}

export default {
  mounted(el, binding) {
    applyVisibility(el, binding)
  },
  updated(el, binding) {
    applyVisibility(el, binding)
  },
}
