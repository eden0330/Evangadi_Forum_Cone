const dbConnection = require("../db/dbConfig");
const { StatusCodes } = require("http-status-codes");

async function create(req, res) {
  // res.send("create a question");
  const { title, description, user_id } = req.body;

  if (!title || !description || !user_id) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "please provide all required fields" });
  }
  try {
    await dbConnection.query(
      "insert into questiontable (title, description, user_id) values (?,?,?)",
      [title, description, user_id]
    );
    return res.status(StatusCodes.CREATED).json({ msg: "question created" });
  } catch (error) {
    console.log(error.message);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: "something went wrong, try again later" });
  }

  //to get all answer
}
async function getQuestion(req, res) {
  try {
    const [Rows] = await dbConnection.query(
      "select question_id, title, description, user_id, created_at from questiontable order by created_at desc"
    );

    return res.status(StatusCodes.OK).json({ questions: Rows });
  } catch (error) {
    console.log(error.message);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: "something went wrong, try again later" });
  }

  //to get question
}
async function oneQuestion(req, res) {
  const { question_id } = req.params;

  if (!question_id) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "question_id is required" });
  }
  try {
    const [Rows] = await dbConnection.query(
      "select question_id, title, description, user_id, created_at from questiontable where question_id = ?",
      [question_id]
    );

    if (Rows.length === 0) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ msg: "question not found" });
    }

    return res.status(StatusCodes.OK).json({ question: Rows[0] });
  } catch (error) {
    console.log(error.message);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: "something went wrong, try again later" });
  }
}

//to delete question
async function questionDel(req, res) {
  // res.send(`delete question ${req.params.question_id}`);

  const { question_id } = req.params;

  if (!question_id) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "question_id is required" });
  }
  try {
    const [result] = await dbConnection.query(
      "delete from questiontable where question_id = ?",
      [question_id]
    );

    if (result.affectedRows === 0) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ msg: "question not found" });
    }

    return res.status(StatusCodes.OK).json({ msg: "question deleted" });
  } catch (error) {
    console.log(error.message);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: "something went wrong, try again later" });
  }
}

module.exports = { create, getQuestion, oneQuestion, questionDel };
