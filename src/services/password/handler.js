import permittedCharacters from "./permitted-chars.js";

async function passwordHandler() {
    let characters = await permittedCharacters();
    let password = "";
    const passwordLength = process.env.PASSWORD_LENGTH;

    for (let i = 0; i < passwordLength; i++) {
        let index = Math.floor(Math.random() * characters.length);
        password += characters[index];
    }

    return password;
}

export default passwordHandler;