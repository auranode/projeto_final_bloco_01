import readlinesync = require("readline-sync");
import { Conta } from './src/model/Conta'

export function main() {

    let opcao: number;

    while(true) {

    console.log("*****************************************************");
        console.log("                                                     ");
        console.log("          ✩░▒▓▆▅▃▂▁𝐃𝐄𝐕 𝐅𝐋𝐈𝐗▁▂▃▅▆▓▒░✩         ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Criar Conta                          ");
        console.log("            2 - Adicionar Filmes                     ");
        console.log("            3 - Atualizar Dados                      ");
        console.log("            4 - Baixar Filme                         ");
        console.log("            5 - Apagar Conta                         ");
        console.log("            6 - Enviar Fatura                        ");
        console.log("            7 - Mostrar Minha Lista                  ");
        console.log("            8 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
    
        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 8) {
            console.log("\nTchau! Volte sempre.")
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\n Criar conta\n\n");

                break;
            case 2:
                console.log("\n\n Adicionar Filmes\n\n");

                break;
            case 3:
                console.log("\n\n Atualizar Dados\n\n");

                break;
            case 4:
                console.log("\n\n Baixar Filme\n\n");

                break;
            case 5:
                console.log("\n\n Apagar Conta \n\n");

                break;
            case 6:
                console.log("\n\n Enviar Fatura\n\n");

                break;
            case 7:
                console.log("\n\n Mostrar Minha Lista\n\n");

                break;
        }
    
    }
}

/* Dados Desenvolvedor */

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Aura Dev ");
    console.log("https://github.com/auranode/projeto_final_bloco_01");
    console.log("*****************************************************");
}

main();