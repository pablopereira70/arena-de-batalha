import { AtributoInvalidoError } from "../excecoes.ts";
import {Personagem, type GeradorAleatorio} from "./personagem.ts"


export class Guerreiro extends Personagem{
    private readonly _bonusDefesa: number;

    constructor(bonusDefesa:number, nome:string, vidaMaxima:number, ataque:number, defesa:number, aleatorio: GeradorAleatorio = Math.random){
        super(nome,vidaMaxima, ataque, defesa, aleatorio);


        if(bonusDefesa < 0){
            throw new AtributoInvalidoError("Bonus de defesa inválido!")
        }


        this._bonusDefesa = bonusDefesa;
    }


    get bonusDefesa(){
        return this._bonusDefesa;
    }


    public receberDano(valorDano: number): void {
        super.receberDano(valorDano - this.defesa - this._bonusDefesa);
    }


    calcularDano(_alvo: Personagem):number{
        const variacao = this._aleatorio()
        return Math.round(this.ataque * (0.9+variacao*0.2))
    }

}