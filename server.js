const express = require("express");
const routes = require("./routes/userRoutes");
const connectDB = require("./db/auth");



const app = express();

const PATH = 3000;

app.use(express());

app.use("/user", routes);

connectDB();

app.get("/" , (req , res) =>{
    res.send("server is running");
})

app.listen(PATH , () =>{
    console.log(`server is running port ${PATH}`);
    
})