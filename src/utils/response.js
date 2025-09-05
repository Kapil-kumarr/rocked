class ApiResponse {
  static success(statusCode, message, data) {
    return {
      status: "success",
      statusCode,
      message,
      data,
    };
  }

  static error(statusCode, message, error = []) {
    return {
      status: "error",
      statusCode,
      message,
      error,
    };
  }
}
module.exports = ApiResponse;
