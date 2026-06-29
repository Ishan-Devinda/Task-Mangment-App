// Standard success-response shape so the frontend always gets the same envelope:
// { success: true, message: "...", data: {...} }

const sendResponse = (
  res,
  statusCode = 200,
  message = "Success",
  data = null,
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

module.exports = sendResponse;
