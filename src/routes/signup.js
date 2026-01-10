const express = require("express");
const { createUser } = require("../controllers/signup");

const router = express.Router();

router.post("/signup", createUser);

module.exports = router;



// const express=require('express');
// const signupController=require("../controllers/signup");
// const router=express.Router();
// router.post("/register",signupController.createUser);
// module.exports=router;