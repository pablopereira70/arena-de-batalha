import { AtributoInvalidoError } from "../excecoes.ts";
import { Personagem, type GeradorAleatorio } from "./personagem.ts";

export const chance_critico = 0.2;

export class Arqueiro extends Personagem {
    private readonly _chanceCritico: number;
    private _ultimoAtaqueCritico: boolean;

    constructor(nome: string, vidaMaxima: number, ataque: number, defesa: number, chanceCritico: number = chance_critico, aleatorio: GeradorAleatorio = Math.random) {
        super(nome, vidaMaxima, ataque, defesa, aleatorio);

        if (chanceCritico < 0 || chanceCritico > 1) {
            throw new AtributoInvalidoError("Chance de crítico inválida!");
        }

        this._chanceCritico = chanceCritico;
        this._ultimoAtaqueCritico = false;
    }


    get chanceCritico(): number {
        return this._chanceCritico;
    }


    get ultimoAtaqueCritico(): boolean {
        return this._ultimoAtaqueCritico;
    }


    public receberDano(valorDano: number): void {
        super.receberDano(valorDano - this.defesa);
    }


    public calcularDano(alvo: Personagem): number {
        const sorteio = this._aleatorio();
        this._ultimoAtaqueCritico = sorteio < this._chanceCritico;

        // O crítico causa dano igual à vida atual do alvo; a defesa dele ainda reduz.
        if (this._ultimoAtaqueCritico) {
            return alvo.vida;
        }

        const variacao = this._aleatorio();
        return Math.round(this.ataque * (0.9 + variacao * 0.2));
    }
}
