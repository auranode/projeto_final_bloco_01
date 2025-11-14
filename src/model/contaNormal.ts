import { Conta } from "./Conta"

export class ContaNormal extends Conta {

    private _numPerfisAtivos: number;

    constructor(nome: string, email: string, senha: string, numPerfisAtivos: number) {
        super(nome, email, 1, senha); // O Plano Normal = 1, Familiar = 2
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
        console.log(`Perfis Disponíveis: ${this.maxUsuarios - this._numPerfisAtivos}`);
    }

    public baixarFilme(titulo: string): boolean {
        if (this._numPerfisAtivos > 1) {
            console.log("\n Ação Bloqueada: Apenas o perfil principal pode baixar conteúdo no Plano Familiar.");
            return false;
        }
        return super.baixarFilme(titulo);
    }
}