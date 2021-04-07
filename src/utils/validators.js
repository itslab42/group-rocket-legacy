const isEmailValid = function (email) {
    const regex = /[a-z0-9!#$%&'*+\/=?^_‘{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_‘{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;
    return regex.test(email);
}
const isFieldNameInvalid = function (field) {
    return (["firstName", "lastName", "name", "email", "phone", "address1", "city", "state", "postalCode", "website", "tags", "source", "customField", "gender", null, ""].includes(field))
}
const isPasswordValid = function(password) {
    return (/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/g).test(password)
}

export { isEmailValid, isFieldNameInvalid, isPasswordValid }
