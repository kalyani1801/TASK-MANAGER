import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="title">Task Manager</h1>

        <div className="home-buttons">
          <Link to="/register">
            <button className="primary-btn">
              Register
            </button>
          </Link>

          <Link to="/login">
            <button className="primary-btn">
              Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home