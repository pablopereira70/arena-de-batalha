import { Personagem } from "./personagens/personagem";
import { Guerreiro } from "./personagens/guerreiro";


export class Jogo{
    private _personagens: Personagem[];
    private _modoDeJogo: string;
    private _qtdeJogadores: number;

    constructor(modoDeJogo: string, qtdeMaxima: number){
        this._personagens = [];
        this._modoDeJogo = modoDeJogo;
        this._qtdeJogadores = qtdeMaxima;
    }


    get qtdeJogadores(){
        return this._qtdeJogadores;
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