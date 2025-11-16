const User = require("../models/User");
const bcrypt =require("bcrypt");
const {generateImageUrl} =require("../upload");


//Update
exports.userUpdate = async (req, res) => {
  console.log("params.id:", req.params.id);
  console.log("body.id:", req.body.id);
  if (req.params.id.toString() === req.body.id.toString()) {
    try {
      const photo = req.file ?req.file.path:null;
      const data = {
        username:req.body.username,
        email:req.body.email,
        profile:photo
      }
      if(req.body.password){
        const salt=await bcrypt.genSalt(10);
        data.password =await bcrypt.hash(req.body.password,salt);
      }
      
      
      const user =await User.findByIdAndUpdate(
        req.params.id,
        data,
    {new:true})

      res.status(200).json({
        message: "Utilisateur mis à jour avec succès",
        user,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erreur serveur" });
    }
  } else {
    res.status(401).json({ error: "Vous pouvez seulement modifier votre propre compte" });
  }
};



//delete
exports.deleteUser = async (req,res) => {
    if (req.params.id === req.body.id) {
    try {
      await User.findByIdAndDelete(req.body.id);

      res.status(200).json({
        message: "success delete user"
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erreur serveur" });
    }
  } else {
    res.status(401).json({ error: "you can delete only your account" });
  }
}

//getUser
exports.getUser =async(req,res) =>{
  const user =req.user;
  try{
    
    const image_profile=generateImageUrl(user.profile)
    
    res.status(200).json({user,image_url:image_profile})
  }catch(err){
    res.status(500).json("Error server");
    console.log(err);
  }
}