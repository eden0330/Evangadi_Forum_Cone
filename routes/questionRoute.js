const express = require("express");
const router = express.Router();


//user controllers
const {
  create,
  getQuestion,
  oneQuestion,
  questionDel,
} = require("../controller/questionController");

//create a question route
router.post("/create", create);

//get all question
router.get(
  "/all-question",
  getQuestion
);
// getQuestion;
//get one question by id
router.get("/:question_id", oneQuestion);

//delete one question by id
router.delete("/:question_id", questionDel);

module.exports = router;
