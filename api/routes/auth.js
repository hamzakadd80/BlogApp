const express = require("express");
const router = express.Router();
const auth =require("../controllers/Auth");

router.post("/register",auth.registeUser);

router.post("/login",auth.loginUser);

router.post("/refresh",auth.refreshToken);

router.post("/logout",auth.Logout);

module.exports = router;