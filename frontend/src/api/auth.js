import axiosInstance from './axios'

export const authAPI = {
  // Register
  register: async (userData) => {
    const response = await axiosInstance.post('/auth/register', userData)
    return response.data
  },

  // Login
  login: async (credentials) => {
    const response = await axiosInstance.post('/auth/login', credentials)
    if (response.data.data?.token) {
      localStorage.setItem('token', response.data.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.data))
    }
    return response.data
  },

  // Get current user
  getMe: async () => {
    const response = await axiosInstance.get('/auth/me')
    return response.data
  },

  // Update profile
  updateProfile: async (userData) => {
    const response = await axiosInstance.put('/auth/update-profile', userData)
    return response.data
  },

  // Change password
  changePassword: async (passwordData) => {
    const response = await axiosInstance.put('/auth/change-password', passwordData)
    return response.data
  },

  // Forgot password
  forgotPassword: async (email) => {
    const response = await axiosInstance.post('/auth/forgot-password', { email })
    return response.data
  },

  // Reset password
  resetPassword: async (token, password) => {
    const response = await axiosInstance.put(`/auth/reset-password/${token}`, { password })
    return response.data
  },

  // Verify email
  verifyEmail: async (token) => {
    const response = await axiosInstance.get(`/auth/verify-email/${token}`)
    return response.data
  },

  // Logout
  logout: async () => {
    const response = await axiosInstance.post('/auth/logout')
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    return response.data
  },
}