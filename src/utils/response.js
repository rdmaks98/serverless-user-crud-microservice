export const success = (data, message = "Success", statusCode = 200) => ({
  statusCode,
  body: JSON.stringify({ success: true, message, data }),
});

export const failure = (message = "Internal Server Error", statusCode = 500) => ({
  statusCode,
  body: JSON.stringify({ success: false, message }),
});
