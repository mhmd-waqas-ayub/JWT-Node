// const jwt=require("jsonwebtoken");
// const secretKey=require("../configuration/jwtConfig");
// function authenticateToken(req,res,next){
//     const authHeader=req.header("Authorization");
//     if(!authHeader){
//         return res.status(401).json({message:"Unauthorized:Missing Token"});
//     }
//     const [bearer, token] =authHeader.split(" ");
//     if(bearer!==bearer||!token){
//         res.status(401).json({message:"Unauthorized:Invalid token format"});

//     }
//     jwt.verify(token,secretKey,(error,user)=>{
//         if(error){
//             res.status(403).json({message:"Forbidden:Invalid token"});
//         }
//         req.user=user;
//         next();
//     })
//     }
    
// module.exports={authenticateToken}; 
const jwt = require("jsonwebtoken");
const { secretKey } = require("../configuration/jwtConfig");

function authenticateToken(req, res, next) {
    const authHeader = req.header("Authorization");

    if (!authHeader) {
        return res.status(401).json({ message: "Unauthorized: Missing token" });
    }

    const [bearer, token] = authHeader.split(" ");

    if (bearer !== "Bearer" || !token) {
        return res.status(401).json({ message: "Unauthorized: Invalid token format" });
    }

    jwt.verify(token, secretKey, (error, user) => {
        if (error) {
            return res.status(403).json({ message: "Forbidden: Invalid token" });
        }

        req.user = user;
        next();
    });
}

function verifyToken(token){
  try {
    return jwt.verify(token,secretKey);

  } 
  catch (error) {
    return null;
    
  }
}
// function authorizeRole(role){
//   return(req,res,next)=>{
//     if(req.user.role!==role){
//       return res.status(403).json({message:"Acess Denied"})
//     };
//     next();
//   };
// }
function authorizeRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
}


module.exports = { 
  authenticateToken,
  verifyToken,
  authorizeRole 
};
