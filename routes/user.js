const {Router}=require("express");
const router=Router();
const user=require("../models/user")
router.get("/signin",(req,res)=>{
    return res.render("signin")
})
router.get("/signup",(req,res)=>{
    return res.render("signup")
})

router.post('/signin',async (req,res)=>{
    const {email,password}=req.body;
    const User=await user.matchPassword(email,password);
    // console.log("user",User._doc)
    res.redirect('/');
})

router.post("/signup",async(req,res)=>{
    const {fullName,email,password}=req.body;
    await user.create({
        fullName,
        email,
        password,
    });
    return res.redirect("/");
})











module.exports=router;
