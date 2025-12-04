import axiosInstance from './axios'

export const productAPI = {
  // Get all products
  getProducts: async (params) => {
    const response = await axiosInstance.get('/products', { params })
    return response.data
  },

  // Get single product
  getProduct: async (id) => {
    const response = await axiosInstance.get(`/products/${id}`)
    return response.data
  },

  // Get product by slug
  getProductBySlug: async (slug) => {
    const response = await axiosInstance.get(`/products/slug/${slug}`)
    return response.data
  },

  // Get featured products
  getFeaturedProducts: async (limit = 8) => {
    const response = await axiosInstance.get('/products/featured', {
      params: { limit }
    })
    return response.data
  },

  // Get new arrivals
  getNewArrivals: async (limit = 8) => {
    const response = await axiosInstance.get('/products/new-arrivals', {
      params: { limit }
    })
    return response.data
  },

  // Get best selling
  getBestSelling: async (limit = 8) => {
    const response = await axiosInstance.get('/products/best-selling', {
      params: { limit }
    })
    return response.data
  },

  // Get related products
  getRelatedProducts: async (id, limit = 4) => {
    const response = await axiosInstance.get(`/products/${id}/related`, {
      params: { limit }
    })
    return response.data
  },

  // Create product (admin)
  createProduct: async (productData) => {
    const response = await axiosInstance.post('/products', productData)
    return response.data
  },

  // Update product (admin)
  updateProduct: async (id, productData) => {
    const response = await axiosInstance.put(`/products/${id}`, productData)
    return response.data
  },

  // Delete product (admin)
  deleteProduct: async (id) => {
    const response = await axiosInstance.delete(`/products/${id}`)
    return response.data
  },

  // Get product stats (admin)
  getProductStats: async () => {
    const response = await axiosInstance.get('/products/stats')
    return response.data
  },

  // Get low stock products (admin)
  getLowStockProducts: async () => {
    const response = await axiosInstance.get('/products/low-stock')
    return response.data
  },
}