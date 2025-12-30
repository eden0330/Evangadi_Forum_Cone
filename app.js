require("dotenv").config();
const express = require("express");
const app = express();
const port = 5500;

//dbConnection
const dbConnection = require("./db/dbConfig");

//userroutes middleware file
const userRoutes = require("./routes/userRoute");

//question route middleware file
const questionRoutes = require("./routes/questionRoute");

//answer route middleware file
const answerRoutes = require("./routes/answerRoute");
//authentication middleware file
const authMiddleware = require("./middleware/authMiddleware");
// const answeraiRoutes = require("./routes/aiAnswer");

//custome middleware to extrat json data (let communication bn be and fe)

app.use(express.json());

//user routes middleware
app.use("/api/user", userRoutes);

//questions routes middleware
app.use("/api/questions", authMiddleware, questionRoutes);

//answers routes middleware

app.use("/api/answers", authMiddleware, answerRoutes);

async function start() {
  try {
    const result = await dbConnection.execute("select 'test' ");
    app.listen(port);
    console.log("database connection established");
    console.log(`listenning on ${port}`);
  } catch (error) {
    console.log(error.message);
  }
}
start();
