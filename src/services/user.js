// const User=require("../models/user");
// async function getUser () {
//     const users=await User.find({});
//     return users;
// }
// module.exports={ getUser };
const User = require("../models/user");

async function getUsers() {
   return await User.find({}, "-password");

    // return await User.find({});
}

module.exports = { getUsers };
