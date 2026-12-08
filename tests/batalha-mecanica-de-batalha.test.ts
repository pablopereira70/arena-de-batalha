import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Personagem } from "../src/dominio/personagens/personagem.ts";
import { Batalha } from "../src/dominio/batalhas/batalha.ts";
import {
    BatalhaEncerradaError,
    BatalhaSemVencedorError,
} from "../src/dominio/excecoes.ts";

class PersonagemTeste extends Personagem {
    private _dano: number;

    constructor(nome: string, vida: number, dano: number) {
        super(nome, vida, 0, 0);
        this._dano = dano;
    }

    calcularDano(_alvo: Personagem): number {
        return this._dano;
    }
}

describe("Testes do método batalhar", () => {
    it("deve inicializar os atributos corretamente", () => {
        const jogador1 = new PersonagemTeste("Carlos", 100, 10);
        const jogador2 = new PersonagemTeste("João", 100, 10);

        const batalha = new Batalha(jogador1, jogador2);

        assert.strictEqual(batalha.jogador1, jogador1);
        assert.strictEqual(batalha.jogador2, jogador2);
        assert.strictEqual(batalha.estado, "em andamento");
        assert.strictEqual(batalha.turnoAtual, jogador1);
        assert.strictEqual(batalha.vencedor, null);
    });

    it("deve declarar o jogador 1 como vencedor", () => {
        const jogador1 = new PersonagemTeste("Carlos", 10, 6);
        const jogador2 = new PersonagemTeste("João", 10, 6);

        const batalha = new Batalha(jogador1, jogador2);

        batalha.batalhar();

        assert.strictEqual(batalha.vencedor, jogador1);
        assert.strictEqual(batalha.estado, "encerrada");
    });

    it("deve declarar o jogador 2 como vencedor", () => {
        const jogador1 = new PersonagemTeste("Carlos", 10, 1);
        const jogador2 = new PersonagemTeste("João", 10, 10);

        const batalha = new Batalha(jogador1, jogador2);

        batalha.batalhar();

        assert.strictEqual(batalha.vencedor, jogador2);
        assert.strictEqual(batalha.estado, "encerrada");
    });

    it("deve alternar os turnos durante a batalha", () => {
        const jogador1 = new PersonagemTeste("Carlos", 10, 6);
        const jogador2 = new PersonagemTeste("João", 10, 6);

        const batalha = new Batalha(jogador1, jogador2);

        batalha.batalhar();

        assert.strictEqual(jogador1.vida, 4);
        assert.strictEqual(jogador2.vida, 0);
        assert.strictEqual(batalha.turnoAtual, jogador1);
    });

    it("deve lançar erro ao tentar executar uma batalha encerrada", () => {
        const jogador1 = new PersonagemTeste("Carlos", 10, 10);
        const jogador2 = new PersonagemTeste("João", 10, 5);

        const batalha = new Batalha(jogador1, jogador2);

        batalha.batalhar();

        assert.throws(
            () => batalha.batalhar(),
            BatalhaEncerradaError,
        );
    });
});

describe("Testes do método atacar", () => {
    it("alterna o turno e aplica o dano", () => {
        const jogador1 = new PersonagemTeste("Carlos", 30, 10);
        const jogador2 = new PersonagemTeste("João", 30, 10);

        const batalha = new Batalha(jogador1, jogador2);

        batalha.atacar();

        assert.strictEqual(batalha.turnoAtual, jogador2);
        assert.strictEqual(jogador2.vida, 20);

        batalha.atacar();

        assert.strictEqual(batalha.turnoAtual, jogador1);
        assert.strictEqual(jogador1.vida, 20);
    });

    it("lança erro ao atacar uma batalha encerrada", () => {
        const jogador1 = new PersonagemTeste("Carlos", 10, 10);
        const jogador2 = new PersonagemTeste("João", 10, 5);

        const batalha = new Batalha(jogador1, jogador2);

        batalha.batalhar();

        assert.strictEqual(batalha.estado, "encerrada");
        assert.throws(() => batalha.atacar(), BatalhaEncerradaError);
    });
});

describe("Testes de batalha sem vencedor", () => {
    it("lança BatalhaSemVencedorError quando ninguém causa dano", () => {
        const jogador1 = new PersonagemTeste("Carlos", 10, 0);
        const jogador2 = new PersonagemTeste("João", 10, 0);

        const batalha = new Batalha(jogador1, jogador2);

        assert.throws(
            () => batalha.batalhar(),
            BatalhaSemVencedorError,
        );
    });
});