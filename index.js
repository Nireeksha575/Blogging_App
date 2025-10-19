const express=require("express");
const path=require("path");
const app=express();
const PORT=8000;
const userRoutes=require("./routes/user")
const blogRoutes=require("./routes/blog")
const mongoose=require("mongoose");
const cookieparser=require('cookie-parser');
const { checkForAuthenticationCookie } = require("./middlewares/authentication");
const Blog=require("./models/blog")

//connnect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/Blogify").then(()=>{
    console.log("MongoDB Connected..")
})

//middlewares
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cookieparser())
app.use(checkForAuthenticationCookie('token'))
app.use(express.static(path.resolve('./public')))

//set views
app.set("view engine","ejs");
app.set("views",path.resolve("./views"));


app.get("/",async (req,res)=>{
    const allBlogs=await Blog.find({});
     res.render("home",{
        user:req.user,  
        blogs:allBlogs,
     })
})
app.use("/user",userRoutes)
app.use("/blog",blogRoutes)


app.listen(PORT,()=>{
    console.log(`Server started at port:${PORT}`);
})