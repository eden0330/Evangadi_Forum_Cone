const dbConnection = require("../db/dbConfig");
const { StatusCodes } = require("http-status-codes");

async function answer(req, res) {
const { question_id, user_id, answer } = req.body;

  if (!question_id || !user_id || !answer) {
    return res.status(StatusCodes.BAD_REQUEST).json({ msg: "please provide question_id, user_id, and answer" });
  }

 try {
   const [qId] = await dbConnection.query(
     "select question_id from questiontable where question_id = ?",
     [question_id]
   );
   if (qId.length === 0) {
     return res
       .status(StatusCodes.NOT_FOUND)
       .json({ msg: "question not found" });
   }

   await dbConnection.query(
     "insert into answertable (question_id, user_id, answer) values (?,?,?)",
     [question_id, user_id, answer]
   );

   return res.status(StatusCodes.CREATED).json({ msg: "answer created" });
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
    .status(StatusCodes.NOT_FOUND)
    .json({ msg: "The requested question could not be found." });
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
     .json({ msg: "An unexpected error occurred." });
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
    return res.status(StatusCodes.NOT_FOUND).json({ msg: "answer not found" });
  }

  return res.status(StatusCodes.OK).json({ msg: "answer deleted" });
} catch (error) {
  console.log(error.message);
  return res
    .status(StatusCodes.INTERNAL_SERVER_ERROR)
    .json({ msg: "something went wrong, try again later" });
}
}


module.exports = { answer, questionGet, answerDel };



