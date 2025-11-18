import axios from 'axios'
import TokenService from './TokenService'


const api = axios.create({
  baseURL: '',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = TokenService.getToken();
  if(token){
    config.headers.Authorization = `Bearer ${token}`
  }
  return config;
},
(error)=> Promise.reject(error))

export default api
