const express = require("express");
const router = express.Router();


const {
  answer,
  questionGet,
  answerDel,
} = require("../controller/answerController");

//create an answer
router.post("/answer", answer);

//get answer for question
router.get("/question/:question_id", questionGet);

//delete answer
router.delete("/:answer_id", answerDel);

module.exports = router;
