import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Guerreiro } from '../src/dominio/personagens/guerreiro.ts';
import { AtributoInvalidoError } from '../src/dominio/excecoes.ts';

describe('Mecânica de dano de Guerreiro (I1.5)', () => {

    it('deve lançar erro quando o bônus de defesa for negativo', () => {
        assert.throws(() => {
            new Guerreiro(-5, 'Thor', 100, 30, 10);
        }, AtributoInvalidoError);
    });

    it('deve aceitar bônus de defesa igual a zero', () => {
        const guerreiro = new Guerreiro(0, 'Thor', 100, 30, 10);

        assert.strictEqual(guerreiro.bonusDefesa, 0);
    });

    it('deve aceitar bônus de defesa maior que a defesa', () => {
        const guerreiro = new Guerreiro(20, 'Thor', 100, 30, 10);

        assert.strictEqual(guerreiro.bonusDefesa, 20);
    });

    it('deve reduzir o dano considerando a defesa e o bônus', () => {
        const guerreiro = new Guerreiro(5, 'Thor', 100, 30, 10);

        guerreiro.receberDano(30);

        assert.strictEqual(guerreiro.vida, 85);
    });

    it('não deve reduzir a vida quando a defesa absorver todo o dano', () => {
        const guerreiro = new Guerreiro(5, 'Thor', 100, 30, 10);

        guerreiro.receberDano(15);

        assert.strictEqual(guerreiro.vida, 100);
    });

    it('não deve permitir que a vida fique negativa', () => {
        const guerreiro = new Guerreiro(5, 'Thor', 100, 30, 10);

        guerreiro.receberDano(200);

        assert.strictEqual(guerreiro.vida, 0);
    });

    it('deve calcular o dano corretamente com aleatoriedade controlada', () => {
        const guerreiro = new Guerreiro(5, 'Thor', 100, 30, 10, () => 0.5);

        assert.strictEqual(guerreiro.calcularDano(guerreiro), 30);
    });

});
