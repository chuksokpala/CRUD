const express = require('express')
const Product = require('./models/product.model.js')
const productRoute = require('./routes/product.route.js')
const app = express()
const mongoose = require('mongoose')


//middleware
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

//routes
app.use("/api/products", productRoute);



app.get('/', (req, res) => {
    res.send("Hello Bro bro")
})



mongoose.connect("mongodb+srv://chuks:chuks123@testdb.fdzgw8v.mongodb.net/Node-API?appName=testdb")
    .then(() => {
        console.log("connected to the database")
        app.listen(3000, () => {
            console.log("server is running on port 3000")
        })
    })
    .catch((err) => {
        console.log("connection failed")
    })
