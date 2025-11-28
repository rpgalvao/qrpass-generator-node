import chalk from "chalk";
import qr from "qrcode-terminal";

async function qrcodeHandler(err, result) {
    // se houver algum erro, informa na tela e para a aplicação
    if (err) {
        console.log(chalk.red.bold("Application error"));
        return;
    }

    // define uma variável para saber se o tipo é pequena ou grande
    const isSmall = result.type == 2;
    console.log(chalk.blue.bold("QR Code gerado com sucesso!\n"));
    
    // função para gerar o qrcode
    qr.generate(result.link, {small: isSmall});
}

export default qrcodeHandler;