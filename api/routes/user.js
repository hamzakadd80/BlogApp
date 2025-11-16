const express = require("express");
const router = express.Router();
const user =require("../controllers/User");
const {upload}=require("../upload")

router.put("/update/:id",upload.single("image"),user.userUpdate);

router.delete("/delete/:id",user.deleteUser);

router.get("/userid",user.getUser);

module.exports = router;