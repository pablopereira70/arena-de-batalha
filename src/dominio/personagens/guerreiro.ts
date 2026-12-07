import {Personagem} from "./personagem.ts"


export class Guerreiro extends Personagem{
    calcularDano(_alvo: Personagem):number{
        const variacao = this._aleatorio()
        return Math.round(this.ataque * (0.9+variacao*0.2))
    }
}