const multer =require("multer");

const storage = multer.diskStorage({
    destination: (req,file,cb)=>{
        cb(null,"uploads/");
    },

    filename: (req,file,cb) =>{
        const uniqueSuffix = Date.now() + "-" + file.originalname;
        cb(null, uniqueSuffix);
    }
})

//Ici, tu dis à Multer d’utiliser la configuration storage que tu viens de créer.
const upload = multer({storage:storage});

// Fonction pour générer l'URL complète de l'image
const generateImageUrl = (path) => {
  return path ? `http://localhost:5000/${path.replace(/\\/g, "/")}` : null;
};

module.exports = {upload,generateImageUrl};
