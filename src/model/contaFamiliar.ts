import { Conta } from "./Conta";

export class ContaFamiliar extends Conta {

    private _numPerfisAtivos: number;

    constructor(nome: string, email: string, senha: string, numPerfisAtivos: number) {
        super(nome, email, 2, senha);
        this._numPerfisAtivos = numPerfisAtivos;
    }

    public get numPerfisAtivos(): number {
        return this._numPerfisAtivos;
    }

    public set numPerfisAtivos(numPerfisAtivos: number) {
        this._numPerfisAtivos = numPerfisAtivos;
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Perfis Ativos: ${this._numPerfisAtivos}`);
    }

    public baixarFilme(titulo: string): boolean {
        if (this._numPerfisAtivos > 1) {
            console.log("\n Ação Bloqueada: Apenas o perfil principal pode baixar conteúdo no Plano Familiar.");
            return false;
        }

        return super.baixarFilme(titulo);
    }
}
