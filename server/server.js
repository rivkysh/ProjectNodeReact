require("dotenv").config()
const express = require("express")
const app = express()
const cors = require("cors")
const connectDB = require("./Config/connDB")
const corsOptions = require("./Config/corsOptiones")
const { default: mongoose } = require("mongoose")
const PORT = process.env.PORT || 2500
connectDB()
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))

app.use("/api/auth", require("./routes/authRout"))
app.use("/api/basket", require("./routes/basketRout"))
app.use("/api/products", require("./routes/productRout"))

mongoose.connection.once('open', () => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => console.log(`Server running on port
    ${PORT}`))
})
mongoose.connection.on('error', err => {
    console.log(err)
})
app.get('/', (req, res) => {
    res.send("TEST")
})

app.listen(PORT, () => {
    console.log(`server runinig on ${PORT}`)
})

