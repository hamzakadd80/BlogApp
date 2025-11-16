const Post = require("../models/Post");
const {generateImageUrl} =require("../upload");


exports.writePost = async (req,res) => {
    
    try{
        const newPost = new Post({
            username:req.user.username,
            title:req.body.title,
            desc:req.body.desc,
            photo:req.file ?req.file.path:null
        });
        const savePost = await newPost.save();
        res.status(200).json(savePost);
    }catch(err){
        res.status(500).json("error server");
        console.log(err);
    }
}


exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json("post not found");

    if (post.username === req.body.username) {
      const updatedPost = await Post.findByIdAndUpdate(
        req.params.id,
        { $set: req.body },
        { new: true, runValidators: true }
      );
      return res.status(200).json(updatedPost);
    } else {
      return res.status(403).json("you can only update your post");
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json("error server");
  }
};


exports.deletePost = async (req,res) =>{
    try{
        await Post.findByIdAndDelete(req.params.id);
        res.status(200).json("Post has been deleted...");
    }catch(err){
        res.status(500).json("error server");
        console.log(err);
    }
    
}

exports.getPost = async (req,res) =>{
    try{
        const post = await Post.findById(req.params.id);
        const post_image = generateImageUrl(post.photo);
        
        res.status(200).json({post,image_url:post_image})
    }catch(err){
        res.status(500).json("error server");
        console.log(err);
    }
}

exports.getAllPost = async (req,res) =>{
    const username= req.query.username;
    const catName =req.query.catego;
    
    try{
        let posts;
        if(username){
             posts = await Post.find({username});
        } else if(catName){
             posts = await Post.find({
                categorie:{
                    $in:[catName]
                }
            } )
        }else{
             posts =await Post.find();
        }
        const updatePosts =posts.map(post=>({
            ...post.toObject(),
            image_url:generateImageUrl(post.photo)
        }
        ))
        
        res.status(200).json(updatePosts);
    }catch(err){
        res.status(500).json("error server");
        console.log(err);
    }
}

