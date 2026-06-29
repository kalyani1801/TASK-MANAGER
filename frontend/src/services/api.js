import axios from "axios"

const api = axios.create({
  baseURL: "https://task-manager-backend-gxdv.onrender.com/api"
})

export default api