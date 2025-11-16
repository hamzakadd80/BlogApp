const Categorie =require('../models/Categorie');


exports.newCategori = async (req,res) =>{
    const newcat= new Categorie(req.body);
    try{
        
        const cate = newcat.save();
        res.status(200).json("Categorie has been creeted...",cate);
    }catch(err){
        res.status(500).json("error server");
        console.log(err)
    }
}

exports.Categorie = async (req,res) =>{
    
    try{
        
        const cate = await Categorie.find();
        res.status(200).json(cate);
    }catch(err){
        res.status(500).json("error server");
        console.log(err)
    }
}