import { Personagem, type GeradorAleatorio } from "./personagem.ts";


export class Barbaro extends Personagem{
    private _bonusAtaque: number;

    constructor(nome:string, vidaMaxima:number, ataque:number, defesa:number,aleatorio: GeradorAleatorio = Math.random){
        super(nome,vidaMaxima,ataque,defesa,aleatorio);
        this._bonusAtaque = 0;
    }   


    get bonusAtaque(){
        return this._bonusAtaque;
    }


    public calcularDano(_alvo: Personagem): number {
        const variacao = this._aleatorio();
        const danoBase = Math.round(this.ataque * (1.2 + variacao * 0.3));

        return danoBase + this._bonusAtaque;
    }

}