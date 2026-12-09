import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Personagem } from "../src/dominio/personagens/personagem.ts";
import { Guerreiro } from "../src/dominio/personagens/guerreiro.ts";
import { Mago } from "../src/dominio/personagens/mago.ts";
import { Arqueiro } from "../src/dominio/personagens/arqueiro.ts";
import { Barbaro } from "../src/dominio/personagens/barbaro.ts";
import { Vampiro } from "../src/dominio/personagens/vampiro.ts";

describe("Polimorfismo das classes (I2.7)", () => {
    it("calcula o dano pela referência da base Personagem", () => {
        const personagens: Personagem[] = [
            new Guerreiro(5, "Guerreiro", 100, 25, 5, () => 0.5),
            new Mago("Mago", 90, 25, 3, 60, () => 0.5),
            new Arqueiro("Arqueiro", 85, 30, 4, 0.2, () => 0.5),
            new Barbaro("Bárbaro", 110, 22, 4, () => 0.5),
            new Vampiro("Vampiro", 95, 25, 3, 0.3, () => 0.5),
        ];
        const alvo = new Guerreiro(0, "Alvo", 100, 10, 0, () => 0.5);

        
        const danos = personagens.map((personagem) => personagem.calcularDano(alvo));

        assert.deepStrictEqual(danos, [25, 34, 30, 20, 25]);
    });

    it("aplica o dano pela referência da base ao atacar", () => {
        const mago = new Mago("Mago", 90, 25, 3, 60, () => 0.5);
        const personagens: Personagem[] = [
            new Guerreiro(5, "Guerreiro", 100, 25, 5, () => 0.5),
            mago,
            new Arqueiro("Arqueiro", 85, 30, 4, 0.2, () => 0.5),
            new Barbaro("Bárbaro", 110, 22, 4, () => 0.5),
            new Vampiro("Vampiro", 95, 25, 3, 0.3, () => 0.5),
        ];

        const vidasRestantes = personagens.map((personagem) => {
            const alvo = new Guerreiro(0, "Alvo", 100, 10, 0, () => 0.5);
            personagem.atacar(alvo);
            return alvo.vida;
        });

        
        assert.deepStrictEqual(vidasRestantes, [75, 51, 70, 80, 75]);
        assert.strictEqual(mago.mana, 50); 
    });
});