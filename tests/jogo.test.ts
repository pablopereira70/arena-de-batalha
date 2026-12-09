import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Jogo } from "../src/dominio/jogo.ts";
import { Batalha } from "../src/dominio/batalhas/batalha.ts";
import { Guerreiro } from "../src/dominio/personagens/guerreiro.ts";
import { Mago } from "../src/dominio/personagens/mago.ts";
import { Arqueiro } from "../src/dominio/personagens/arqueiro.ts";
import { Vampiro } from "../src/dominio/personagens/vampiro.ts";
import { Barbaro } from "../src/dominio/personagens/barbaro.ts";
import { AcaoInvalidaError } from "../src/dominio/excecoes.ts";

describe("Jogo (I2.5)", () => {
    it("cria Guerreiro e Mago a partir do tipo informado", () => {
        const jogo = new Jogo("Duelo", 2);

        jogo.criarPersonagem("Thor", "Guerreiro");
        jogo.criarPersonagem("Merlin", "Mago");

        assert.strictEqual(jogo.contarPersonagens(), 2);
        assert.ok(jogo.personagens[0] instanceof Guerreiro);
        assert.ok(jogo.personagens[1] instanceof Mago);
    });

    it("lança erro para classe desconhecida", () => {
        const jogo = new Jogo("Duelo", 2);

        assert.throws(
            () => jogo.criarPersonagem("X", "Paladino"),
            AcaoInvalidaError,
        );
        assert.strictEqual(jogo.contarPersonagens(), 0);
    });

    it("cria Arqueiro com os atributos base (I2.16)", () => {
        const jogo = new Jogo("Duelo", 2);

        jogo.criarPersonagem("Robin", "Arqueiro");

        const arqueiro = jogo.personagens[0];
        assert.ok(arqueiro instanceof Arqueiro);
        assert.strictEqual(arqueiro.vidaMaxima, 85);
        assert.strictEqual(arqueiro.ataque, 30);
        assert.strictEqual(arqueiro.defesa, 4);
    });

    it("respeita o limite de personagens", () => {
        const jogo = new Jogo("Duelo", 2);

        jogo.criarPersonagem("Thor", "Guerreiro");
        jogo.criarPersonagem("Loki", "Guerreiro");

        assert.throws(
            () => jogo.criarPersonagem("Odin", "Guerreiro"),
            AcaoInvalidaError,
        );
    });

    it("lança erro para quantidade máxima inválida", () => {
        assert.throws(() => new Jogo("Duelo", 0), AcaoInvalidaError);
    });

    it("exige dois personagens para iniciar o duelo", () => {
        const jogo = new Jogo("Duelo", 2);

        jogo.criarPersonagem("Thor", "Guerreiro");

        assert.throws(() => jogo.iniciarBatalha(), AcaoInvalidaError);
    });

    it("inicia a batalha com os personagens criados", () => {
        const jogo = new Jogo("Duelo", 2);

        jogo.criarPersonagem("Thor", "Guerreiro");
        jogo.criarPersonagem("Merlin", "Mago");

        const batalha = jogo.iniciarBatalha();

        assert.ok(batalha instanceof Batalha);
        assert.strictEqual(batalha.jogador1, jogo.personagens[0]);
        assert.strictEqual(batalha.jogador2, jogo.personagens[1]);
    });

    it("encerra o duelo com um vencedor", () => {
        const jogo = new Jogo("Duelo", 2);

        jogo.criarPersonagem("Thor", "Guerreiro");
        jogo.criarPersonagem("Merlin", "Mago");

        const batalha = jogo.iniciarBatalha();
        batalha.batalhar();

        assert.strictEqual(batalha.estado, "encerrada");
        assert.ok(batalha.vencedor !== null);
    });

    it("bloqueia batalha fora do modo Duelo", () => {
        const jogo = new Jogo("Sobrevivência", 2);

        jogo.criarPersonagem("Thor", "Guerreiro");
        jogo.criarPersonagem("Merlin", "Mago");

        assert.throws(() => jogo.iniciarBatalha(), AcaoInvalidaError);
    });


    it("cria Vampiro com os atributos base (I2.18)", () => {
        const jogo = new Jogo("Duelo", 2);

        jogo.criarPersonagem("Drácula", "Vampiro");

        const vampiro = jogo.personagens[0];
        assert.ok(vampiro instanceof Vampiro);
        assert.strictEqual(vampiro.vidaMaxima, 95);
        assert.strictEqual(vampiro.ataque, 25);
        assert.strictEqual(vampiro.defesa, 3);
    });

    it("cria Barbaro com os atributos base (I2.20)", () => {
        const jogo = new Jogo("Duelo", 2);

        jogo.criarPersonagem("Conan", "Barbaro");

        const barbaro = jogo.personagens[0];
        assert.ok(barbaro instanceof Barbaro);
        assert.strictEqual(barbaro.vidaMaxima, 110);
        assert.strictEqual(barbaro.ataque, 22);
        assert.strictEqual(barbaro.defesa, 4);
    });
});