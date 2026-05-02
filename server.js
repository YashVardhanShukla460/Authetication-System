//Authetication System (student Portal)
//Implement authetication using Express , MongoDb , JWT and bcrypt
//.POST/registerUser: Register a new user with a hashed password
//.POST/login:Authenticatoin user and return JWT token
//.GET/profile:Protected route to return user profile data
//.POST/logout:ivalidate JWT(optional,can be handled on slient side)

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());

const authRoutes = require("./routes/auth");
app.use("/api",authRoutes);

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("Connected to MongoDB");
}).catch(err => console.log(err));

app.listen(3000 , ()=>{
    console.log("Server running on port 3000");
});