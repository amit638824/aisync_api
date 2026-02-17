export const createResponse = (
  res,
  {
    statusCode = 200,
    success = true,
    message = "OK",
    data = null,
    error = false,
  }
) => {
  return res.json({
    success,
    code:statusCode,
    message,
    data,
    error,
  });
};
