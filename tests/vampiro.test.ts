import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Vampiro, proporcao_cura_vampiro, recuperacao_vida_vampiro } from "../src/dominio/personagens/vampiro.ts";
import { Guerreiro } from "../src/dominio/personagens/guerreiro.ts";
import { AtributoInvalidoError } from "../src/dominio/excecoes.ts";

describe("Vampiro (I2.18)", () => {
    it("usa 30% de cura por padrão e começa com a cura zerada", () => {
        const vampiro = new Vampiro("Drácula", 95, 25, 3);

        assert.strictEqual(vampiro.proporcaoCura, proporcao_cura_vampiro);
        assert.strictEqual(vampiro.ultimaCura, 0);
    });

    it("calcula o dano com aleatoriedade injetada", () => {
        const vampiro = new Vampiro("Drácula", 95, 20, 3, proporcao_cura_vampiro, () => 0.5);
        const alvo = new Guerreiro(0, "Thor", 100, 20, 5);

        assert.strictEqual(vampiro.calcularDano(alvo), 20);
    });

    it("recupera 30% do dano líquido ao atacar", () => {
        const vampiro = new Vampiro("Drácula", 95, 20, 3, proporcao_cura_vampiro, () => 0.5);
        const alvo = new Guerreiro(0, "Thor", 100, 20, 5);

        vampiro.receberDano(50); // 95 - (50 - 3) = 48
        vampiro.atacar(alvo);    // dano 20 - defesa 5 = 15; cura round(15 * 0.3) = 5

        assert.strictEqual(alvo.vida, 85);
        assert.strictEqual(vampiro.vida, 53);
        assert.strictEqual(vampiro.ultimaCura, 5);
    });

    it("não cura além da vida máxima", () => {
        const vampiro = new Vampiro("Drácula", 95, 20, 3, proporcao_cura_vampiro, () => 0.5);
        const alvo = new Guerreiro(0, "Thor", 100, 20, 5);

        vampiro.atacar(alvo);

        assert.strictEqual(vampiro.vida, 95);        // teto respeitado
        assert.strictEqual(vampiro.ultimaCura, 5);   // tentou curar 5
    });

    it("não cura quando a defesa do alvo absorve todo o dano", () => {
        const vampiro = new Vampiro("Drácula", 95, 20, 3, proporcao_cura_vampiro, () => 0.5);
        const alvo = new Guerreiro(0, "Thor", 100, 20, 25);

        vampiro.receberDano(50);
        vampiro.atacar(alvo);

        assert.strictEqual(alvo.vida, 100);
        assert.strictEqual(vampiro.vida, 48);
        assert.strictEqual(vampiro.ultimaCura, 0);
    });

    it("não ataca nem cura quando está morto", () => {
        const vampiro = new Vampiro("Drácula", 95, 20, 3, proporcao_cura_vampiro, () => 0.5);
        const alvo = new Guerreiro(0, "Thor", 100, 20, 5);

        vampiro.receberDano(500);
        vampiro.atacar(alvo);

        assert.strictEqual(alvo.vida, 100);
        assert.strictEqual(vampiro.ultimaCura, 0);
    });

    it("reduz o dano recebido pela própria defesa", () => {
        const vampiro = new Vampiro("Drácula", 95, 25, 3);

        vampiro.receberDano(20);

        assert.strictEqual(vampiro.vida, 78); // 95 - (20 - 3)
    });

    it("lança erro para proporção de cura fora de 0 a 1", () => {
        assert.throws(() => new Vampiro("Drácula", 95, 25, 3, -0.1), AtributoInvalidoError);
        assert.throws(() => new Vampiro("Drácula", 95, 25, 3, 1.1), AtributoInvalidoError);
    });


    it("expõe recuperarVida público para curar a si mesmo", () => {
        const vampiro = new Vampiro("Drácula", 95, 25, 3);

        vampiro.receberDano(50);      // 95 - (50 - 3) = 48
        vampiro.recuperarVida(recuperacao_vida_vampiro);
        assert.strictEqual(vampiro.vida, 68);

        vampiro.recuperarVida(1000);  // respeita o teto
        assert.strictEqual(vampiro.vida, 95);
    });
});