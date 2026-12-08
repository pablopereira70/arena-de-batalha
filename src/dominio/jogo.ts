import { Personagem } from "./personagens/personagem.ts";
import { Guerreiro } from "./personagens/guerreiro.ts";
import { Mago } from "./personagens/mago.ts";
import { Arqueiro } from "./personagens/arqueiro.ts";
import { Vampiro } from "./personagens/vampiro.ts";
import { Barbaro } from "./personagens/barbaro.ts";
import { Batalha } from "./batalhas/batalha.ts";
import { BatalhaEquipe } from "./batalhas/batalhaEquipe.ts";
import { BatalhaSolo } from "./batalhas/batalhaSolo.ts";
import { AcaoInvalidaError } from "./excecoes.ts";


export class Jogo{
    private _personagens: Personagem[];
    private _modoDeJogo: string;
    private _qtdeJogadores: number;

    constructor(modoDeJogo: string, qtdeMaxima: number){
        if(qtdeMaxima <= 0){
            throw new AcaoInvalidaError("Quantidade máxima de jogadores inválida!");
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
        if(this._personagens.length >= this._qtdeJogadores){
            throw new AcaoInvalidaError("Limite de personagens atingido!");
        }

        if(classe === "Guerreiro"){
            const novoPersonagem: Guerreiro = new Guerreiro(5, nome, 100, 25, 5);
            this._personagens.push(novoPersonagem);
            return;
        }

        if(classe === "Mago"){
            const novoPersonagem: Mago = new Mago(nome, 90, 25, 3, 60);
            this._personagens.push(novoPersonagem);
            return;
        }

        if(classe === "Arqueiro"){
            const novoPersonagem: Arqueiro = new Arqueiro(nome, 85, 30, 4);
            this._personagens.push(novoPersonagem);
            return;
        }

        if(classe === "Vampiro"){
            const novoPersonagem: Vampiro = new Vampiro(nome, 95, 25, 3);
            this._personagens.push(novoPersonagem);
            return;
        }

        if(classe === "Barbaro"){
            const novoPersonagem: Barbaro = new Barbaro(nome, 110, 22, 4);
            this._personagens.push(novoPersonagem);
            return;
        }

        throw new AcaoInvalidaError(`Classe de personagem desconhecida: ${classe}`);
    }


    public contarPersonagens(): number{
        return this._personagens.length;
    }

    public iniciarBatalha(): Batalha{
        const exigidos = this.personagensExigidos();

        if(this._personagens.length < exigidos){
            throw new AcaoInvalidaError("Personagens insuficientes para iniciar a batalha!");
        }

        if(this._modoDeJogo === "Duelo"){
            return new Batalha(this._personagens[0], this._personagens[1])
        } else if(this._modoDeJogo === "Equipe"){
            return new BatalhaEquipe(this._personagens[0], this._personagens[1], this._personagens[2], this._personagens[3])
        } else{
            return new BatalhaSolo(this._personagens[0]);
        }
    }


    private personagensExigidos(): number{
        if(this._modoDeJogo === "Duelo"){
            return 2;
        }

        if(this._modoDeJogo === "Equipe"){
            return 4;
        }

        if(this._modoDeJogo === "Solo"){
            return 1;
        }

        throw new AcaoInvalidaError(`Modo de jogo inválido: ${this._modoDeJogo}`);
    }
}

