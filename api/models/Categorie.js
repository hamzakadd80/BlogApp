const moongose =require("mongoose");

const CategorieSchema = new moongose.Schema(
    {
        name:{
            type:String,
            required:true,
            unique:true
        }
    },
    {timestamps:true}
)

module.exports = moongose.model("Categorie", CategorieSchema);