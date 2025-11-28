import prompt from 'prompt';
import mainPrompt from './prompts/prompt-main.js';
import QRCodeGenerator from './services/qr-code/create.js';
import generatePassword from './services/password/create.js';

async function main(){
    prompt.get(mainPrompt, async (err, choose) => {
        if(choose.select == 1) await QRCodeGenerator();
        if(choose.select == 2) await generatePassword();
    });

    prompt.start();
}

main();