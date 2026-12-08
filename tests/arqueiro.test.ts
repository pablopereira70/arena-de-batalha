import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Arqueiro, chance_critico } from "../src/dominio/personagens/arqueiro.ts";
import { Guerreiro } from "../src/dominio/personagens/guerreiro.ts";
import { AtributoInvalidoError } from "../src/dominio/excecoes.ts";

describe("Arqueiro (I2.16)", () => {
    it("usa 20% de chance de crítico por padrão", () => {
        const arqueiro = new Arqueiro("Robin", 85, 30, 4);

        assert.strictEqual(arqueiro.chanceCritico, chance_critico);
        assert.strictEqual(arqueiro.ultimoAtaqueCritico, false);
    });

    it("calcula o dano normal com aleatoriedade injetada", () => {
        const arqueiro = new Arqueiro("Robin", 85, 30, 4, chance_critico, () => 0.5);
        const alvo = new Guerreiro(5, "Thor", 100, 20, 5);

        assert.strictEqual(arqueiro.calcularDano(alvo), 30);
        assert.strictEqual(arqueiro.ultimoAtaqueCritico, false);
    });

    it("causa dano igual à vida atual do alvo no crítico", () => {
        const arqueiro = new Arqueiro("Robin", 85, 30, 4, chance_critico, () => 0.1);
        const alvo = new Guerreiro(5, "Thor", 100, 20, 5);

        assert.strictEqual(arqueiro.calcularDano(alvo), 100);
        assert.strictEqual(arqueiro.ultimoAtaqueCritico, true);
    });

    it("deixa a defesa do alvo reduzir o dano do crítico", () => {
        const arqueiro = new Arqueiro("Robin", 85, 30, 4, chance_critico, () => 0.1);
        const alvo = new Guerreiro(5, "Thor", 100, 20, 5);

        arqueiro.atacar(alvo);

        // Crítico de 100 menos 10 de defesa (5 + bônus de 5) do Guerreiro.
        assert.strictEqual(alvo.vida, 10);
    });

    it("não marca crítico no ataque normal", () => {
        const arqueiro = new Arqueiro("Robin", 85, 30, 4, chance_critico, () => 0.5);
        const alvo = new Guerreiro(5, "Thor", 100, 20, 5);

        arqueiro.atacar(alvo);

        // Dano normal: 30 - 10 de defesa do Guerreiro.
        assert.strictEqual(alvo.vida, 80);
        assert.strictEqual(arqueiro.ultimoAtaqueCritico, false);
    });

    it("reduz o dano recebido pela própria defesa", () => {
        const arqueiro = new Arqueiro("Robin", 85, 30, 4);

        arqueiro.receberDano(20);

        assert.strictEqual(arqueiro.vida, 69);
    });

    it("aceita chance de crítico personalizada", () => {
        const arqueiro = new Arqueiro("Robin", 85, 30, 4, 0.5, () => 0.4);
        const alvo = new Guerreiro(5, "Thor", 100, 20, 5);

        assert.strictEqual(arqueiro.calcularDano(alvo), 100);
        assert.strictEqual(arqueiro.ultimoAtaqueCritico, true);
    });

    it("lança erro para chance de crítico fora de 0 a 1", () => {
        assert.throws(() => new Arqueiro("Robin", 85, 30, 4, -0.1), AtributoInvalidoError);
        assert.throws(() => new Arqueiro("Robin", 85, 30, 4, 1.1), AtributoInvalidoError);
    });
});
