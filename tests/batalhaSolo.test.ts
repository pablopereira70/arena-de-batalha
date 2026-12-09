import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { BatalhaSolo } from "../src/dominio/batalhas/batalhaSolo.ts";
import { Guerreiro } from "../src/dominio/personagens/guerreiro.ts";
import { Mago } from "../src/dominio/personagens/mago.ts";
import { Arqueiro } from "../src/dominio/personagens/arqueiro.ts";
import { Vampiro } from "../src/dominio/personagens/vampiro.ts";
import { Barbaro } from "../src/dominio/personagens/barbaro.ts";

function sequencia(valores: number[]): () => number {
    let indice = 0;
    return () => valores[indice++] ?? 0;
}

function heroi(): Guerreiro {
    return new Guerreiro(0, "Herói", 1000, 1000, 0);
}

describe("BatalhaSolo (I2.12)", () => {
    it("gera oponentes de todas as classes conforme o sorteio", () => {
        const casos = [
            { valor: 0.1, classe: Guerreiro },
            { valor: 0.3, classe: Mago },
            { valor: 0.5, classe: Arqueiro },
            { valor: 0.7, classe: Vampiro },
            { valor: 0.9, classe: Barbaro },
        ];

        for (const caso of casos) {
            const batalha = new BatalhaSolo(heroi(), sequencia([caso.valor, 0, 0, 0, 0]));
            assert.strictEqual(batalha.jogador2.constructor, caso.classe);
        }
    });

    it("troca a classe do oponente entre vitórias", () => {
        const batalha = new BatalhaSolo(heroi(), sequencia([0, 0, 0, 0, 0, 0.3, 0, 0, 0, 0]));

        const primeiraClasse = batalha.jogador2.constructor;
        batalha.atacar();

        assert.strictEqual(batalha.vitorias, 1);
        assert.notStrictEqual(batalha.jogador2.constructor, primeiraClasse);
    });

    it("aumenta a vida e o ataque do oponente a cada vitória", () => {
        const batalha = new BatalhaSolo(heroi(), () => 0);

        const vidaInicial = batalha.jogador2.vidaMaxima;
        const ataqueInicial = batalha.jogador2.ataque;

        batalha.atacar();

        assert.strictEqual(batalha.jogador2.vidaMaxima, vidaInicial + 30);
        assert.strictEqual(batalha.jogador2.ataque, ataqueInicial + 3);
    });

    it("encerra quando o jogador morre", () => {
        const jogador = new Guerreiro(0, "Fraco", 10, 1, 0);
        const batalha = new BatalhaSolo(jogador, () => 0);

        for (let i = 0; i < 4 && batalha.estado === "em andamento"; i++) {
            batalha.atacar();
        }

        assert.strictEqual(batalha.estado, "encerrada");
        assert.strictEqual(batalha.vencedor, batalha.jogador2);
    });

    it("aceita jogador de qualquer classe", () => {
        const mago = new Mago("Merlin", 90, 25, 3, 60);
        const batalha = new BatalhaSolo(mago, () => 0);

        assert.strictEqual(batalha.jogador1, mago);
    });
});
