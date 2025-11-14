export abstract class Conta {

    private _nome: string;
    private _email: string;
    private _tipo: number;
    private _senha: string;
    private _minhaLista: string[] = [];
    private _acessoTotal: boolean;
    private _maxUsuarios: number;

    constructor(nome: string, email: string, tipo: number, senha: string, ) {
        this._nome = nome;
        this._email = email;
        this._tipo = tipo;
        this._senha = senha;
        this._acessoTotal = true;
        this._maxUsuarios = 1;
    }

    public get acessoTotal(): boolean {
        return this._acessoTotal;
    }

    public get maxUsuarios(): number {
        return this._maxUsuarios;

    }
    public get nome() {
        return this._nome;
    }
    
    public set nome(nome: string) {
        this._nome = nome;
    }

    public get email() {
        return this._email;
    }
    
    public set email(email: string) {
        this._email = email;
    }

    public get tipo() {
        return this._tipo;
    }
    
    public set tipo(tipo: number) {
        this._tipo = tipo;
    }

    public get senha() {
        return this._senha;
    }
    
    public set senha(senha: string) {
        this._senha = senha;
    }

    public adicionar(titulo: string): void {
        if (this._minhaLista.includes(titulo)){
            console.log(`\nO Filme "${titulo}" já está na sua lista.`);
            return;
        }

        this._minhaLista.push(titulo);
        console.log(`\nFilme "${titulo}" Adicionado à sua lista!`);
    }

    public baixarFilme(titulo: string): boolean {

        const indice = this._minhaLista.lastIndexOf(titulo);

        if (indice === -1) {
            console.log(`\nO Filme "${titulo}" não está na sua lista para ser baixado!`);
            return false;
        }

        this._minhaLista.splice(indice, 1);
        console.log(`\nDownload de "${titulo}" iniciado com sucesso!`);
        return true;
    }

    public visualizar(): void {
        console.log("\n=====================================================");
        console.log(`Lista de Filmes da Conta de ${this._nome} (${this._email})`);
        console.log("=====================================================");

        if (this._minhaLista.length === 0) {
            console.log("Sua lista está vazia. Adicione alguns filmes.");
            return;
        }

        let numero: number = 1;
        for (let filme of this._minhaLista) {
            console.log(`[${numero++}] - ${filme}`);
        }

        console.log("=====================================================")

        let tipoPlano: string = "";

        switch (this._tipo) {
            case 1:
                tipoPlano = "Normal";
                break;
            case 2:
                tipoPlano = "Familiar";
                break;
            default:
                tipoPlano = "Indefinido";
                break;
        }

        console.log(`Tipo de Plano: ${tipoPlano}`);
        console.log(`Acesso Total: ${this._acessoTotal ? "Sim" : "Não"}`);
        console.log(`Máximo de Usuários: ${this._maxUsuarios}`);
        console.log("=====================================================");
    }
    

        
}