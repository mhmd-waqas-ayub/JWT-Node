// const mongoose = require("mongoose");

// async function connectDb() {
//   try {
//     // await mongoose.connect("mongodb://localhost:27017/jwt_db");
//     await mongoose.connect(process.env.MONGO_URI);

//     console.log("MongoDB Connected");
//   } catch (err) {
//     console.error("MongoDB Connection Error:", err);
//   }
// }

// module.exports = connectDb;

const mongoose = require("mongoose");

async function connectDb() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("MongoDB Connection Error:", err);
  }
}
console.log("MONGO_URI =", process.env.MONGO_URI);


module.exports = connectDb;



// const mongoose = require('mongoose');

// mongoose.connect("mongodb://localhost:27017/jwt_db");

// mongoose.connection.on("connected", () => {
//     console.log("MongoDb Connected");
// });

// mongoose.connection.on("error", (err) => {
//     console.log(`MongoDb connection error: ${err}`);
// });

// module.exports = mongoose;
