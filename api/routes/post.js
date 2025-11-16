const post = require("../controllers/Post");
const express =require("express");
const router =express.Router();
const {upload} =require("../upload");


router.post("/newpost",upload.single("image"),post.writePost);

router.put("/update/:id",post.updatePost);

router.delete("/delete/:id",post.deletePost);

router.get("/:id",post.getPost);

router.get("/",post.getAllPost);

module.exports= router;