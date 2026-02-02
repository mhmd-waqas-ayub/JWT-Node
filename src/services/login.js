const User=require("../models/user");
const bcrypt=require("bcrypt");
const {generateToken}=require("../utils/jwtUtils");
const {verifyToken}=require("../utils/authMiddleware");
async function login(email,password) {
    try {
       const existingUser=await User.findOne({email});
       if(!existingUser){
        throw new Error("User not found ");
       }
       const isPasswordValid=await bcrypt.compare(
        password,
        existingUser.password
    );
       if(!isPasswordValid){
        throw new Error("Incorrect Password");
       }
       const token=generateToken(existingUser);
       return token;

    } catch (error) {
        console.log("Login Error:",error.message);
        throw new Error("Invalid Credentials")
        
    }
}
//  async function refreshToken(oldToken){
//     try {
//         const decodeToken=verifyToken(oldToken);
//         const user=User.findById(decodeToken._id);
//         if(!user){
//             throw new error("User not found");

//         };
//         const newToken= generateToken(user);
//         return newToken;
        
//     } catch (error) {
//         throw new error("Invalid Token")
        
//     }
//  }
// async function refreshToken(oldToken) {
//   try {
//     // Verify old token
//     const decoded = verifyToken(oldToken);
//     if (!decoded) {
//       throw new Error("Invalid token");
//     }

//     // Find user
//     const user = await User.findById(decoded.id);
//     if (!user) {
//       throw new Error("User not found");
//     }

//     // Generate new token
//     const newToken = generateToken(user);
//     return newToken;

//   } catch (error) {
//     console.log("Refresh Token Error:", error.message);
//     throw new Error("Invalid Token");
//   }
// }
async function refreshToken(oldToken) {
  try {
    // Verify old token
    const decoded = verifyToken(oldToken);
    if (!decoded) {
      throw new Error("Invalid token");
    }

    // Find user using decoded.id (NOT _id)
    const user = await User.findById(decoded.id);
    if (!user) {
      throw new Error("User not found");
    }

    // Generate new token
    const newToken = generateToken(user);
    return newToken;

  } catch (error) {
    console.log("Refresh Token Error:", error.message);
    throw new Error("Invalid Token");
  }
}


module.exports={login,
    refreshToken
};