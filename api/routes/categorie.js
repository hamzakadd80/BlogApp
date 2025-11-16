const categorie = require("../controllers/Cate");
const express =require("express");
const router =express.Router();

router.post("/",categorie.newCategori);

router.get("/",categorie.Categorie);

module.exports= router;