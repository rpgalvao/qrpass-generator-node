import prompt from "prompt";
import qrcodePrompt from "../../prompts/prompt-qrcode.js";
import qrcodeHandler from "./handler.js";

async function QRCodeGenerator(){
    // perguntar e gravar ao usuário o link e tipo de qrcode via prompt
    prompt.get(qrcodePrompt, qrcodeHandler);
}

export default QRCodeGenerator;