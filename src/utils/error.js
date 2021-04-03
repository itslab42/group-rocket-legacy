import errors from "@config/errors";

const getErrorByCode = function (code) {
    if(!["INVALID_EMAIL", "INVALID_PASSWORD", "FIREBASE_AUTH_ERROR"].includes(code)) return;
    const foundError = this.errors.find(error => error.code === code);
    return foundError ? foundError.message : "";
}
const getFirebaseErrorMessage = function (error) {
    let errors = {
        "auth/invalid-email": errors.INVALID_EMAIL,
        "auth/user-disabled": errors.USER_DISABLED,
        "auth/user-not-found": errors.USER_NOT_FOUND,
        "auth/wrong-password": errors.WRONG_PASSWORD,
        "auth/email-already-in-use": errors.EMAIL_ALREADY_IN_USE
    }
    return errors[error.code] ? errors[error.code] : errors.UNKNOWN_ERROR
}

export { getErrorByCode, getFirebaseErrorMessage }
