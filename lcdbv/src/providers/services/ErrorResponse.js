export class ApiError extends Error {
  constructor({ code, status, message, timestamp }) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
    this.timestamp = timestamp;
  }
}
