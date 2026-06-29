import { useNavigate } from "react-router-dom"
import { useState } from "react"
import api from "../services/api"

function Register() {
    const navigate = useNavigate()
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  const handleSubmit=async(e)=>{
    e.preventDefault()

    try{
      const res=await api.post("/auth/register",{
        name,
        email,
        password
      })

      navigate("/login")
      console.log(res.data)
    }catch(error){
      alert(error.response?.data?.message || "Error")
    }
  }

  return (
  <div className="auth-container">
    <div className="auth-card">
      <h2 className="title">Register</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <br /><br />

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
          Register
        </button>
      </form>
    </div>
  </div>
)
}

export default Register