import chalk from "chalk";
import passwordHandler from "./handler.js";

async function generatePassword(){
    console.log(chalk.cyan.bold("Password:"));
    const password = await passwordHandler();
    console.log(password);
}

export default generatePassword;