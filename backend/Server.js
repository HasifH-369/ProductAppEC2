const express = require('express')
const app = express()
const cors = require('cors')
app.use(cors())
require('dotenv').config()
const connectDB = require('./db/connection')
const productRoute = require('./Routes/productRoutes')
const userRoute = require('./Routes/userRoutes')
const morgan = require('morgan')
const jwt = require('jsonwebtoken')
connectDB()

app.use(morgan('dev'))

app.use('/product',productRoute)
app.use('/user',userRoute)
app.listen(process.env.PORT,()=>{
    console.log(`App is listening on port ${process.env.PORT}`)
})