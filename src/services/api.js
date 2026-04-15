import axios from "axios"

const api = axios.create({
 baseURL: "http://localhost:5000/api"
})

api.interceptors.request.use((config) => {
 try {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null
  if (token) {
   config.headers = config.headers ?? {}
   config.headers.Authorization = `Bearer ${token}`
  }
 } catch {
  // ignore
 }
 return config
})

export default api