const express = require("express");
const app = express();
const dotenv =require("dotenv");
const mongoose =require("mongoose");
const verifytoken =require("./verifyToken");
const path = require("path");
const cookieParser =require("cookie-parser");

// Pour exposer le dossier uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use(cookieParser());
app.use(express.json());
dotenv.config();


mongoose.connect(process.env.MONGO_URL)
  .then(console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));


//Authentification
const authRoute = require("./routes/auth");
app.use("/api/auth",authRoute);


//User
const userRoute =require('./routes/user');
app.use("/api/user",verifytoken,userRoute);

//Post
const postRoute = require("./routes/post")
app.use("/api/posts",verifytoken,postRoute);

//Categorie
const CategorieRoute = require("./routes/categorie")
app.use("/api/categorie",verifytoken,CategorieRoute);


app.listen("5000",()=>{
    console.log("le sever a demare sur http://localhost:5000")
})