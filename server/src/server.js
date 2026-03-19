import express from 'express'
import path from "path"

import authRoutes from "./routes/auth.route.js"
import messageRoutes from "./routes/message.route.js"
import { connectDB } from './lib/db.js'

const app = express()
const __dirname = path.resolve()

const PORT = process.env.PORT || 3000

app.use(express.json()) //para poder yusar la funcion req.body

app.use("/api/auth", authRoutes)
app.use("/api/messages", messageRoutes)

//codigo para despliegue
console.log(process.env.NODE_ENV)
if (process.env.NODE_ENV == "production") {
    app.use(express.static(path.join(__dirname, "../client/dist")))

    app.get("/{*any}", (req, res) => {
        res.sendFile(path.join(__dirname, "../client/dist"))
    })
}

app.post("/api/post", (req, res) => {
    res.send("post end point")
})

app.put("/api/put", (req, res) => {
    res.send("put endpoint")
})

app.delete("/api/delete", (req, res) => {
    res.send("delete end point")
})

//1
//app.listen(PORT, () => {
//    console.log("server is running on port: ", PORT)
//    connectDB()
//})

//2
connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port: ${PORT}`)
        })
    })
    .catch((err) => {
        console.error("Failed to connect to mongo db: ", err)
        process.exit(1)
    })

//app.listen(PORT, () => {
//    console.log("server is running on port: ", PORT)
//    connectDB()
//})

