import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { BatalhaEquipe } from "../src/dominio/batalhas/batalhaEquipe.ts";
import { Guerreiro } from "../src/dominio/personagens/guerreiro.ts";
import { BatalhaEncerradaError } from "../src/dominio/excecoes.ts";

function criarGuerreiro(nome: string, vidaMaxima: number, ataque: number): Guerreiro {
    // Dano 25 -> líquido 15 (defesa 5 + bônus 5 do alvo); RNG fixo 0.5 = dano cheio
    return new Guerreiro(5, nome, vidaMaxima, ataque, 5, () => 0.5);
}

function criarBatalha(aleatorioBatalha: () => number) {
    const p1 = criarGuerreiro("A1", 100, 20);
    const p2 = criarGuerreiro("A2", 100, 20);
    const p3 = criarGuerreiro("B1", 100, 20);
    const p4 = criarGuerreiro("B2", 100, 20);
    const batalha = new BatalhaEquipe(p1, p2, p3, p4, aleatorioBatalha);
    return { p1, p2, p3, p4, batalha };
}

describe("BatalhaEquipe (I2.14)", () => {
    it("alternava os turnos na ordem 1->2->3->4 e expoe os times", () => {
        const { p1, p2, p3, p4, batalha } = criarBatalha(() => 0);

        assert.deepStrictEqual(batalha.lados, [[p1, p2], [p3, p4]]);
        assert.strictEqual(batalha.turnoAtual, p1);

        batalha.atacar();
        assert.strictEqual(batalha.turnoAtual, p2);
        batalha.atacar();
        assert.strictEqual(batalha.turnoAtual, p3);
        batalha.atacar();
        assert.strictEqual(batalha.turnoAtual, p4);
        batalha.atacar();
        assert.strictEqual(batalha.turnoAtual, p1);
    });

    it("escolhe o primeiro inimigo vivo com aleatorio 0", () => {
        const { p3, p4, batalha } = criarBatalha(() => 0);

        batalha.atacar(); // A1 ataca o índice 0 dos inimigos

        assert.strictEqual(p3.vida, 90);
        assert.strictEqual(p4.vida, 100);
    });

    it("escolhe o ultimo inimigo vivo com aleatorio perto de 1", () => {
        const { p3, p4, batalha } = criarBatalha(() => 0.999);

        batalha.atacar();

        assert.strictEqual(p3.vida, 100);
        assert.strictEqual(p4.vida, 90);
    });

    it("pula o turno de personagem morto", () => {
        const { p2, p3, batalha } = criarBatalha(() => 0);

        p2.receberDano(1000);
        assert.strictEqual(p2.estaVivo(), false);

        batalha.atacar(); // turno de A1, avança pulando A2

        assert.strictEqual(batalha.turnoAtual, p3);
    });

    it("encerra com vencedor do time quando o time inimigo morre", () => {
        const timeA1 = criarGuerreiro("A1", 100, 50);
        const timeA2 = criarGuerreiro("A2", 100, 50);
        const timeB1 = criarGuerreiro("B1", 30, 1);
        const timeB2 = criarGuerreiro("B2", 30, 1);
        const batalha = new BatalhaEquipe(timeA1, timeA2, timeB1, timeB2, () => 0);

        batalha.atacar(); // A1 derrota B1
        batalha.atacar(); // A2 derrota B2

        assert.strictEqual(batalha.estado, "encerrada");
        assert.strictEqual(batalha.vencedor, timeA1);
        assert.strictEqual(timeB1.estaVivo(), false);
        assert.strictEqual(timeB2.estaVivo(), false);
        assert.throws(() => batalha.atacar(), BatalhaEncerradaError);
    });
});