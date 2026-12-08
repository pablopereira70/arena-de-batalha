import { AtributoInvalidoError, ManaInsuficienteError } from "../excecoes.ts";
import { Personagem, type GeradorAleatorio } from "./personagem.ts";

export const custo_mana = 10;

export class Mago extends Personagem {
    private _mana: number;
    private _manaMaxima: number;

    constructor(nome: string,vidaMaxima: number,ataque: number,defesa: number,manaMaxima: number,aleatorio: GeradorAleatorio = Math.random, ) {
        super(nome, vidaMaxima, ataque, defesa, aleatorio);

        if (manaMaxima <= 0) {
            throw new AtributoInvalidoError("Mana máxima inválida!");
        }

        this._manaMaxima = manaMaxima;
        this._mana = manaMaxima;
    }


    get mana(): number {
        return this._mana;
    }


    get manaMaxima(): number {
        return this._manaMaxima;
    }


    public receberDano(valorDano: number): void {
        super.receberDano(valorDano - this.defesa);
    }


    protected prepararAtaque(): void {
        if (this._mana < custo_mana) {
            throw new ManaInsuficienteError(
                "Mana insuficiente para lançar magia.",
            );
        }
        this._mana -= custo_mana;
    }

    public calcularDano(_alvo: Personagem): number {
        const variacao = this._aleatorio();
        return Math.round(this.ataque * (1.2 + variacao * 0.3));
    }
}