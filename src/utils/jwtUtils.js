// const jwt=require("jsonwebtoken");
// const {secretKey}=require("../configuration/jwtConfig");
// function generateToken(user){
//     const payload={
//         id:user._id,
//         email:user.email,
//         role:user.role
//     }
//     return jwt.sign(payload,secretKey,{expiresIn:"1hr"});
// }
// module.exports={generateToken};
const jwt = require("jsonwebtoken");
const { secretKey } = require("../configuration/jwtConfig");
function generateToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    secretKey,
    { expiresIn: "1h" }
  );
}


// function generateToken(user) {
//     const payload = {
//         id: user._id,
//         email: user.email,
//         role: user.role
//     };

//     return jwt.sign(payload, secretKey, { expiresIn: "1h" });
// }

module.exports = { generateToken };
