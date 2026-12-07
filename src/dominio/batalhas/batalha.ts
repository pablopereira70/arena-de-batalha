import { Personagem } from "../personagens/personagem.ts";

export class Batalha{
    private _jogador1: Personagem;
    private _jogador2: Personagem;
    private _estado: "em andamento" | "encerrada";
    private _turnoAtual: Personagem;
    private _vencedor: Personagem | null;

    constructor(jogador1: Personagem, jogador2: Personagem){
        this._jogador1 = jogador1;
        this._jogador2 = jogador2;   
        this._estado = "em andamento";
        this._turnoAtual = jogador1;
        this._vencedor = null;
    }


    get jogador1(){
        return this._jogador1;
    }

    
    get jogador2(){
        return this._jogador2;
    }


    get estado(){
        return this._estado;
    }


    get turnoAtual(){
        return this._turnoAtual;
    }


    get vencedor(){
        return this._vencedor;
    }
}
