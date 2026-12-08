
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Barbaro } from "../src/dominio/personagens/barbaro.ts";


describe("Barbaro", () => {

    it("deve iniciar com bônus de ataque igual a zero", () => {
        const barbaro = new Barbaro("Conan", 100, 20, 10);

        assert.equal(barbaro.bonusAtaque, 0);
    });


    it("deve receber bônus de ataque quando sofrer dano e sobreviver", () => {
        const barbaro = new Barbaro("Conan", 100, 20, 10, () => 0);

        barbaro.receberDano(15);

        assert.equal(barbaro.bonusAtaque, 1);
        assert.equal(barbaro.vida, 95);
    });


    it("não deve receber bônus quando a defesa absorver todo o dano", () => {
        const barbaro = new Barbaro("Conan", 100, 20, 10, () => 0);

        barbaro.receberDano(10);

        assert.equal(barbaro.bonusAtaque, 0);
        assert.equal(barbaro.vida, 100);
    });


    it("não deve receber bônus quando morrer", () => {
        const barbaro = new Barbaro("Conan", 10, 20, 0, () => 0);

        barbaro.receberDano(10);

        assert.equal(barbaro.estaVivo(), false);
        assert.equal(barbaro.bonusAtaque, 0);
    });


    it("não deve ultrapassar o limite de 20 pontos de bônus", () => {
        const barbaro = new Barbaro("Conan", 1000, 20, 0, () => 0.99);

        for (let i = 0; i < 7; i++) {
            barbaro.receberDano(1);
        }

        assert.equal(barbaro.bonusAtaque, 20);
    });


    it("deve calcular o dano mínimo (80%)", () => {
        const barbaro = new Barbaro("Conan", 100, 20, 0, () => 0);

        const dano = barbaro.calcularDano(barbaro);

        assert.equal(dano, 16);
    });


    it("deve calcular o dano máximo (100%)", () => {
        const barbaro = new Barbaro("Conan", 100, 20, 0, () => 1);

        const dano = barbaro.calcularDano(barbaro);

        assert.equal(dano, 20);
    });


    it("deve considerar o bônus de ataque acumulado no cálculo do dano", () => {
        const barbaro = new Barbaro("Conan", 100, 20, 0, () => 0);

        barbaro.receberDano(1);

        const dano = barbaro.calcularDano(barbaro);

        assert.equal(dano, 17);
    });
});
