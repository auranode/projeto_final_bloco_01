import { Conta } from "../src/model/Conta";

export interface ContaRepository {

    procurarPorEmail(email: string): Conta | null;
    cadastrar(conta: Conta): void;
    atualizar(conta: Conta): void;
    deletar(email: string): void;

    adicionarFilme(email: string, titulo: string): void;
    baixarFilme(email: string, titulo: string): void;

    visualizarLista(email: string): void;

    enviarFatura(email: string): void;

}
