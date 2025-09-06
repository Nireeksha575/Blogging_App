const express=require("express");
const path=require("path");
const app=express();
const PORT=8000;
const userRoutes=require("./routes/user")
const mongoose=require("mongoose");

//connnect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/Blogify").then(()=>{
    console.log("MongoDB Connected..")
})
//middlewares
app.use(express.json())
app.use(express.urlencoded({extended:false}))


//set views
app.set("view engine","ejs");
app.set("views",path.resolve("./views"));


app.get("/",(req,res)=>{
     res.render("home")
})
app.use("/user",userRoutes)


app.listen(PORT,()=>{
    console.log(`Server started at port:${PORT}`);
})