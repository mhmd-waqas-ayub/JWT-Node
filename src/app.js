require("dotenv").config();
console.log("ENV CHECK:", process.env.MONGO_URI);

const express = require("express");
const signupRoute = require("./routes/signup");
const loginRoute=require("./routes/login");

const userRoute=require("./routes/user");
const connectDb = require("./configuration/dbConfig");
const cors = require("cors");
const createAdminAccount=require("./scripts/admin");


const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

app.use("/user", signupRoute);
app.use("/auth",loginRoute);
app.use("/api",userRoute);

// connect DB
connectDb();
createAdminAccount();
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
