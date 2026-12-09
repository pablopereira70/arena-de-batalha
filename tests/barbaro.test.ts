import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Barbaro } from "../src/dominio/personagens/barbaro.ts";
import { Personagem } from "../src/dominio/personagens/personagem.ts";


class PersonagemTeste extends Personagem {
    calcularDano(_alvo: Personagem): number {
        return 10;
    }
}


describe("Barbaro", () => {

    it("deve inicializar o bônus de ataque com zero", () => {
        const barbaro = new Barbaro("Thor", 100, 20, 10);

        assert.strictEqual(barbaro.bonusAtaque, 0);
    });


    it("deve calcular o dano com variação aleatória mínima", () => {
        const barbaro = new Barbaro("Thor", 100, 20, 10, () => 0);
        const alvo = new PersonagemTeste("Carlos", 100, 10, 5);

        assert.strictEqual(barbaro.calcularDano(alvo), 16);
    });


    it("deve calcular o dano com variação aleatória máxima", () => {
        const barbaro = new Barbaro("Thor", 100, 20, 10, () => 1);
        const alvo = new PersonagemTeste("Carlos", 100, 10, 5);

        assert.strictEqual(barbaro.calcularDano(alvo), 20);
    });
});
