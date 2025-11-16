const jwt =require("jsonwebtoken");
const dotenv =require("dotenv");

dotenv.config();

const verifyToken = async (req,res,next)=>{
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; 

    if (!token) return res.status(401).json("token manquant");

    jwt.verify(token,process.env.ACCESS_SECRET,(err,user)=>{
        if(err) return res.status(403).json("Token invalid ou expire");

        req.user = user;
        next();
    })

}


module.exports = verifyToken;