import { AtributoInvalidoError, ManaInsuficienteError } from "../excecoes.ts";
import { Personagem, type GeradorAleatorio } from "./personagem.ts";

export const custo_mana = 10;
export const bonus_dano_mana = 15;
export const recuperacao_mana = 20;

export class Mago extends Personagem {
    private _mana: number;
    private readonly _manaMaxima: number;
    private _bonusAtaque: number;

    constructor(nome: string, vidaMaxima: number, ataque: number, defesa: number, manaMaxima: number, aleatorio: GeradorAleatorio = Math.random) {
        super(nome, vidaMaxima, ataque, defesa, aleatorio);

        if (manaMaxima <= 0) {
            throw new AtributoInvalidoError("Mana máxima inválida!");
        }

        this._manaMaxima = manaMaxima;
        this._mana = manaMaxima;
        this._bonusAtaque = 0;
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


    public override atacar(alvo: Personagem): void {
        try {
            super.atacar(alvo);
        } finally {
            // O bônus vale apenas para o ataque que consumiu a mana.
            this._bonusAtaque = 0;
        }
    }


    protected override prepararAtaque(): void {
        if (this._mana < custo_mana) {
            throw new ManaInsuficienteError(
                "Mana insuficiente para lançar magia.",
            );
        }
        this._mana -= custo_mana;
        this._bonusAtaque = bonus_dano_mana;
    }


    public recuperarMana(): void {
        if (!this.estaVivo()) {
            return;
        }
        this._mana = Math.min(this._manaMaxima, this._mana + recuperacao_mana);
    }


    public calcularDano(_alvo: Personagem): number {
        const variacao = this._aleatorio();
        const danoBase = Math.round(this.ataque * (1.2 + variacao * 0.3));
        return danoBase + this._bonusAtaque;
    }
}
