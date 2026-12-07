import { Personagem } from "../personagens/personagem.ts";
import { ParticipanteInvalidoError } from "../excecoes.ts";

export class Batalha{
    private _jogador1: Personagem;
    private _jogador2: Personagem;
    private _estado: "em andamento" | "encerrada";
    private _turnoAtual: Personagem;
    private _vencedor: Personagem | null;

    constructor(jogador1: Personagem, jogador2: Personagem){
        if(jogador1 == jogador2){
            throw new ParticipanteInvalidoError("jogadores idênticos!");
        }

        if(!jogador1.estaVivo() || !jogador2.estaVivo()){
            throw new ParticipanteInvalidoError("jogador morto!");
        }
    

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
