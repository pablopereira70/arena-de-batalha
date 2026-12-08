import { Personagem } from "../personagens/personagem.ts";
import { ParticipanteInvalidoError } from "../excecoes.ts";
import { BatalhaEncerradaError, BatalhaSemVencedorError } from "../excecoes.ts";

export class Batalha{
    private _jogador1: Personagem;
    protected _jogador2: Personagem;
    protected _estado: "em andamento" | "encerrada";
    protected _turnoAtual: Personagem;
    protected _vencedor: Personagem | null;

    constructor(jogador1: Personagem, jogador2: Personagem){
        if(jogador1 === jogador2){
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


    get lados(): Personagem[][]{
        return [[this._jogador1], [this._jogador2]];
    }

    
    public atacar(): void {
        if (this._estado === "encerrada") {
            throw new BatalhaEncerradaError("batalha encerrada!");
        }

        if (this._turnoAtual === this._jogador1) {
            this._jogador1.atacar(this._jogador2);

            if (!this._jogador2.estaVivo()) {
                this._vencedor = this._jogador1;
                this._estado = "encerrada";
                return;
            }

            this._turnoAtual = this._jogador2;
        }

        else if (this._turnoAtual === this._jogador2) {
            this._jogador2.atacar(this._jogador1);

            if (!this._jogador1.estaVivo()) {
                this._vencedor = this._jogador2;
                this._estado = "encerrada";
                return;
            }

            this._turnoAtual = this._jogador1;
        }
    }


    public passarTurno(): void {
        if (this._estado === "encerrada") {
            throw new BatalhaEncerradaError("batalha encerrada!");
        }

        this._turnoAtual = this._turnoAtual === this._jogador1 ? this._jogador2 : this._jogador1;
    }


    public batalhar(): void{
        if(this._estado === "encerrada"){
            throw new BatalhaEncerradaError("batalha encerrada!");
        }


        while(this._jogador1.estaVivo() && this._jogador2.estaVivo()){
            const vidaAntes = this._jogador1.vida + this._jogador2.vida;
            this.atacar();

            if(this.estado === "encerrada"){
                return;
            }

            const vidaDepois = this._jogador1.vida + this._jogador2.vida;
            if(vidaDepois === vidaAntes){
                throw new BatalhaSemVencedorError("nenhum participante causou dano!");
            }
        }
    }
}

