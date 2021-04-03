const isEmailValid = function (email) {
    const regex = /[a-z0-9!#$%&'*+\/=?^_‘{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_‘{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;
    return regex.test(email);
}
const isPasswordValid = function(password) {
    return (/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/g).test(password)
}

export { isEmailValid, isPasswordValid }
