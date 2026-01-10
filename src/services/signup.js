const User = require("../models/user");
const bcrypt = require("bcrypt");

async function createUser(userData) {
  const { name, email, password } = userData;

  const hashPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    name,
    email,
    password: hashPassword,
    role: "customer"
  });

  return await newUser.save();
}

module.exports = { createUser };



// const User=require("./models/user");
// const bcrypt=require('bcrypt');
// async function createUser(userData) {
//     const{name ,email ,password}=userData;
//     const hashPassword=await bcrypt.hash(password,10);
//     const createUser=new User({
//         name,
//         email,
//         hashPassword,
//         role:"customer"
//     });
//     const savedUser=await createUser.save();
//     return savedUser;
    
// };
// module.exports={createUser};