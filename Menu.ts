import readlinesync = require("readline-sync");
import { Conta } from './src/model/Conta'
import { ContaFamiliar } from './src/model/contaFamiliar';
import { ContaNormal } from './src/model/contaNormal';
import { controller } from "./src/controller/Controller";

const controllerConta = new controller(); // Instância do controller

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
                const nome = readlinesync.question("Nome: ");
                const email = readlinesync.question("Email: ");
                const senha = readlinesync.questionNewPassword("Senha: ");
                const tipo = readlinesync.questionInt("Tipo:\n 1-Normal\n 2-Familiar\n");

                let novaConta: Conta;

                if(tipo === 1) {
                    novaConta = new ContaNormal(nome, email, senha, 1);
                } else {
                    novaConta = new ContaFamiliar(nome, email, senha, 4);
                }

                controllerConta.cadastrar(novaConta);
                break;

            case 2:
                console.log("\n\n Adicionar Filmes\n\n");
                const emailAdd = readlinesync.question("Email da conta: ");
                const filmeAdd = readlinesync.question("Nome do filme: ");
                controllerConta.adicionarFilme(emailAdd, filmeAdd);
                break;

            case 3:
                console.log("\n\n Atualizar Dados\n\n");
                const emailAtualizar = readlinesync.question("Email da conta a atualizar: ");
                const novoNome = readlinesync.question("Novo nome: ");
                const novaSenha = readlinesync.questionNewPassword("Nova senha: ");

                const novaContaAtualizada = new ContaNormal(novoNome, emailAtualizar, novaSenha, 1);
                controllerConta.atualizar(emailAtualizar, novaContaAtualizada);
                break;

            case 4:
                console.log("\n\n Baixar Filme\n\n");
                const emailBaixar = readlinesync.question("Email da conta: ");
                const filmeBaixar = readlinesync.question("Nome do filme a baixar: ");
                controllerConta.baixarFilme(emailBaixar, filmeBaixar);
                break;

            case 5:
                console.log("\n\n Apagar Conta \n\n");
                const emailDelete = readlinesync.question("Email da conta: ");
                controllerConta.deletar(emailDelete);
                break;

            case 6:
                console.log("\n\n Enviar Fatura\n\n");
                const emailFatura = readlinesync.question("Por favor, confirme seu email: ");
                const contaFatura = controllerConta["buscarPorEmail"](emailFatura);

                if (contaFatura != null) {
                console.log("\nFatura enviada com sucesso!");
                } else {
                console.log("\nDesculpe! Não localizamos seu email.");
    }

    break;


            case 7:
                console.log("\n\n Mostrar Minha Lista\n\n");
                const emailLista = readlinesync.question("Digite o email da conta: ");
                controllerConta.visualizarLista(emailLista);
                break;
        }
    
    }
}

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Aura Dev ");
    console.log("https://github.com/auranode/projeto_final_bloco_01");
    console.log("*****************************************************");
}

main();
