import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { Batalha } from '../src/dominio/batalhas/batalha.ts';
import { Guerreiro } from '../src/dominio/personagens/guerreiro.ts';

describe('Batalha', () => {

    it('deve inicializar os atributos corretamente', () => {
        const jogador1 = new Guerreiro(5, 'Thor', 100, 30, 10);
        const jogador2 = new Guerreiro(5, 'Loki', 100, 25, 10);

        const batalha = new Batalha(jogador1, jogador2);

        assert.strictEqual(batalha.jogador1, jogador1);
        assert.strictEqual(batalha.jogador2, jogador2);
        assert.strictEqual(batalha.estado, 'em andamento');
        assert.strictEqual(batalha.turnoAtual, jogador1);
        assert.strictEqual(batalha.vencedor, null);
    });

});