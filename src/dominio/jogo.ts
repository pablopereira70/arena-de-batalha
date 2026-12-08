import type { Personagem } from "./personagens/personagem.ts";
import { Guerreiro } from "./personagens/guerreiro.ts";
import { Batalha } from "./batalhas/batalha.ts";
import { AcaoInvalidaError } from "./excecoes.ts";
import { Mago } from "./personagens/mago.ts";

export type ModoDeJogo = "Duelo" | "Sobrevivência" | "Equipe";

const atributos_guerreiro = {
    vidaMaxima: 100,
    ataque: 20,
    defesa: 5,
    bonusDefesa: 5,
} as const;


const atributos_mago = {
    vidaMaxima: 90,
    ataque: 25,
    defesa: 3,
    manaMaxima: 60,
} as const;


export class Jogo{
    private _personagens: Personagem[];
    private _modoDeJogo: ModoDeJogo;
    private _qtdeJogadores: number;

    constructor(modoDeJogo: ModoDeJogo, qtdeMaxima: number){
        if (!Number.isInteger(qtdeMaxima) || qtdeMaxima < 1) {
            throw new AcaoInvalidaError("Quantidade máxima de jogadores inválida.")
        }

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
        if (this._personagens.length >= this._qtdeJogadores) {
            throw new AcaoInvalidaError("Limite de personagens atingido.");
        }

        if(classe === "Guerreiro"){
            const novoPersonagem: Guerreiro = new Guerreiro(
                atributos_guerreiro.bonusDefesa,
                nome,
                atributos_guerreiro.vidaMaxima,
                atributos_guerreiro.ataque,
                atributos_guerreiro.defesa,
            )

            this._personagens.push(novoPersonagem);
            return
        }

        if (classe === "Mago") {
        this._personagens.push(new Mago(
            nome,
            atributos_mago.vidaMaxima,
            atributos_mago.ataque,
            atributos_mago.defesa,
            atributos_mago.manaMaxima,
        ))
        return
        }

        throw new AcaoInvalidaError(`Classe inválida: ${classe}`);
    }


    public iniciarBatalha(): Batalha {
        if (this._modoDeJogo !== "Duelo") {
            throw new AcaoInvalidaError("Batalha disponível apenas no modo Duelo 1x1.");
        }
        if (this._personagens.length !== 2) {
            throw new AcaoInvalidaError("O Duelo exige exatamente 2 personagens.");
        }
        return new Batalha(this._personagens[0], this._personagens[1]);
    }


    public contarPersonagens(): number{
        return this._personagens.length;
    }
}