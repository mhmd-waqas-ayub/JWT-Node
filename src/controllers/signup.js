const userService = require("../services/signup");

async function createUser(req, res) {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json({
      user,
      message: "User created successfully"
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: error.message });
  }
}

module.exports = { createUser };



// const userService=require("../services/signup");

// async function createUser(req,resp) {
//     try{
//         const userData=req.body;
//         const user=await userService.createUser(userData);
//         resp.status(201).json({user:user,message:"User created successfully"});


//     }
//     catch(error){
//         console.log(error);
//         resp.status(400).json({message:error.message});

//     }
// }
// module.exports={createUser};