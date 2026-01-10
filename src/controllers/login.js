const authService=require("../services/login");
async function login(req,resp) {
    try {
        const {email,password}=req.body;
        const token=await authService.login(email,password);
        resp.status(200).json({token:token});
        
    } catch (error) {
        resp.status(401).json({message:"Invalid Credentials"})
        
    }
    
}
async function refreshToken(req,resp) {
    try {
        const {token}=req.body;
        const newToken=await authService.refreshToken(token);
        resp.status(200).json({newToken:newToken});
        
    } catch (error) {
        resp.status(401).json({message:"Invalid Token"})
        
    }
    
}
module.exports={login,
    refreshToken
};