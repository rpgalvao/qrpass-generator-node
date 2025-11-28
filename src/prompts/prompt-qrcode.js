import chalk from "chalk";

// criar a inicialização do prompt com as interações do usuário
const qrcodePrompt = [
    {
        name: "link",
        description: chalk.yellow.bold("Informe o link desejado para a geração do QR Code:")
    },
    {
        name: "type",
        description: chalk.yellow.bold("Escolha entre os tipos de QR Code: 1 - Imagem ou 2 - Terminal:"),
        pattern: /^[1-2]+$/,
        message: chalk.red.italic("Escolha apenas entre as opções 1 e 2"),
        require: true
    }
];

export default qrcodePrompt;