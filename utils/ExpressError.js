class ExpressError extends Error{
    constructor(statusCode, message) {
        super();
        this.statusCode = statusCode;
        this.message = message || "something went wrong";

    }
}
module.exports = ExpressError;