import { Batalha } from "./batalha";
import { Personagem } from "../personagens/personagem";


export class Duelo extends Batalha{
    constructor(jogador1: Personagem, jogador2: Personagem){
        super(jogador1, jogador2);
    }

    public duelar(): void{
        this.batalhar();
    }
}