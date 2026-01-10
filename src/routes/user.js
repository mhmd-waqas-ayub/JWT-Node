const express=require("express");
const cors=require("cors");
const userController=require("../controllers/user");
const authMiddleware=require("../utils/authMiddleware");
const router=express.Router();
router.use(cors());
router.get
(
    "/users",
    authMiddleware.authenticateToken,
    authMiddleware.authorizeRole("admin"),
    userController.getUsers);
module.exports=router;