const moongose =require("mongoose");

const PostSchema = new moongose.Schema(
    {
        title:{
            type:String,
            required:true,
            unique:true
        },
        desc:{
            type:String,
            required:true,

        },
        username:{
            type:String,
            required:true,
            
        },
        photo:{
            type:String,
            default:"",
        },
        categorie:{
            type:Array,
            required:false,
        }
    },
    {timestamps:true}
)

module.exports = moongose.model("Post", PostSchema);