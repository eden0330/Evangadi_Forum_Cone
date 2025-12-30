const dbConnection = require("../db/dbConfig");
const { StatusCodes } = require("http-status-codes");
const { generateAnswer } = require("../chatGbtServices/chatGbtServices");

async function answerController(req, res) {
  const { question_id } = req.body;

  if (!question_id) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "question_id is required" });
  }

  const user_id = req.user && req.user.user_id;

  if (!user_id) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: "Authentication invalid" });
  }

  try {
    const [qRows] = await dbConnection.query(
      "select question_id, title, description from questiontable where question_id = ?",
      [question_id]
    );

    if (qRows.length === 0) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ msg: "question not found" });
    }

    const q = qRows[0];
    const promptText = `Title: ${q.title}\nQuestion: ${q.description}`;

    const aiAnswerText = await generateAnswer(promptText);

    await dbConnection.query(
      "insert into answertable (question_id, user_id, answer) values (?,?,?)",
      [question_id, user_id, aiAnswerText]
    );

    return res.status(StatusCodes.CREATED).json({
      msg: "ai answer created",
      question_id,
      user_id,
      answer: aiAnswerText,
    });
  } catch (error) {
    console.log(error.message);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: "something went wrong, try again later" });
  }

}

 async function questionGet(req, res) {
   // res.send(`get answers for question ${req.params.question_id}`);

   const { question_id } = req.params;

   if (!question_id) {
     return res
       .status(StatusCodes.BAD_REQUEST)
       .json({ msg: "question_id is required" });
   }
   try {
     const [rows] = await dbConnection.query(
       "select answer_id, answer, user_id, question_id, created_at from answertable where question_id = ? order by created_at desc",
       [question_id]
     );

     return res.status(StatusCodes.OK).json({ answers: rows });
   } catch (error) {
     console.log(error.message);
     return res
       .status(StatusCodes.INTERNAL_SERVER_ERROR)
       .json({ msg: "something went wrong, try again later" });
   }
 }

 async function answerDel(req, res) {
   // res.send(`delete answer ${req.params.answer_id}`);
   const { answer_id } = req.params;

   if (!answer_id) {
     return res
       .status(StatusCodes.BAD_REQUEST)
       .json({ msg: "answer_id is required" });
   }
   try {
     const [result] = await dbConnection.query(
       "delete from answertable where answer_id = ?",
       [answer_id]
     );

     if (result.affectedRows === 0) {
       return res
         .status(StatusCodes.NOT_FOUND)
         .json({ msg: "answer not found" });
     }

     return res.status(StatusCodes.OK).json({ msg: "answer deleted" });
   } catch (error) {
     console.log(error.message);
     return res
       .status(StatusCodes.INTERNAL_SERVER_ERROR)
       .json({ msg: "something went wrong, try again later" });
   }
 }

module.exports = { answerController, answerDel, questionGet };
