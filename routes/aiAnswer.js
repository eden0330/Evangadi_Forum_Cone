const express = require("express");
const router = express.Router();

const {
  answer,
  questionGet,
  answerDel,
} = require("../controller/answerController");

//create an answer
router.post("/answer", answer);

router.post("/aianswer", answer);

//get answer for question
router.get("/question/:question_id", questionGet);

//delete answer
router.delete("/:answer_id", answerDel);

module.exports = router;

// const express = require("express");
// const router = express.Router();
// const getAIAnswer = require("../chatGbtServices/chatGbtServices");

// router.post("/answer", async (req, res) => {
//   console.log("AI route hit", req.body);

//   try {
//     const { question } = req.body;

//     if (!question) {
//       return res.status(400).json({ error: "question is required" });
//     }

//     const answer = await getAIAnswer(question);

//     res.json({
//       question,
//       answer,
//     });
//   } catch (err) {
//     console.log("OpenAI error:", err);
//     res.status(500).json({ error: err.message });
//   }
// });

// module.exports = router;
