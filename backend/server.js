const taskRoutes=require("./src/routes/taskRoutes")
const authRoutes=require("./src/routes/authRoutes")
const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const connectDB = require("./src/config/db")

dotenv.config()

connectDB()

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.json({ message: "Server Running" })
})

const PORT = process.env.PORT || 5000
app.use("/api/auth",authRoutes)
app.use("/api/tasks",taskRoutes)
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})