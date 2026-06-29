import { useNavigate } from "react-router-dom"
import { useState } from "react"
import api from "../services/api"

function Login() {
    const navigate = useNavigate()
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  const handleSubmit=async(e)=>{
    e.preventDefault()

    try{
      const res=await api.post("/auth/login",{
        email,
        password
      })

      localStorage.setItem("token",res.data.token)

      navigate("/dashboard")
    }catch(error){
      alert(error.response?.data?.message || "Error")
    }
  }

  return (
  <div className="auth-container">
    <div className="auth-card">
      <h2 className="title">Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <br /><br />

        <button
          type="submit"
          className="primary-btn"
        >
          Login
        </button>
      </form>
    </div>
  </div>
)
}

export default Login