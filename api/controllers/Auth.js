const User = require("../models/User");
const bcrypt =require("bcrypt");
const jwt =require("jsonwebtoken");
 

const generateAccessToken = (user)=>{
    return  jwt.sign(user,process.env.ACCESS_SECRET,{expiresIn:"15m"});
}
const generateRefreshToken = (user)=>{
    return jwt.sign(user,process.env.REFRESH_SECRET,{expiresIn:"7d"})
}

exports.registeUser = async (req,res) =>{
    try{
        const salt = await bcrypt.genSalt(10);
        const hashedPass = await bcrypt.hash(req.body.password, salt);

        const newUser = new User({
            username: req.body.username,
            email: req.body.email,
            password: hashedPass,
        })

        const user = await newUser.save();
        res.status(200).json(user);
    }catch(err){
        res.status(500).json(err);
        console.log("erreur:",err)
    }
}

exports.loginUser = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(400).json("Wrong Credentials!");
    

    const validPassword = await bcrypt.compare(req.body.password, user.password);
    if (!validPassword) return res.status(400).json("Wrong Credentials!");

    const { password, ...others } = user._doc;

    //genere un access token
    const token =  generateAccessToken(others);
    
    //generer un refresh token
    const refreshToken = generateRefreshToken(others);

    res.cookie("refreshToken",refreshToken,{
        httpOnly:true,
        secure:true,
        sameSite:"strict",
        path:"/auth/refresh",
    })
    

    return res.status(200).json({
        message: "Login successful",
        user:others,
        token:token
    });
    // 

  } catch (err) {
    console.error(err);
    return res.status(500).json("Server error");
  }
};

exports.refreshToken = (req,res)=>{

    const token = req.cookies.refreshToken;

    if(!token) {
        return res.status(403).json("refresh Token manqunat");
    }

    jwt.verify(token,process.env.REFRESH_SECRET,(err,user)=>{
        if(err) return res.status(401).json("refresh Token invalide");

        const newAccessToken = generateAccessToken(user);

        res.json({token:newAccessToken});
    })
}

exports.Logout = (req, res) => {
    res.clearCookie("refreshToken", { path: "/auth/refresh" });
    return res.status(200).json("Déconnecté !");
};
