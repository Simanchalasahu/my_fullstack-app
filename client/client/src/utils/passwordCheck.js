export default function checkPassword(password, setPwdCheck) {
    let cap = false;
    let small = false;
    let digit = false;
    let specialChar = false;
    if (password.length < 8) {
        setPwdCheck(false)
        return false
    };
    for (let i = 0; i < password.length; i++) {
        if (password[i] >= "A" && password[i] <= "Z") {
            cap = true
        }
        else if (password[i] >= "a" && password[i] <= "z") {
            small = true
        }
        else if (password[i] >= "0" && password[i] <= "9") {
            digit = true
        }
        else {
            specialChar = true
        }
    }
    return cap && small && digit && specialChar ? setPwdCheck(true) : setPwdCheck(false)
}
// console.log(checkPassword("Sima1"))
