const { StatusCodes } = require("http-status-codes");
const jwt = require("jsonwebtoken");

async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ error: "Authentication invalid" });
  }

  const token = authHeader.split(" ")[1];
  //   console.log(authHeader);
  //   console.log(token);

  try {
    const { username, user_id } = jwt.verify(token, process.env.JWT_SECRET);
    // return res.status(StatusCodes.OK).json({ data });
    //to pass from middleware to check we call next()....
    req.user = { username, user_id };
    next();
  } catch (error) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ error: "Authentication invalid" });
  }
}
module.exports = authMiddleware;
