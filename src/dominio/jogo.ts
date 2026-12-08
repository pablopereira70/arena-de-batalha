import { Personagem } from "./personagens/personagem";
import { Guerreiro } from "./personagens/guerreiro";


class Jogo{
    private _personagens: Personagem[];
    private _modoDeJogo: string;

    constructor(modoDeJogo: string){
        this._personagens = [];
        this._modoDeJogo = modoDeJogo;
    }

    get modoDeJogo(){
        return this._modoDeJogo;
    }


    get personagens(){
        return this._personagens;
    }


    public criarPersonagem(nome: string, classe: string): void{
        if(classe === "Guerreiro"){
            const novoPersonagem: Guerreiro = new Guerreiro(10, nome, 100, 15, 10);
            this._personagens.push(novoPersonagem);
        }
    }


    public contarPersonagens(): number{
        return this._personagens.length;
    }
}