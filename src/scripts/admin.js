const User=require("../models/user");
const bcrypt=require("bcrypt");
async function createAdminAccount() {
    try {
        const existedAdmin=await User.findOne({email:"admin123@gmail.com"});
        if(!existedAdmin){
            const newAdmin=await new User({
                name:"admin",
                email:"admin123@gmail.com",
                password: await bcrypt.hash("admin",10),
                role:"admin"
            })
            await newAdmin.save();
            console.log("Admin created successfully");
        }
        else{
            console.log("Admin already existed");
        }
        
    } catch (error) {
        console.error(error.message)
        
    }
    
}
module.exports=createAdminAccount;