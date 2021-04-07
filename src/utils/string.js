const capitalize = function (string) {
    if (typeof string !== 'string') return ''
    return string.charAt(0).toUpperCase() + string.slice(1)
}
const createGroupTag = function (string) {
    return string.substring(0, 20).trim()
}

export { capitalize, createGroupTag }
