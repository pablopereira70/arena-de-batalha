import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Mago, custo_mana } from "../src/dominio/personagens/mago.ts";
import { Guerreiro } from "../src/dominio/personagens/guerreiro.ts";
import {
    AtributoInvalidoError,
    ManaInsuficienteError,
} from "../src/dominio/excecoes.ts";

describe("Mago (I2.1)", () => {
    it("inicia com a mana cheia", () => {
        const mago = new Mago("Merlin", 90, 25, 3, 60);

        assert.strictEqual(mago.mana, 60);
        assert.strictEqual(mago.manaMaxima, 60);
    });

    it("calcula o dano mágico com aleatoriedade injetada", () => {
        const mago = new Mago("Merlin", 90, 25, 3, 60, () => 0.5);
        const alvo = new Guerreiro(5, "Thor", 100, 20, 5);

        assert.strictEqual(mago.calcularDano(alvo), 34);
        assert.strictEqual(mago.mana, 60);
    });

    it("consome mana ao atacar e aplica a defesa do alvo", () => {
        const mago = new Mago("Merlin", 90, 25, 3, 60, () => 0.5);
        const alvo = new Guerreiro(5, "Thor", 100, 20, 5);

        mago.atacar(alvo);

        assert.strictEqual(mago.mana, 60 - custo_mana);
        assert.strictEqual(alvo.vida, 76);
    });

    it("bloqueia a magia quando a mana acaba", () => {
        const mago = new Mago("Merlin", 90, 25, 3, 60);
        const alvo = new Guerreiro(5, "Alvo", 1000, 20, 5);

        const ataquesPossiveis = mago.manaMaxima / custo_mana;

        for (let i = 0; i < ataquesPossiveis; i++) {
            mago.atacar(alvo);
        }

        assert.strictEqual(mago.mana, 0);
        assert.throws(() => mago.atacar(alvo), ManaInsuficienteError);
    });

    it("reduz o dano recebido pela defesa", () => {
        const mago = new Mago("Merlin", 90, 25, 3, 60);

        mago.receberDano(20);

        assert.strictEqual(mago.vida, 73);
    });

    it("lança erro quando a mana máxima é inválida", () => {
        assert.throws(
            () => new Mago("Merlin", 90, 25, 3, 0),
            AtributoInvalidoError,
        );
    });
});