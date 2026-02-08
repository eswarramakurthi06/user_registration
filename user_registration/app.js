require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const multer = require('multer')
const path = require('path')

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(express.static(path.join(__dirname, "public")))


mongoose.connect("mongodb://localhost:27017/devopscse")
  .then(() => console.log("MongoDB Atlas connected"))
  .catch((err) => console.log("MongoDB Atlas error:", err))

const loginSchema = new mongoose.Schema({
  user: String,
  pass: String
}, { versionKey: false })

const User = mongoose.model("csecrypt", loginSchema, "csecrypt")


app.post("/register", async (req, res) => {
  const { user, pass } = req.body
  try {
    const hash = await bcrypt.hash(pass, 10)
    await new User({ user, pass: hash }).save()
    res.send("User registered successfully")
  } catch {
    res.status(500).send("Registration failed")
  }
})


app.post("/login", async (req, res) => {
  const { user, pass } = req.body
  const u = await User.findOne({ user })
  if (!u) return res.send("Invalid user")

  const match = await bcrypt.compare(pass, u.pass)
  if (match) res.send("Login successful")
  else res.send("Invalid password")
})



app.listen(3000, () => {
  console.log("Server running on port 3000")
})
