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


    public receberDano(valorDano: number): void {
        super.receberDano(valorDano - this.defesa);
        if(this.estaVivo() && valorDano > this.defesa){
            const variacao = this._aleatorio();
            const bonus = Math.round(1 + variacao * 2 )

            this._bonusAtaque = Math.min(20, this._bonusAtaque + bonus);
        }
    }


    public calcularDano(_alvo: Personagem): number {
        const variacao = this._aleatorio();
        const danoBase = Math.round(this.ataque * (0.8 + variacao * 0.2));

        return danoBase + this._bonusAtaque;
    }
}