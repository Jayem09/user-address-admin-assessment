const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Request failed with status ${response.status}`)
  }

  return response.json()
}

export function listUsers() {
  return request('/users')
}

export function getUser(userId) {
  return request(`/users/${userId}`)
}

export function updateUserProfile(userId, profile) {
  return request(`/users/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(profile),
  })
}

export function createAddress(userId, address) {
  return request(`/users/${userId}/addresses`, {
    method: 'POST',
    body: JSON.stringify(address),
  })
}

export function updateAddress(userId, addressId, address) {
  return request(`/users/${userId}/addresses/${addressId}`, {
    method: 'PUT',
    body: JSON.stringify(address),
  })
}

export function deleteAddress(userId, addressId) {
  return request(`/users/${userId}/addresses/${addressId}`, {
    method: 'DELETE',
  })
}
