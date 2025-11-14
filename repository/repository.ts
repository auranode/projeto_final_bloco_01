import { Conta } from "../src/model/Conta";

export interface ContaRepository {

    cadastrar(conta: Conta): void;
    listar(): void;
    atualizar(email: string, novaConta: Conta): void;
    deletar(email: string): void;

    adicionarFilme(email: string, titulo: string): void;
    baixarFilme(email: string, titulo: string): void;

}
