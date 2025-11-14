import { Conta } from "../model/Conta";
import { ContaRepository } from "../../repository/repository";

export class controller implements ContaRepository {

    private listaContas: Array<Conta> = new Array<Conta>();

    cadastrar(conta: Conta): void {
        this.listaContas.push(conta);
        console.log(`\nConta criada com sucesso! Bem-vindo(a), ${conta.nome}!`);
    }

    listar(): void {
        if (this.listaContas.length === 0) {
            console.log("\nNenhuma conta cadastrada.");
            return;
        }

        for (let conta of this.listaContas) {
            conta.visualizar();
        }
    }

    atualizar(email: string, novaConta: Conta): void {
        let conta = this.buscarPorEmail(email);

        if (conta != null) {
            this.listaContas[this.listaContas.indexOf(conta)] = novaConta;
            console.log("\nDados atualizados com sucesso!");
        } else {
            console.log("\nConta não encontrada.");
        }
    }

    deletar(email: string): void {
        let conta = this.buscarPorEmail(email);

        if (conta != null) {
            this.listaContas.splice(this.listaContas.indexOf(conta), 1);
            console.log("\nConta removida com sucesso!");
        } else {
            console.log("\nConta não encontrada.");
        }
    }

    adicionarFilme(email: string, titulo: string): void {
        let conta = this.buscarPorEmail(email);

        if (conta != null) {
            conta.adicionar(titulo);
        } else {
            console.log("\nConta não encontrada.");
        }
    }

    baixarFilme(email: string, titulo: string): void {
        let conta = this.buscarPorEmail(email);

        if (conta != null) {
            conta.baixarFilme(titulo);
        } else {
            console.log("\nConta não encontrada.");
        }
    }

    visualizarLista(email: string): void {
    let conta = this.buscarPorEmail(email);

    if (conta != null) {
        conta.visualizar();
    } else {
        console.log("\nConta não encontrada.");
    }
}


    public buscarPorEmail(email: string): Conta | null {
        for (let conta of this.listaContas) {
            if (conta.email === email)
                return conta;
        }
        return null;
    }
}
