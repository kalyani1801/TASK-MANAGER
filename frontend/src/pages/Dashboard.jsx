import { useEffect,useState } from "react"
import api from "../services/api"

function Dashboard() {
  const [title,setTitle]=useState("")
  const [description,setDescription]=useState("")
  const [priority,setPriority]=useState("Low")
  const [tasks,setTasks]=useState([])
  const [search,setSearch]=useState("")

  const fetchTasks=async()=>{
    try{
      const token=localStorage.getItem("token")

      const res=await api.get("/tasks",{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })

      setTasks(res.data)
    }catch(error){
      console.log(error)
    }
  }

  const deleteTask=async(id)=>{
    try{
      const token=localStorage.getItem("token")

      await api.delete(`/tasks/${id}`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })

      fetchTasks()
    }catch(error){
      console.log(error)
    }
  }

  const toggleComplete=async(task)=>{
    try{
      const token=localStorage.getItem("token")

      await api.put(
        `/tasks/${task._id}`,
        {
          completed:!task.completed
        },
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      )

      fetchTasks()
    }catch(error){
      console.log(error)
    }
  }

  useEffect(()=>{
    fetchTasks()
  },[])

  const addTask=async(e)=>{
    e.preventDefault()

    try{
      const token=localStorage.getItem("token")

      await api.post(
        "/tasks",
        {
          title,
          description,
          priority
        },
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      )

      setTitle("")
      setDescription("")
      setPriority("Low")

      fetchTasks()
    }catch(error){
      alert("Error Adding Task")
    }
  }

  const totalTasks=tasks.length
  const completedTasks=tasks.filter(task=>task.completed).length
  const pendingTasks=tasks.filter(task=>!task.completed).length
  const filteredTasks=tasks.filter(task=>
  task.title.toLowerCase().includes(search.toLowerCase())
)

  return (
  <div className="container">

    <div className="welcome-banner">
      <h2>Welcome to Task Manager</h2>
      <p>Organize your work and track your progress.</p>
    </div>

    <div className="topbar">
      <div>
        <h1>Task Manager Dashboard</h1>
        <p style={{ color: "white" }}>
          Manage your daily tasks efficiently
        </p>
      </div>

      <button
        className="logout-btn"
        onClick={() => {
          localStorage.removeItem("token")
          window.location.replace("/")
        }}
      >
        Logout
      </button>
    </div>

    <div className="stats">

      <div className="stat-card">
        <h3>Total Tasks</h3>
        <h2>{totalTasks}</h2>
      </div>

      <div className="stat-card">
        <h3>Completed</h3>
        <h2>{completedTasks}</h2>
      </div>

      <div className="stat-card">
        <h3>Pending</h3>
        <h2>{pendingTasks}</h2>
      </div>

    </div>

    <div className="dashboard-grid">

      <div className="card">

        <h2>Add New Task</h2>

        <form onSubmit={addTask}>

          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button
            type="submit"
            className="primary-btn"
          >
            Add Task
          </button>

        </form>

      </div>

      <div className="card">

        <div className="task-header">

          <h2>My Tasks</h2>

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-box"
          />

        </div>

        {filteredTasks.map(task => (

          <div
            key={task._id}
            className="task-card"
          >

            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>
              <strong>Priority:</strong>{" "}
              <span
                style={{
                  color:
                    task.priority === "High"
                      ? "red"
                      : task.priority === "Medium"
                      ? "orange"
                      : "green",
                  fontWeight: "bold"
                }}
              >
                {task.priority}
              </span>
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span
                style={{
                  color: task.completed ? "green" : "orange",
                  fontWeight: "bold"
                }}
              >
                {task.completed
                  ? "Completed"
                  : "Pending"}
              </span>
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "10px"
              }}
            >

              <button
                className="complete-btn"
                onClick={() => toggleComplete(task)}
              >
                {task.completed
                  ? "Mark Pending"
                  : "Mark Complete"}
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  </div>
)
}

export default Dashboard